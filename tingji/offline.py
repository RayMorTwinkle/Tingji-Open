"""CPU inference on a WAV file. Model paths are always local."""
import math
import wave
from pathlib import Path

SAMPLE_RATE = 16000
MAX_SECONDS = 600
MODEL_FILES = ("sensevoice.onnx", "tokens.txt", "segmentation.onnx", "embedding.onnx")


def read_pcm(path, np):
    with wave.open(str(path), "rb") as wav:
        if (wav.getnchannels(), wav.getsampwidth(), wav.getframerate(), wav.getcomptype()) != (1, 2, SAMPLE_RATE, "NONE"):
            raise ValueError("请先转换为 16 kHz、单声道、PCM16 WAV")
        count = wav.getnframes()
        if count == 0 or count > SAMPLE_RATE * MAX_SECONDS:
            raise ValueError("请输入有音频内容、时长不超过 10 分钟的 WAV")
        raw = wav.readframes(count)
        if len(raw) != count * 2:
            raise ValueError("WAV 采样数据不完整")
    return np.frombuffer(raw, dtype="<i2").astype(np.float32) / 32768.0


def coalesce(turns, length):
    """Union only same-speaker intervals; preserve cross-speaker overlap."""
    by_speaker = {}
    for turn in turns:
        start = max(0, round(turn.start * SAMPLE_RATE))
        end = min(length, round(turn.end * SAMPLE_RATE))
        if end > start:
            by_speaker.setdefault(turn.speaker, []).append((start, end))
    intervals = []
    for speaker, spans in by_speaker.items():
        start, end = None, None
        for left, right in sorted(spans):
            if start is not None and left > end:
                intervals.append((start, end, speaker))
                start = None
            if start is None:
                start, end = left, right
            else:
                end = max(end, right)
        intervals.append((start, end, speaker))
    return sorted(intervals)


def slices(samples, start, end, np):
    """Cap ASR context, preferring a quiet 20 ms frame in the last 4 s."""
    step = SAMPLE_RATE // 50
    while end - start > 24 * SAMPLE_RATE:
        window = start + 20 * SAMPLE_RATE
        frames = samples[window : start + 24 * SAMPLE_RATE].reshape(-1, step)
        quietest = int(np.argmin(np.mean(frames ** 2, axis=1)))
        cut = window + quietest * step + step // 2
        yield start, cut
        start = cut
    yield start, end


def transcribe(path, model_dir, language, speakers, threads, progress):
    if speakers != -1 and not 1 <= speakers <= 64:
        raise ValueError("说话人数可选 -1（自动）或 1 至 64")
    if not 1 <= threads <= 32:
        raise ValueError("线程数应为 1 至 32")
    files = [Path(model_dir) / name for name in MODEL_FILES]
    for model_path in files:
        if not model_path.is_file() or model_path.stat().st_size == 0:
            raise ValueError(f"缺少本地模型文件 {model_path.name}，请参考 MODELS.md")
    try:
        import numpy as np
        import sherpa_onnx as sherpa
    except ImportError as exc:
        raise ValueError("本地推理依赖未就绪，请安装 requirements.txt 中的软件包") from exc
    samples = read_pcm(path, np)
    duration_ms = math.ceil(len(samples) * 1000 / SAMPLE_RATE)
    doc = {"schema": "tingji.transcript.v1", "title": Path(path).stem,
           "durationMs": duration_ms, "segments": []}
    if not np.any(samples):
        return doc
    asr, tokens, segmentation, embedding = map(str, files)
    progress("正在识别发言轮次…")
    config = sherpa.OfflineSpeakerDiarizationConfig(
        segmentation=sherpa.OfflineSpeakerSegmentationModelConfig(
            pyannote=sherpa.OfflineSpeakerSegmentationPyannoteModelConfig(model=segmentation),
            num_threads=threads),
        embedding=sherpa.SpeakerEmbeddingExtractorConfig(model=embedding, num_threads=threads),
        clustering=sherpa.FastClusteringConfig(num_clusters=speakers, threshold=0.5),
    )
    if not config.validate():
        raise ValueError("分离模型配置无效，请核对模型类型")
    diarizer = sherpa.OfflineSpeakerDiarization(config)
    if diarizer.sample_rate != SAMPLE_RATE:
        raise ValueError("分段模型需要支持 16 kHz 音频")
    turns = diarizer.process(samples).sort_by_start_time()
    del diarizer
    intervals = coalesce(turns, len(samples))
    if not intervals:
        return doc
    recognizer = sherpa.OfflineRecognizer.from_sense_voice(
        model=asr, tokens=tokens, num_threads=threads, language=language, use_itn=True)
    labels = {}
    for i, (start, end, speaker) in enumerate(intervals, start=1):
        progress(f"正在转写第 {i}/{len(intervals)} 轮…")
        label = labels.setdefault(speaker, f"说话人 {len(labels) + 1}")
        for left, right in slices(samples, start, end, np):
            stream = recognizer.create_stream()
            stream.accept_waveform(SAMPLE_RATE, samples[left:right])
            recognizer.decode_stream(stream)
            text = stream.result.text.strip()
            if text:
                doc["segments"].append({
                    "startMs": left * 1000 // SAMPLE_RATE,
                    "endMs": math.ceil(right * 1000 / SAMPLE_RATE),
                    "speaker": label, "text": text,
                })
    return doc

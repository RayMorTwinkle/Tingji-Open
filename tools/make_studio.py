"""Generate the two-voice audio fixture using local eSpeak NG formant voices."""
import argparse
import ctypes
import wave
from pathlib import Path

import espeakng_loader
import numpy as np


LINES = [
    ("en-us+m2", "Good morning. Please open the window before we start the meeting."),
    ("en-us+f4", "I will write the notes today. Please send a copy to the whole team."),
    ("en-us+m2", "Thank you. We can check the calendar after lunch."),
]


def generate(output):
    engine = ctypes.CDLL(espeakng_loader.get_library_path())
    data_dir = str(Path(espeakng_loader.get_data_path()).parent).encode()
    source_rate = engine.espeak_Initialize(2, 0, data_dir, 0)
    if source_rate <= 0:
        raise RuntimeError("eSpeak NG 初始化失败")
    chunks = []
    callback_type = ctypes.CFUNCTYPE(ctypes.c_int, ctypes.POINTER(ctypes.c_short),
                                     ctypes.c_int, ctypes.c_void_p)

    @callback_type
    def collect(samples, count, events):
        if samples and count:
            chunks.append(ctypes.string_at(samples, count * 2))
        return 0

    engine.espeak_SetSynthCallback(collect)
    engine.espeak_SetParameter(1, 155, 0)  # words per minute
    with wave.open(str(output), "wb") as out:
        out.setparams((1, 2, 16000, 0, "NONE", "not compressed"))
        out.writeframes(bytes(16000))
        for voice, text in LINES:
            if engine.espeak_SetVoiceByName(voice.encode()) != 0:
                raise RuntimeError(f"语音不可用 {voice}")
            chunks.clear()
            utterance = text.encode()
            if engine.espeak_Synth(utterance, len(utterance) + 1, 0, 1, 0, 1, None, None) != 0:
                raise RuntimeError("eSpeak NG 合成失败")
            pcm = np.frombuffer(b"".join(chunks), dtype="<i2")
            positions = np.arange(round(len(pcm) * 16000 / source_rate)) * source_rate / 16000
            mono = np.interp(positions, np.arange(len(pcm)), pcm).astype("<i2")
            out.writeframes(mono.tobytes())
            out.writeframes(bytes(32000))
    engine.espeak_Terminate()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path)
    generate(parser.parse_args().output)

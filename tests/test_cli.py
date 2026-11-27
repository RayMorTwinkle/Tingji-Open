import contextlib
import io
import json
import os
import tempfile
import unittest
import wave
from pathlib import Path
from types import SimpleNamespace
from unittest import mock

from tingji.__main__ import main, save
from tingji.offline import SAMPLE_RATE, coalesce, read_pcm, slices
from tingji.transcript import render

ROOT = Path(__file__).resolve().parents[1]


def run(*args):
    stdout, stderr = io.StringIO(), io.StringIO()
    with contextlib.redirect_stdout(stdout), contextlib.redirect_stderr(stderr):
        code = main(list(map(str, args)))
    return code, stdout.getvalue(), stderr.getvalue()


def segment(start, end, speaker=1):
    return SimpleNamespace(start=start, end=end, speaker=speaker)


class TranscriptTests(unittest.TestCase):
    def setUp(self):
        self.doc = json.loads((ROOT / "examples/meeting.json").read_text(encoding="utf-8"))

    def test_render_without_native_dependencies(self):
        with mock.patch.dict("sys.modules", {"sherpa_onnx": None, "numpy": None}):
            code, out, _ = run("render", ROOT / "examples/meeting.json", "--format", "srt")
        self.assertEqual(code, 0)
        self.assertIn("00:00:04,120 --> 00:00:08,110", out)
        self.assertIn("陈川：我负责更新座位图", out)

    def test_validate_interval_before_writing(self):
        with tempfile.TemporaryDirectory() as temp:
            source, dest = Path(temp) / "bad.json", Path(temp) / "out.md"
            self.doc["segments"][0]["endMs"] = self.doc["durationMs"] + 1
            source.write_text(json.dumps(self.doc))
            dest.write_text("previous")
            self.assertEqual(run("render", source, "-o", dest)[0], 1)
            self.assertEqual(dest.read_text(), "previous")
            self.assertEqual(run("render", source, "-o", source)[0], 1)

    def test_failed_replace_preserves_prior_file_and_removes_temp(self):
        with tempfile.TemporaryDirectory() as temp:
            dest = Path(temp) / "out.md"
            dest.write_text("previous")
            with mock.patch("os.replace", side_effect=OSError("disk full")):
                with self.assertRaises(OSError):
                    save(dest, "next")
            self.assertEqual(list(Path(temp).iterdir()), [dest])
            self.assertEqual(dest.read_text(), "previous")

    def test_unsorted_speakers_and_large_clocks(self):
        self.doc["durationMs"] = 3_700_100
        self.doc["segments"][0].update(startMs=3_700_000, endMs=3_700_100)
        srt = render(self.doc, "srt")
        self.assertIn("01:01:40,000 --> 01:01:40,100", srt)
        self.assertLess(srt.index("陈川"), srt.index("周五"))

    def test_empty_srt_and_markdown(self):
        self.doc["segments"] = []
        self.assertEqual(render(self.doc, "srt"), "")
        self.assertIn("没有可导出", render(self.doc, "md"))

    def test_caption_whitespace_and_markdown_metacharacters(self):
        self.doc["segments"][0]["text"] = "**好**\n\n<script>"
        self.assertIn(r"\*\*好\*\* &lt;script&gt;", render(self.doc, "md"))
        self.assertIn("**好** &lt;script&gt;", render(self.doc, "srt"))

    def test_bilingual_studio_export_round_trip(self):
        row = self.doc["segments"][0]
        row.update(translation="Review <window>.", needsReview=True)
        self.assertEqual(json.loads(render(self.doc, "json"))["segments"][0], row)
        self.assertIn("> Review &lt;window&gt;.", render(self.doc, "md"))
        self.assertIn("\nReview &lt;window&gt;.", render(self.doc, "srt"))
        row["needsReview"] = "false"
        with self.assertRaises(ValueError):
            render(self.doc, "json")

    def test_type_and_version_errors(self):
        for obj in ([], {}, dict(self.doc, schema="new"), dict(self.doc, durationMs=True),
                    dict(self.doc, segments=[None])):
            with self.subTest(obj=obj), self.assertRaises(ValueError):
                render(obj, "json")

    def test_cross_speaker_overlap_preserved(self):
        turns = [segment(2, 5), segment(1, 2), segment(3, 4, 2), segment(-2, 0)]
        self.assertEqual(coalesce(turns, 4 * SAMPLE_RATE), [
            (SAMPLE_RATE, 4 * SAMPLE_RATE, 1), (3 * SAMPLE_RATE, 4 * SAMPLE_RATE, 2)])

    def test_missing_models_or_invalid_option_fails_without_output(self):
        with tempfile.TemporaryDirectory() as empty:
            code, out, err = run("transcribe", "audio.wav", "--models", empty)
            self.assertEqual((code, out), (1, ""))
            self.assertIn("缺少本地模型", err)
            self.assertEqual(run("transcribe", "audio.wav", "--models", empty,
                                 "--speakers", "0")[0], 1)


try:
    import numpy as np
except ImportError:
    np = None


@unittest.skipIf(np is None, "安装推理依赖后启用音频测试")
class AudioTests(unittest.TestCase):
    def test_long_turn_cut_at_quiet_frame_without_gap(self):
        data = np.ones(50 * SAMPLE_RATE, dtype=np.float32)
        data[22 * SAMPLE_RATE : 23 * SAMPLE_RATE] = 0
        chunks = list(slices(data, 0, len(data), np))
        self.assertEqual(chunks[0][0], 0)
        self.assertEqual(chunks[-1][1], len(data))
        self.assertTrue(22 * SAMPLE_RATE <= chunks[0][1] < 23 * SAMPLE_RATE)
        self.assertTrue(all(left[1] == right[0] for left, right in zip(chunks, chunks[1:])))
        self.assertTrue(all(b - a <= 24 * SAMPLE_RATE for a, b in chunks))

    def test_reject_stereo_and_truncation(self):
        with tempfile.TemporaryDirectory() as temp:
            path = Path(temp) / "audio.wav"
            for channels in (2, 1):
                with wave.open(str(path), "wb") as writer:
                    writer.setparams((channels, 2, SAMPLE_RATE, 0, "NONE", ""))
                    writer.writeframes(bytes(16000))
                if channels == 1:
                    path.write_bytes(path.read_bytes()[:-4])
                with self.subTest(channels=channels), self.assertRaises(ValueError):
                    read_pcm(path, np)


@unittest.skipUnless(os.getenv("TINGJI_MODELS"), "设置 TINGJI_MODELS 后运行真实本地模型")
class IntegrationTests(unittest.TestCase):
    def test_synthetic_two_voice_wav(self):
        code, out, err = run("transcribe", ROOT / "examples/studio.wav", "--models",
                             os.environ["TINGJI_MODELS"], "--speakers", "2",
                             "--language", "en", "--format", "json")
        self.assertEqual(code, 0, err)
        doc = json.loads(out)
        turns = doc["segments"]
        self.assertEqual([x["speaker"] for x in turns], ["说话人 1", "说话人 2", "说话人 1"])
        self.assertIn("window", turns[0]["text"].lower())
        self.assertIn("calendar", turns[-1]["text"].lower())
        self.assertLessEqual(turns[-1]["endMs"], doc["durationMs"])

    def test_silent_wav(self):
        with tempfile.TemporaryDirectory() as temp:
            path = Path(temp) / "silence.wav"
            with wave.open(str(path), "wb") as writer:
                writer.setparams((1, 2, SAMPLE_RATE, 0, "NONE", ""))
                writer.writeframes(bytes(SAMPLE_RATE * 2))
            code, txt, err = run("transcribe", path, "--models", os.environ["TINGJI_MODELS"],
                                 "--format", "json")
            self.assertEqual(code, 0, err)
            self.assertEqual(json.loads(txt)["segments"], [])
            self.assertIn("未检出", err)


if __name__ == "__main__":
    unittest.main()

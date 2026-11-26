import argparse
import json
import os
import sys
import tempfile
import wave
from pathlib import Path

from .offline import transcribe
from .transcript import render


def save(path, content):
    # Use a sibling temp file so an interrupted export preserves prior output.
    tmp = None
    try:
        with tempfile.NamedTemporaryFile(mode="w", dir=path.parent, delete=False,
                                         encoding="utf-8", newline="\n") as output:
            tmp = Path(output.name)
            output.write(content)
        os.replace(tmp, path)
    finally:
        if tmp is not None:
            tmp.unlink(missing_ok=True)


def main(argv=None):
    parser = argparse.ArgumentParser(description="听记 · 从本地音频生成带说话人的逐字稿")
    commands = parser.add_subparsers(dest="action", required=True)
    run = commands.add_parser("transcribe", help="本地 CPU 转写与说话人分离")
    run.add_argument("--models", type=Path, required=True, help="模型文件夹")
    run.add_argument("--language", choices=["auto", "zh", "en", "yue", "ja", "ko"], default="auto")
    run.add_argument("--speakers", type=int, default=-1, help="预期人数，默认自动")
    run.add_argument("--threads", type=int, default=2, help="CPU 线程数")
    convert = commands.add_parser("render", help="将逐字稿 JSON 转换为字幕或笔记")
    for sub in (convert, run):
        sub.add_argument("input", type=Path, help="本地输入文件")
        sub.add_argument("--format", choices=["md", "srt", "json"], default="md")
        sub.add_argument("-o", "--output", type=Path, help="输出路径，默认打印到终端")
    args = parser.parse_args(argv)
    try:
        if args.output and args.input.resolve() == args.output.resolve():
            raise ValueError("请输入单独的输出文件名，以保留原始输入")
        if args.action == "render":
            doc = json.loads(args.input.read_text(encoding="utf-8"))
        else:
            doc = transcribe(args.input, args.models, args.language, args.speakers,
                             args.threads, lambda msg: print(msg, file=sys.stderr))
        output = render(doc, args.format)
        if args.output:
            save(args.output, output)
        else:
            sys.stdout.write(output)
        if not doc["segments"]:
            print("未检出可转写的发言。", file=sys.stderr)
    except (ValueError, OSError, EOFError, wave.Error, RuntimeError) as exc:
        print(f"听记：{exc}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

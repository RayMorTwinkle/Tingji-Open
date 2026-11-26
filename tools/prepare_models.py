"""Verify the three official downloads and install four known files offline."""
import argparse
import hashlib
import shutil
import sys
import tarfile
import tempfile
from pathlib import Path

ASR = "sherpa-onnx-sense-voice-zh-en-ja-ko-yue-int8-2024-07-17"
SEG = "sherpa-onnx-pyannote-segmentation-3-0"
EMBED = "3dspeaker_speech_campplus_sv_zh-cn_16k-common.onnx"

ARCHIVES = {
    ASR: ("7d1efa2138a65b0b488df37f8b89e3d91a60676e416f515b952358d83dfd347e", {
        "model.int8.onnx": "sensevoice.onnx", "tokens.txt": "tokens.txt"
    }),
    SEG: ("24615ee884c897d9d2ba09bb4d30da6bb1b15e685065962db5b02e76e4996488", {
        "model.int8.onnx": "segmentation.onnx"
    }),
}
FILES = {
    "sensevoice.onnx": "c71f0ce00bec95b07744e116345e33d8cbbe08cef896382cf907bf4b51a2cd51",
    "tokens.txt": "f449eb28dc567533d7fa59be34e2abca8784f771850c78a47fb731a31429a1dc",
    "segmentation.onnx": "d582f4b4c6b48205de7e0643c57df0df5615a3c176189be3fc461e9d18827b5d",
    "embedding.onnx": "e6af4d4c444f3dab01d991bb9b7d5af98eb979e329f6c8880a19d5553561ed25",
}


def verify(path, expected):
    digest = hashlib.sha256()
    with path.open("rb") as source:
        for block in iter(lambda: source.read(1024 * 1024), b""):
            digest.update(block)
    if digest.hexdigest() != expected:
        raise ValueError(f"{path.name} SHA-256 不符，请重新获取文件")
    print(f"{digest.hexdigest()}  {path.name}")


def install(downloads, output):
    if output.exists():
        for name, digest in FILES.items():
            verify(output / name, digest)
        return
    output.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(dir=output.parent) as temp:
        stage = Path(temp) / "model-set"
        stage.mkdir()
        for name, (digest, members) in ARCHIVES.items():
            archive = downloads / f"{name}.tar.bz2"
            verify(archive, digest)
            with tarfile.open(archive, "r|bz2") as package:
                wanted = {f"{name}/{src}": dest for src, dest in members.items()}
                for entry in package:
                    if entry.name in wanted and entry.isfile():
                        with (stage / wanted.pop(entry.name)).open("xb") as sink:
                            shutil.copyfileobj(package.extractfile(entry), sink)
                if wanted:
                    raise ValueError(f"{name} 缺少模型文件")
        shutil.copyfile(downloads / EMBED, stage / "embedding.onnx")
        for name, digest in FILES.items():
            verify(stage / name, digest)
        stage.rename(output)


def main():
    parser = argparse.ArgumentParser(description="离线安装已下载的模型，或校验已有安装")
    parser.add_argument("downloads", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    try:
        install(args.downloads, args.output)
    except (OSError, ValueError, tarfile.TarError, EOFError) as error:
        print(f"准备模型失败：{error}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

"""Replay the archived Dart fixtures using source files in this distribution."""
import argparse
import hashlib
import json
import os
import shutil
import subprocess
import tempfile
from pathlib import Path

ART = Path(__file__).resolve().parent / "artifacts"
SOURCE = "app/lib/data/live_translation_alignment.dart"


def copy_verified(source, expected_hash, target):
    raw = source.read_bytes()
    if hashlib.sha256(raw).hexdigest() != expected_hash:
        raise ValueError(f"摘要不符: {source.name}")
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_bytes(raw)


def stage(version, base):
    record = json.loads((ART / f"{version}.json").read_text())
    copy_verified(ART / f"{version}.dart", record["source_sha256"][SOURCE],
                  base / "lib/data/live_translation_alignment.dart")
    if version == "before":
        # The archived aligner uses this typedef alone from the app's helpers.
        core = base / "lib/core"
        core.mkdir(parents=True)
        (core / "utils.dart").write_text("typedef JsonMap = Map<String, dynamic>;\n")
    return record


def execute(dart, driver, base, expected_hash):
    script = base / driver
    copy_verified(ART / driver, expected_hash, script)
    return json.loads(subprocess.check_output([dart, script], cwd=base))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--timing", action="store_true", help="打印本机交错计时的全部样本")
    parser.add_argument("--dart", default="dart")
    args = parser.parse_args()
    binary = shutil.which(args.dart)
    if not binary:
        parser.error("请安装 Dart SDK，或通过 --dart 指定 dart 可执行文件")
    dart = os.path.abspath(binary)
    with tempfile.TemporaryDirectory() as temp:
        work = Path(temp)
        for version in ("before", "after"):
            base = work / version
            record = stage(version, base)
            result = execute(dart, "alignment_eval.dart", base, record["harness_sha256"])
            if result != record["results"]:
                raise SystemExit(f"{version}: 本机输出与记录不一致，请核对 Dart 版本")
            print(f"{version}: {result['fixture_passed']}/{result['fixture_total']} fixtures, "
                  f"{result['random']['matches']}/{result['random']['total']} oracle matches")
        if args.timing:
            record = json.loads((ART / "paired-timing.json").read_text())
            result = execute(dart, "alignment_timing.dart", work, record["harness_sha256"])
            print(json.dumps(result, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()

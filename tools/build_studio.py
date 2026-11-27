"""Rebuild the offline browser core without publishing compiler host paths."""
import subprocess
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def main():
    destination = ROOT / "docs/studio/core.js"
    with tempfile.TemporaryDirectory(dir=destination.parent) as build:
        output = Path(build) / "core.js"
        subprocess.run(
            ["dart", "compile", "js", "-O2", "--no-source-maps", "studio/bridge.dart",
             "-o", str(output)], cwd=ROOT, check=True,
        )
        output.replace(destination)


if __name__ == "__main__":
    main()

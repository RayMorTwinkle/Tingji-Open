# 聽記 Tingji Open

**把“谁在什么时候说了什么”留在自己的电脑上。** 给听记一段 WAV，它会生成按说话人排列的逐字稿。把 JSON 留给程序，把 SRT 放进播放器，或将 Markdown 带进采访笔记。权重准备好以后，音频处理可以全程断网。[交互展示](docs/index.html) · [中文短片](docs/media/promo.mp4)

## 先看一份可以拿走的字幕

在仓库根目录运行。下面这条命令只用 Python 标准库，适合先看时间戳和导出格式。

```sh
python3 -m tingji render examples/meeting.json --format srt
```

```srt
2
00:00:04,120 --> 00:00:08,110
陈川：我负责更新座位图，明天中午前发给志愿者。
```

这段中文是原创手工示例。想听实际识别效果，可以对照附带的英文双声线录音和未校对输出。留意第二轮，播报的 “the notes today” 被写成了 “the notice in May”。[中文示例](examples/meeting.json) · [试听 WAV](examples/studio.wav) · [原始推理结果](examples/studio.transcript.json) · [合成台词](tools/make_studio.py)

## 在自己的机器上转写

已验证的环境为 macOS arm64、CPython 3.12。先在独立环境安装推理依赖，再按模型准备指南下载并核验权重。准备完成后，可以在离线机器运行同样的命令。[模型准备与许可](MODELS.md)

```sh
python3.12 -m venv .venv
. .venv/bin/activate
python -m pip install -r requirements.txt
python -m tingji transcribe examples/studio.wav --models models --speakers 2 --language en --format json -o studio.json
python -m tingji render studio.json --format srt -o studio.srt
```

换成自己的采访时，省略 `--speakers` 即可自动估计人数。已知是两人访谈时可以指定 `--speakers 2`。中文录音可用 `--language zh`，默认自动识别。读取 M4A、视频或多声道文件前，先在本地转换。

```sh
ffmpeg -i interview.m4a -ac 1 -ar 16000 -c:a pcm_s16le interview.wav
python -m tingji transcribe interview.wav --models models --language zh --format md -o interview.md
```

## 从声音到可以核听的一行文字

| 步骤 | 终端客户端的行为 |
| --- | --- |
| 找轮次 | pyannote 分段与 CAM++ 声纹聚类在本机执行。按首次出现的顺序给说话人编号。 |
| 听写 | 对同一个人的相接或重叠轮次先取并集。长轮次在接近上限的安静短帧切开，再送入 SenseVoice。 |
| 留下时间 | 每段保存毫秒起止、说话人和文本，导出 SRT 时直接换算为播放器时间。不同说话人的重叠区间会保留。 |
| 核对与导出 | 人工核听后编辑 JSON，即可重新导出笔记与字幕。指定输出文件时，客户端先完成临时文件再原子替换。 |

本版面向短录音，接受至多 10 分钟的 16 kHz 单声道 PCM16 WAV，分离阶段需把采样读入内存。多人同时讲话时，每位说话人的片段仍来自同一份混音，逐字稿可能重复或错配。编号只在当前文件内有意义。识别空结果会返回空数组或空字幕，并在终端提示。

## 验证与贡献

```sh
python3 -m unittest discover -s tests -v
# 安装推理依赖、准备模型后，同时运行真实双声线 WAV 的端到端测试
TINGJI_MODELS=models python -m unittest discover -s tests -v
```

测试覆盖毫秒边界、重叠轮次、无效 WAV、导出失败保留旧文件，以及真实推理入口。欢迎提供可以公开的小样本、预期输出和运行命令。提交样本前请取得发言者同意。[测试源文件](tests/test_cli.py) · [实跑输出](docs/evals/artifacts/open-tests.txt)

工程附录记录 Tingji 主应用的另一项问题：一条实时译文，遇到重叠的离线轮次时应该归给谁。附录中的分数来自 Dart 对齐器；本页 WAV 演示的语音识别与分离另有独立输出。[对齐实验与可复现脚本](docs/evals/refactor-1126-report.md)

## 项目与许可

Tingji Open 是可独立运行的离线命令行客户端。主应用的录音界面、账户、同步、云端纪要和服务端均在独立版本中维护。本仓库的自有源代码采用 MIT 许可。模型权重适用各上游协议，仓库随附原创合成示例，不含模型权重。[MIT 许可](LICENSE) · [模型来源](MODELS.md)

展示页题图由 AI 生成。宣传片可随本项目原样展示；旁白涉及的声音与人格权益独立于代码许可。

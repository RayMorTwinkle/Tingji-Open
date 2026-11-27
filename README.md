<div align="center">

# 🎙️ 聽記 · Tingji Open

**会议结束了，那句重要的话，却还埋在录音里。**

### 把声音还给现场，让每句话都有来处。

一个本地优先的开源语音转写命令行工具：给它一段 WAV，带走有说话人和时间戳的逐字稿。

[![Python](https://img.shields.io/badge/Python-3.12-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://www.python.org/)
[![CPU](https://img.shields.io/badge/推理-本地_CPU-12A887?style=for-the-badge)](MODELS.md)
[![License](https://img.shields.io/badge/License-MIT-7357C7?style=for-the-badge)](LICENSE)
[![体验站](https://img.shields.io/badge/GitHub_Pages-在线体验-2188A8?style=for-the-badge&logo=github&logoColor=white)](https://raymortwinkle.github.io/Tingji-Open/)
[![宣传片](https://img.shields.io/badge/▶-中文宣传片-E69D45?style=for-the-badge)](https://raymortwinkle.github.io/Tingji-Open/media/promo.mp4)
[![Star](https://img.shields.io/badge/⭐-点个_Star-F1B93B?style=for-the-badge)](https://github.com/raymortwinkle/Tingji-Open)

**[✨ 在线交互体验站](https://raymortwinkle.github.io/Tingji-Open/) · [🎬 观看中文宣传片](https://raymortwinkle.github.io/Tingji-Open/media/promo.mp4) · [🚀 3 分钟上手](#quickstart) · [📊 实测对比](#evaluation) · [🏗️ 核心架构](#architecture)**

<a href="https://raymortwinkle.github.io/Tingji-Open/media/promo.mp4"><img src="docs/media/showcase-1.png" alt="聽記中文宣传片封面：把声音还给现场，点击观看" width="100%"></a>

**▶ 点击封面观看中文宣传片**　·　[进入在线交互展示 ↗](https://raymortwinkle.github.io/Tingji-Open/)

</div>

<table>
  <tr>
    <td width="50%" align="center"><img src="docs/media/showcase-2.png" alt="宣传片画面：通过时间戳回到原句" width="100%"><br><b>⏱️ 回到那一秒</b><br>让时间戳带你找回上下文</td>
    <td width="50%" align="center"><img src="docs/media/showcase-3.png" alt="宣传片画面：让每句话都有来处" width="100%"><br><b>🌿 让原话有迹可循</b><br>把声音整理成可带走的文字</td>
  </tr>
</table>

<details>
<summary>🎬 视频播放说明</summary>

<video controls width="100%" poster="docs/media/poster.jpg" src="https://raymortwinkle.github.io/Tingji-Open/media/promo.mp4"></video>

GitHub README 的视频标签可能无法直接播放；如果没有播放器，请[点击这里观看 MP4](https://raymortwinkle.github.io/Tingji-Open/media/promo.mp4)。以上画面来自宣传片，展示的是产品理念；本仓库交付的是独立命令行客户端，画面中的界面并非该客户端的操作界面。

</details>

## 💡 为什么做它？

🎧 采访、讨论或一场小小的会议结束后，想找回某句话，常常只能拖着进度条反复听。聽記把录音整理成带时间和说话人的文字：想核听时有线索，想分享时能导出字幕或笔记。🔒 模型准备好后，音频处理在自己的电脑上完成，断网也可以运行。

## ✨ 核心亮点

- 🏠 **声音留在本机**：使用本地 CPU 推理，模型权重准备完成后无需联网处理音频。
- 🗣️ **分清谁在说话**：自动估计说话人数，也可以在已知人数时手动指定；编号按首次出现顺序排列。
- ⏱️ **给文字留下时间**：每段记录毫秒级起止时间和说话人，方便回到音频核对原话。
- 📦 **一份内容，多种去处**：导出 JSON、SRT 或 Markdown；编辑 JSON 后还能重新生成字幕和笔记。
- 🌏 **多语言录音可用**：默认自动识别，也可指定中文、英文、粤语、日语或韩语。

> 识别和说话人分离都可能出错，重要内容请结合原音核听。重叠发言可能重复或错配，说话人编号仅在当前文件内有效。

<a id="architecture"></a>
## 🏗️ 工作原理

从一段短录音，到可以编辑、导出的逐字稿：

```mermaid
flowchart LR
    A["🎙️ WAV 音频"] --> B["pyannote<br/>语音分段"]
    B --> C["CAM++<br/>声纹聚类"]
    C --> D["合并同人相接轮次<br/>长轮次切分"]
    D --> E["SenseVoice Small<br/>语音识别"]
    E --> F["带时间与说话人的逐字稿"]
    F --> G["JSON · SRT · Markdown"]
```

客户端接收 **最长 10 分钟、16 kHz、单声道、PCM16 WAV**。模型需要单独下载；具体准备方式和上游许可见 [MODELS.md](MODELS.md)。

<a id="evaluation"></a>
## 📊 实测改善：让译文回到更合适的原句

下面是 **Tingji 主应用的 Dart 译文对齐器**在同条件下的改造对比，衡量实时译文回贴到离线句子的规则与性能；它不是本仓库 Python 客户端的语音识别评测。

| 测试场景 | 改造前 | 改造后 |
|:--|--:|--:|
| 命名场景：完整输出符合手写期望 | 7 / 11 | **11 / 11** |
| 固定种子：命中穷举参照选择 | 404 / 500 | **500 / 500** |
| 合成时间轴：译文回贴到边界吻合短轮 | 0 / 1,800 | **1,800 / 1,800** |
| 病态压力输入：离线时间字段读取次数 | 6,517,467 | **3,602** |
| 同一压力输入：完整函数调用中位数 | 123.579 ms | **1.389 ms** |

<details>
<summary>🔎 展开查看评测口径与边界</summary>

测量平台为 Apple M1 Max、Darwin arm64、Dart 3.14.0；前后使用相同依赖锁与夹具。压力输入包含 1,800 个短轮和一个覆盖全场的长轮，是有意放大的病态合成场景，不能视作真实会话的错贴率。字段读取次数不包括排序、集合操作和字符串拼接；计时则覆盖完整函数调用，预热后交替记录 12 对样本，表中为中位数，结果会受负载等因素影响。

普通短轮输入的中位数由 **1.509 ms** 变为 **1.623 ms**。这些数据不能推算语音识别速度、整场会议耗时或识别准确率；完全同时间的多人发言仍需要声音或人工判断。[查看完整报告、原始结果与复现方式](docs/evals/refactor-1126-report.md)。

</details>

<a id="quickstart"></a>
## 🚀 3 分钟本地跑起来

在仓库根目录运行 `python3 -m http.server 8765 --bind 127.0.0.1 --directory docs`，打开 [本地回放工作台](http://127.0.0.1:8765/studio/)。内置原声、译文与导出功能均可离线使用。

### 先看一份字幕：无需安装依赖或模型

在仓库根目录运行，只需要 Python 3：

```sh
python3 -m tingji render examples/meeting.json --format srt
```

```srt
2
00:00:04,120 --> 00:00:08,110
陈川：我负责更新座位图，明天中午前发给志愿者。
```

这是一份原创手工示例，适合先感受输出格式。也可以[试听英文双声线录音](examples/studio.wav)，并对照[未经校对的推理结果](examples/studio.transcript.json)：其中 “the notes today” 被识别成了 “the notice in May”。

### 想转写自己的录音？

已验证环境为 macOS arm64、CPython 3.12。先按[模型准备指南](MODELS.md)下载并校验权重至 `models` 目录，再在仓库根目录运行；模型下载与安装耗时取决于网络和机器，不包含在上面的快速预览中。

```sh
python3.12 -m venv .venv
. .venv/bin/activate
python -m pip install -r requirements.txt
python -m tingji transcribe examples/studio.wav --models models --speakers 2 --language en --format json -o studio.json
python -m tingji render studio.json --format srt -o studio.srt
```

换成自己的 WAV 时，将 `examples/studio.wav` 替换为文件路径；省略 `--speakers` 可自动估计人数，中文录音可指定 `--language zh`。其他格式或多声道音频请先转换，例如：

```sh
ffmpeg -i interview.m4a -ac 1 -ar 16000 -c:a pcm_s16le interview.wav
python -m tingji transcribe interview.wav --models models --language zh --format md -o interview.md
```

## 📚 延伸阅读 & 许可

- ✨ [在线交互体验站](https://raymortwinkle.github.io/Tingji-Open/) · 🎬 [中文宣传片](https://raymortwinkle.github.io/Tingji-Open/media/promo.mp4)
- 📊 [译文对齐评测报告与复现](docs/evals/refactor-1126-report.md) · 🧪 [客户端实跑测试日志](docs/evals/artifacts/open-tests.txt)
- 🧰 [模型准备与上游许可](MODELS.md) · 💬 [Ray 的个人主页](https://raymor.top)
- 📄 本仓库自有源代码采用 [MIT 许可](LICENSE)；模型权重需遵守各自的上游协议，仓库不含模型权重。宣传片可随本项目原样展示，旁白涉及的声音与人格权益独立于代码许可。

欢迎提供可公开的小样本、预期输出和运行命令；提交录音前请取得发言者同意。喜欢这个项目的话，欢迎点个 ⭐，让更多人找到它。

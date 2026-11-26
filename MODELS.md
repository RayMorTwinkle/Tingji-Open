# 准备本地模型

客户端用 pyannote 找到语音活动，用 CAM++ 嵌入聚类说话人，最后将各个轮次交给 SenseVoice Small。所有推理仅使用本机 CPU。下面的下载是一次性准备工作，可在另一台联网机器上完成，然后把整个模型目录搬到离线设备。[sherpa-onnx 分离文档](https://k2-fsa.github.io/sherpa/onnx/speaker-diarization/index.html) · [SenseVoice 文档](https://k2-fsa.github.io/sherpa/onnx/sense-voice/index.html)

## 获取与校验

按各自条款获取以下文件。命令对应 2026 年 11 月 26 日实际验证过的官方发布物。可使用浏览器按相同文件名保存，网络恢复后单独重试失败的文件。

```sh
mkdir -p downloads
cd downloads
curl -fL --retry 2 -O https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-sense-voice-zh-en-ja-ko-yue-int8-2024-07-17.tar.bz2
curl -fL --retry 2 -O https://github.com/k2-fsa/sherpa-onnx/releases/download/speaker-segmentation-models/sherpa-onnx-pyannote-segmentation-3-0.tar.bz2
curl -fL --retry 2 -O https://github.com/k2-fsa/sherpa-onnx/releases/download/speaker-recongition-models/3dspeaker_speech_campplus_sv_zh-cn_16k-common.onnx
cd ..
python3 tools/prepare_models.py downloads models
```

脚本逐块计算 SHA-256，检验两个压缩包与四个运行文件。新目录只有在整组成功后才出现。重跑会核对已有目录中的文件。如果验证失败，可用新的空目录名安装，再切换 `--models` 指向新目录。安装时请保留上游下载包和随附许可。[本次校验输出](docs/evals/artifacts/model-checksums.txt)

## 自备权重

`--models` 可接受其他本地目录。配套文件需要兼容本项目使用的 sherpa-onnx 配置；SenseVoice 须为兼容该接口的 ONNX 导出，词表需与权重配套，分段模型须能处理 16 kHz 单声道。自备模型可直接按下表命名。准备脚本专门用于上面的固定版本，客户端自身从所选目录加载。

| 文件 | 作用 |
| --- | --- |
| `sensevoice.onnx` | 每个发言轮次的语音识别 |
| `tokens.txt` | SenseVoice 词表 |
| `segmentation.onnx` | pyannote 分段 |
| `embedding.onnx` | 说话人嵌入与聚类 |

下载链接的文件名可能沿用多年。本次获取的 CAM++ 文件为 28,281,139 字节；SHA-256 为 `e6af4d4c444f3dab01d991bb9b7d5af98eb979e329f6c8880a19d5553561ed25`。本机全文件计算值与两处上游元数据一致。[GitHub 资产元数据](https://api.github.com/repos/k2-fsa/sherpa-onnx/releases/tags/speaker-recongition-models) · [Hugging Face 转换权重](https://huggingface.co/csukuangfj/speaker-embedding-models/blob/main/3dspeaker_speech_campplus_sv_zh-cn_16k-common.onnx)

## 授权与来源

- SenseVoiceSmall 的模型卡列为 model-license，采用单独的 FunASR 模型协议。商用范围仍有上游讨论，使用者需根据实际场景核实授权。[模型卡](https://huggingface.co/FunAudioLLM/SenseVoiceSmall) · [模型协议](https://github.com/modelscope/FunASR/blob/main/MODEL_LICENSE) · [上游澄清讨论](https://github.com/QwenAudio/SenseVoice/issues/334)
- pyannote segmentation 3.0 的模型卡标为 MIT。模型原仓说明了访问条件，ONNX 转换包由 sherpa-onnx 社区发布。[模型卡与访问说明](https://huggingface.co/pyannote/segmentation-3.0)
- CAM++ 来自 3D-Speaker，项目源码使用 Apache-2.0，模型使用应查阅对应模型卡。[3D-Speaker 项目](https://github.com/modelscope/3D-Speaker) · [CAM++ 模型卡](https://modelscope.cn/models/iic/speech_campplus_sv_zh-cn_16k-common)

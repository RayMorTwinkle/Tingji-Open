# 两种离线示例

`meeting.json` 是原创中文采访式文本，供测试字幕时间格式、导出和二次编辑。文本和时间是手工编写的，示例未使用个人录音。

`studio.wav` 用 eSpeak NG 的两种英语共振峰音色合成。文件本身就是可转写的输入。带 `--speakers 2 --language en` 的原始 CPU 输出存为 `studio.transcript.json`；它保留了识别错误，适合对照台词逐句核听。该素材用于检验程序连通性。识别质量评估另需具备授权的真实录音和独立人工标注。

在临时 Python 3.12 环境中可选装生成器依赖，随后运行以下命令，重新生成另一份 WAV。不同平台的合成库可能给出细微不同的音频。

```sh
python -m pip install espeakng-loader==0.2.4 numpy==2.5.5
python tools/make_studio.py studio-local.wav
```

合成台词来自仓库中的生成器；运行听记无需安装 eSpeak NG。[生成脚本](../tools/make_studio.py) · [eSpeak NG](https://github.com/espeak-ng/espeak-ng)

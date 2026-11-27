"""Versioned transcript interchange. All intervals are half-open milliseconds."""
import html
import json
import re


def _string(value, field):
    if not isinstance(value, str) or not value.strip():
        raise ValueError(f"{field} 必须为非空文本")
    return " ".join(value.split())


def _int(value, field):
    if type(value) is not int or value < 0:
        raise ValueError(f"{field} 必须为非负整数")
    return value


def validate(doc):
    if not isinstance(doc, dict) or doc.get("schema") != "tingji.transcript.v1":
        raise ValueError("文件格式应为 tingji.transcript.v1")
    title = _string(doc.get("title"), "title")
    duration = _int(doc.get("durationMs"), "durationMs")
    if not isinstance(doc.get("segments"), list):
        raise ValueError("segments 应为数组")
    segments = []
    for index, row in enumerate(doc["segments"], start=1):
        if not isinstance(row, dict):
            raise ValueError(f"第 {index} 段应为对象")
        start = _int(row.get("startMs"), "startMs")
        end = _int(row.get("endMs"), "endMs")
        if not start < end <= duration:
            raise ValueError(f"第 {index} 段的起止时间超出范围")
        segments.append({
            "startMs": start, "endMs": end,
            "speaker": _string(row.get("speaker"), "speaker"),
            "text": _string(row.get("text"), "text"),
        })
        if "translation" in row:
            segments[-1]["translation"] = _string(row["translation"], "translation")
        if "needsReview" in row:
            if type(row["needsReview"]) is not bool:
                raise ValueError("needsReview 应为布尔值")
            segments[-1]["needsReview"] = row["needsReview"]
    segments.sort(key=lambda row: (row["startMs"], row["endMs"]))
    return {"schema": "tingji.transcript.v1", "title": title,
            "durationMs": duration, "segments": segments}


def clock(ms, separator="."):
    seconds, millis = divmod(ms, 1000)
    minutes, sec = divmod(seconds, 60)
    hours, minute = divmod(minutes, 60)
    return f"{hours:02}:{minute:02}:{sec:02}{separator}{millis:03}"


def markdown_text(value):
    return re.sub(r"([\\`*_{}\[\]()#!|~>])", r"\\\1", html.escape(value, quote=False))


def render(doc, format_name):
    doc = validate(doc)
    if format_name == "json":
        return json.dumps(doc, ensure_ascii=False, indent=2) + "\n"
    if format_name == "srt":
        entries = []
        for i, row in enumerate(doc["segments"], start=1):
            start, end = clock(row["startMs"], ","), clock(row["endMs"], ",")
            text = html.escape(f"{row['speaker']}：{row['text']}", quote=False)
            if row.get("translation"):
                text += "\n" + html.escape(row["translation"], quote=False)
            entries.append(f"{i}\n{start} --> {end}\n{text}\n")
        return "\n".join(entries)
    if format_name != "md":
        raise ValueError("导出格式可选 md、srt 或 json")
    lines = ["# " + markdown_text(doc["title"]), ""]
    for row in doc["segments"]:
        stamp = f"{clock(row['startMs'])}–{clock(row['endMs'])}"
        speaker = markdown_text(row["speaker"])
        lines.extend((f"**{speaker}** · {stamp}", "", markdown_text(row["text"]), ""))
        if row.get("translation"):
            lines.extend(("> " + markdown_text(row["translation"]), ""))
    if not doc["segments"]:
        lines.append("没有可导出的发言。")
    return "\n".join(lines).rstrip() + "\n"

import 'dart:convert';

typedef TranscriptCue = ({
  int startMs,
  int endMs,
  String speaker,
  String text,
  String? translation,
  bool needsReview,
});

enum LiveFormat { md, srt, json }

String _stamp(int ms, String separator) {
  String pad(int n, int width) => n.toString().padLeft(width, '0');
  return '${pad(ms ~/ 3600000, 2)}:${pad(ms ~/ 60000 % 60, 2)}:${pad(ms ~/ 1000 % 60, 2)}$separator${pad(ms % 1000, 3)}';
}

String renderLiveTranscript(
  String title,
  int durationMs,
  List<TranscriptCue> cues,
  LiveFormat format,
) {
  if (format == LiveFormat.json) {
    return const JsonEncoder.withIndent('  ').convert({
      'schema': 'tingji.transcript.v1',
      'title': title,
      'durationMs': cues.fold(
        durationMs,
        (end, cue) => cue.endMs > end ? cue.endMs : end,
      ),
      'segments': [
        for (final cue in cues)
          {
            'startMs': cue.startMs,
            'endMs': cue.endMs,
            'speaker': cue.speaker,
            'text': cue.text,
            if (cue.translation != null) 'translation': cue.translation,
            if (cue.needsReview) 'needsReview': true,
          },
      ],
    });
  }

  const html = HtmlEscape(HtmlEscapeMode.element);
  String clean(String text) =>
      html.convert(text.trim().replaceAll(RegExp(r'\s+'), ' '));
  String markdown(String text) => clean(text)
      .replaceAllMapped(RegExp(r'[\\`*_{}\[\]()#!|~>]'), (m) => '\\${m[0]}');
  final result = StringBuffer();
  if (format == LiveFormat.md) result.writeln('# ${markdown(title)}\n');
  for (var i = 0; i < cues.length; i++) {
    final cue = cues[i];
    if (format == LiveFormat.srt) {
      result.writeln(i + 1);
      result.writeln(
        '${_stamp(cue.startMs, ',')} --> ${_stamp(cue.endMs, ',')}',
      );
      result.writeln('${clean(cue.speaker)}: ${clean(cue.text)}');
      if (cue.translation != null) result.writeln(clean(cue.translation!));
    } else {
      result.writeln(
        '**${markdown(cue.speaker)}** · ${_stamp(cue.startMs, '.')}\n',
      );
      result.writeln(markdown(cue.text));
      if (cue.translation != null) {
        result.writeln('\n> ${markdown(cue.translation!)}');
      }
    }
    result.writeln();
  }
  return result.toString();
}

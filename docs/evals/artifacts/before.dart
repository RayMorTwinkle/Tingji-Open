import '../core/utils.dart';

/// Each live sentence goes to the processed segment with greatest positive time
/// overlap. Merged sentences are joined in time order; split sentences receive
/// the translation once, rather than duplicating it beneath every fragment.
List<JsonMap> alignLiveTranslations(
  List<JsonMap> live,
  List<JsonMap> segments,
) {
  final orderedLive = [...live]
    ..sort((a, b) => (a['startMs'] as int).compareTo(b['startMs'] as int));
  final orderedSegments = [...segments]
    ..sort((a, b) => (a['start_ms'] as int).compareTo(b['start_ms'] as int));
  final aligned = <String, List<String>>{};
  var first = 0;
  for (final sentence in orderedLive) {
    final start = sentence['startMs'] as int, end = sentence['endMs'] as int;
    while (first < orderedSegments.length &&
        (orderedSegments[first]['end_ms'] as int) <= start) {
      first++;
    }
    JsonMap? best;
    var greatest = 0;
    for (var i = first; i < orderedSegments.length; i++) {
      final segment = orderedSegments[i];
      if ((segment['start_ms'] as int) >= end) break;
      final overlap =
          (end < (segment['end_ms'] as int) ? end : segment['end_ms'] as int) -
          (start > (segment['start_ms'] as int)
              ? start
              : segment['start_ms'] as int);
      if (overlap > greatest) {
        best = segment;
        greatest = overlap;
      }
    }
    if (best != null) {
      aligned
          .putIfAbsent(best['id'] as String, () => [])
          .add(sentence['text'] as String);
    }
  }
  return [
    for (final entry in aligned.entries)
      {'id': entry.key, 'text': entry.value.join('\n')},
  ];
}

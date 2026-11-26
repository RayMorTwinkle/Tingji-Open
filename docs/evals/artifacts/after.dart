import 'dart:math' as math;

typedef _Turn = ({String id, int start, int end});

/// Attach each live translation at most once, using half-open audio intervals.
/// Rank by positive overlap, then total boundary error, then start/end/id.
/// Coincident timestamps alone cannot distinguish speakers with identical turns.
List<Map<String, dynamic>> alignLiveTranslations(
  List<Map<String, dynamic>> live,
  List<Map<String, dynamic>> segments,
) {
  if (live.isEmpty || segments.isEmpty) return [];
  final sentences = [...live]..sort(_compareSentences);
  final byStart = [
    for (final row in segments)
      (
        id: row['id'] as String,
        start: row['start_ms'] as int,
        end: row['end_ms'] as int,
      ),
  ]..removeWhere((turn) => turn.start >= turn.end);
  byStart.sort((a, b) => a.start.compareTo(b.start));
  final byEnd = [...byStart]..sort((a, b) => a.end.compareTo(b.end));
  final active = <_Turn>{};
  final aligned = <String, List<String>>{};
  var nextStart = 0, nextEnd = 0;

  for (final sentence in sentences) {
    final start = sentence['startMs'] as int, end = sentence['endMs'] as int;
    if (start >= end) continue;
    // Only starts are monotonic. Advancing to a sentence's END would drop
    // candidates needed for a shorter, overlapping sentence immediately after it.
    while (nextStart < byStart.length && byStart[nextStart].start <= start) {
      active.add(byStart[nextStart++]);
    }
    while (nextEnd < byEnd.length && byEnd[nextEnd].end <= start) {
      active.remove(byEnd[nextEnd++]);
    }

    _Turn? best;
    var greatest = 0, lowestError = 0;
    void consider(_Turn turn) {
      final overlap =
          math.min<int>(end, turn.end) - math.max<int>(start, turn.start);
      if (overlap < greatest) return;
      final error = (turn.start - start).abs() + (turn.end - end).abs();
      final current = best;
      if (overlap == greatest && current != null) {
        if (error > lowestError) return;
        if (error == lowestError && _compareTurns(turn, current) >= 0) return;
      }
      best = turn;
      greatest = overlap;
      lowestError = error;
    }

    for (final turn in active) {
      consider(turn);
    }
    // Each additional candidate starts strictly inside [start, end).
    for (var i = nextStart; i < byStart.length && byStart[i].start < end; i++) {
      consider(byStart[i]);
    }
    final target = best;
    if (target != null) {
      aligned.putIfAbsent(target.id, () => []).add(sentence['text'] as String);
    }
  }
  return [
    for (final entry in aligned.entries)
      {'id': entry.key, 'text': entry.value.join('\n')},
  ];
}

int _compareTurns(_Turn a, _Turn b) {
  final start = a.start.compareTo(b.start);
  if (start != 0) return start;
  final end = a.end.compareTo(b.end);
  return end != 0 ? end : a.id.compareTo(b.id);
}

int _compareSentences(Map<String, dynamic> a, Map<String, dynamic> b) {
  final start = (a['startMs'] as int).compareTo(b['startMs'] as int);
  if (start != 0) return start;
  final end = (a['endMs'] as int).compareTo(b['endMs'] as int);
  if (end != 0) return end;
  final firstId = a['id'], secondId = b['id'];
  // Current capture uses increasing integer IDs. Handle older rows without a
  // numeric ID consistently as well, including missing IDs with different text.
  if (firstId is int && secondId is! int) return -1;
  if (firstId is! int && secondId is int) return 1;
  final order = firstId is int && secondId is int
      ? firstId.compareTo(secondId)
      : '$firstId'.compareTo('$secondId');
  return order != 0
      ? order
      : (a['text'] as String).compareTo(b['text'] as String);
}

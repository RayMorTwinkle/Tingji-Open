import 'dart:math' as math;

typedef _Turn = ({String id, int start, int end});
typedef TranslationMatch = ({String id, bool needsReview});

/// Static interval index for a generation of offline turns. Late packets query
/// independently. Each subtree stores its maximum end so gaps prune immediately.
class TranslationIndex {
  TranslationIndex(List<Map<String, dynamic>> segments)
    : _turns = [
        for (final row in segments)
          if ((row['start_ms'] as int) >= 0 &&
              (row['end_ms'] as int) > row['start_ms'] &&
              (row['text'] == null ||
                  (row['text'] as String).trim().isNotEmpty))
            (
              id: row['id'] as String,
              start: row['start_ms'] as int,
              end: row['end_ms'] as int,
            ),
      ]..sort(_compareTurns) {
    _maxEnd = List.filled(_turns.length * 4, 0);
    if (_turns.isNotEmpty) _build(1, 0, _turns.length);
  }

  final List<_Turn> _turns;
  late final List<int> _maxEnd;

  int _build(int node, int lo, int hi) {
    if (hi - lo == 1) return _maxEnd[node] = _turns[lo].end;
    final mid = (lo + hi) ~/ 2;
    return _maxEnd[node] = math.max(
      _build(node * 2, lo, mid),
      _build(node * 2 + 1, mid, hi),
    );
  }

  TranslationMatch? match(int start, int end) {
    if (start < 0 || end <= start || _turns.isEmpty) return null;
    _Turn? best;
    var greatest = 0, lowestError = 0, tied = false;

    void visit(int node, int lo, int hi) {
      if (_maxEnd[node] <= start || _turns[lo].start >= end) return;
      if (hi - lo > 1) {
        final mid = (lo + hi) ~/ 2;
        visit(node * 2, lo, mid);
        visit(node * 2 + 1, mid, hi);
        return;
      }
      final turn = _turns[lo];
      final overlap =
          math.min<int>(end, turn.end) - math.max<int>(start, turn.start);
      final error = (start - turn.start).abs() + (end - turn.end).abs();
      if (overlap > greatest || (overlap == greatest && error < lowestError)) {
        best = turn;
        greatest = overlap;
        lowestError = error;
        tied = false;
      } else if (overlap == greatest && error == lowestError) {
        // Traversal is in stable (start, end, id) order.
        tied = true;
      }
    }

    visit(1, 0, _turns.length);
    final winner = best;
    return winner == null
        ? null
        : (id: winner.id, needsReview: tied || greatest * 2 < end - start);
  }

  List<Map<String, dynamic>> align(List<Map<String, dynamic>> live) {
    final aligned = <String, List<String>>{};
    final review = <String>{};
    for (final sentence in [...live]..sort(_compareSentences)) {
      final text = (sentence['text'] as String).trim();
      if (text.isEmpty) continue;
      final attachment = match(
        sentence['startMs'] as int,
        sentence['endMs'] as int,
      );
      if (attachment == null) continue;
      (aligned[attachment.id] ??= []).add(text);
      if (attachment.needsReview) review.add(attachment.id);
    }
    return [
      for (final entry in aligned.entries)
        {
          'id': entry.key,
          'text': entry.value.join('\n'),
          if (review.contains(entry.key)) 'needsReview': true,
        },
    ];
  }
}

List<Map<String, dynamic>> alignLiveTranslations(
  List<Map<String, dynamic>> live,
  List<Map<String, dynamic>> segments,
) => TranslationIndex(segments).align(live);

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

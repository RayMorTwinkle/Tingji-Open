import 'dart:collection';
import 'dart:convert';
import 'dart:math';

import 'lib/data/live_translation_alignment.dart';

typedef Row = Map<String, dynamic>;

Row line(int id, int start, int end, String text) => {
  'id': id,
  'startMs': start,
  'endMs': end,
  'text': text,
};
Row turn(String id, int start, int end) => {
  'id': id,
  'start_ms': start,
  'end_ms': end,
};
Row attached(String id, String text) => {'id': id, 'text': text};

typedef Fixture = ({
  String name,
  List<Row> live,
  List<Row> turns,
  List<Row> expected,
});

final fixtures = <Fixture>[
  (
    name: 'nested_exact',
    live: [line(1, 4000, 5000, '短句')],
    turns: [turn('long', 0, 10000), turn('short', 4000, 5000)],
    expected: [attached('short', '短句')],
  ),
  (
    name: 'same_left_smaller_boundary_error',
    live: [line(1, 200, 900, '共同起点')],
    turns: [turn('wide', 0, 2500), turn('tight', 0, 1000)],
    expected: [attached('tight', '共同起点')],
  ),
  (
    name: 'largest_intersection_first',
    live: [line(1, 200, 1000, '完整的一句')],
    turns: [turn('short', 200, 800), turn('wide', 100, 3000)],
    expected: [attached('wide', '完整的一句')],
  ),
  (
    name: 'split_once',
    live: [line(1, 0, 3000, '拆分')],
    turns: [turn('b', 1000, 3000), turn('a', 0, 1000)],
    expected: [attached('b', '拆分')],
  ),
  (
    name: 'join_in_time_order',
    live: [line(2, 400, 800, '第二句'), line(1, 0, 400, '第一句')],
    turns: [turn('a', 0, 800)],
    expected: [attached('a', '第一句\n第二句')],
  ),
  (
    name: 'silence_and_touching_edges',
    live: [line(1, 200, 300, '空隙')],
    turns: [turn('a', 0, 200), turn('b', 300, 400)],
    expected: [],
  ),
  (
    name: 'same_span_id_tiebreak',
    live: [line(1, 0, 100, '同分')],
    turns: [turn('z', 0, 100), turn('a', 0, 100)],
    expected: [attached('a', '同分')],
  ),
  (
    name: 'same_onset_numeric_live_id',
    live: [line(10, 0, 100, '十'), line(2, 0, 100, '二')],
    turns: [turn('a', 0, 100)],
    expected: [attached('a', '二\n十')],
  ),
  (
    name: 'discard_empty_ranges',
    live: [line(1, 700, 700, '零长'), line(2, 90, 80, '反向')],
    turns: [turn('a', 0, 1000), turn('b', 20, 20)],
    expected: [],
  ),
  (
    name: 'long_query_before_short_query',
    live: [line(1, 100, 900, '前'), line(2, 200, 300, '后')],
    turns: [turn('first', 200, 300), turn('second', 400, 900)],
    expected: [attached('second', '前'), attached('first', '后')],
  ),
  (
    name: 'equal_split_earlier_onset',
    live: [line(1, 0, 1000, '平分')],
    turns: [turn('z', 500, 1000), turn('a', 0, 500)],
    expected: [attached('a', '平分')],
  ),
];

// Independent exhaustive oracle for valid time intervals, one sentence at a
// time. Ranking is the spec in tuple order, independent of the indexed search.
String? oracle(int start, int end, List<Row> segments) {
  final scores = <List<dynamic>>[];
  for (final s in segments) {
    final left = s['start_ms'] as int, right = s['end_ms'] as int;
    final overlap = min(end, right) - max(start, left);
    if (overlap > 0) {
      scores.add([
        -overlap,
        (start - left).abs() + (end - right).abs(),
        left,
        right,
        s['id'],
      ]);
    }
  }
  scores.sort((a, b) {
    for (var k = 0; k < 4; k++) {
      final order = (a[k] as int).compareTo(b[k] as int);
      if (order != 0) return order;
    }
    return (a.last as String).compareTo(b.last as String);
  });
  return scores.isEmpty ? null : scores.first.last as String;
}

class _CountReads extends MapBase<String, dynamic> {
  _CountReads(this.row, this.count);
  final Row row;
  final List<int> count;
  @override
  dynamic operator [](Object? key) {
    if (key == 'start_ms' || key == 'end_ms') count[0]++;
    return row[key];
  }

  @override
  Iterable<String> get keys => row.keys;
  @override
  void operator []=(String key, dynamic value) =>
      throw UnsupportedError('read only');
  @override
  void clear() => throw UnsupportedError('read only');
  @override
  dynamic remove(Object? key) => throw UnsupportedError('read only');
}

void main() {
  final examples = [
    for (final f in fixtures)
      (() {
        final actual = alignLiveTranslations(f.live, f.turns);
        return {
          'case': f.name,
          'live': f.live,
          'turns': f.turns,
          'expected': f.expected,
          'actual': actual,
          'pass': jsonEncode(actual) == jsonEncode(f.expected),
        };
      })(),
  ];
  const trials = 500, seed = 1126;
  var passed = 0;
  final random = Random(seed);
  for (var i = 0; i < trials; i++) {
    final segments = <Row>[];
    for (var j = 0; j < 12; j++) {
      final s = random.nextInt(25) * 100;
      segments.add(
        turn(
          's${j.toString().padLeft(2, '0')}',
          s,
          s + (1 + random.nextInt(9)) * 100,
        ),
      );
    }
    segments.shuffle(random);
    final start = random.nextInt(35) * 100,
        end = start + (1 + random.nextInt(8)) * 100;
    final candidate = alignLiveTranslations([
      line(i, start, end, 'x'),
    ], segments);
    if (candidate.length <= 1 &&
        candidate.firstOrNull?['id'] == oracle(start, end, segments))
      passed++;
  }

  const n = 1800, stepMs = 4000;
  final live = [
    for (var i = 0; i < n; i++)
      line(i, i * stepMs + 100, i * stepMs + 1100, '句$i'),
  ];
  final turns = [
    turn('cover', 0, n * stepMs),
    for (var i = 0; i < n; i++)
      turn('s$i', i * stepMs + 100, i * stepMs + 1100),
  ];
  final counts = [0];
  final stress = alignLiveTranslations(live, [
    for (final row in turns) _CountReads(row, counts),
  ]);
  final byId = {for (final s in stress) s['id']: s['text']};
  final result = {
    'fixtures': examples,
    'fixture_passed': examples.where((e) => e['pass'] == true).length,
    'fixture_total': examples.length,
    'random': {'seed': seed, 'matches': passed, 'total': trials},
    'stress': {
      'span_ms': n * stepMs,
      'live': n,
      'offline': turns.length,
      'correct_targets': [
        for (var i = 0; i < n; i++)
          if (byId['s$i'] == '句$i') i,
      ].length,
      'offline_time_field_reads': counts.single,
    },
  };
  print(const JsonEncoder.withIndent('  ').convert(result));
}

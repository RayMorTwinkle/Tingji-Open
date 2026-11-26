// Staged by run_alignment.py with both git source trees, one Dart VM.
import 'dart:convert';

import 'before/lib/data/live_translation_alignment.dart' as baseline;
import 'after/lib/data/live_translation_alignment.dart' as candidate;

typedef Row = Map<String, dynamic>;
typedef Aligner = List<Row> Function(List<Row>, List<Row>);

Map<String, dynamic> measure(bool withCover) {
  const count = 1800, step = 4000, warmupPairs = 3, measuredPairs = 12;
  final live = <Row>[], segments = <Row>[];
  if (withCover) {
    segments.add({'id': 'cover', 'start_ms': 0, 'end_ms': count * step});
  }
  for (var i = 0; i < count; i++) {
    final start = i * step + 100, end = start + 1000;
    live.add({'id': i, 'startMs': start, 'endMs': end, 'text': '句$i'});
    segments.add({'id': 's$i', 'start_ms': start, 'end_ms': end});
  }

  final times = <Map<String, dynamic>>[];
  for (var pair = -warmupPairs; pair < measuredPairs; pair++) {
    final order = pair.isEven ? ['before', 'after'] : ['after', 'before'];
    for (final version in order) {
      final Aligner align = version == 'before'
          ? baseline.alignLiveTranslations
          : candidate.alignLiveTranslations;
      final watch = Stopwatch()..start();
      final result = align(live, segments);
      watch.stop();
      if (pair >= 0) {
        times.add({
          'pair': pair,
          'implementation': version,
          'elapsed_us': watch.elapsedMicroseconds,
          'returned_targets': result.length,
        });
      }
    }
  }
  return {
    'scene': withCover ? 'single_enclosing_turn' : 'disjoint_turns',
    'live': count,
    'offline': segments.length,
    'warmup_pairs': warmupPairs,
    'measured_pairs': measuredPairs,
    'samples': times,
  };
}

void main() {
  print(
    jsonEncode({
      'unit': 'microseconds',
      'inputs': 'ordinary Dart maps',
      'runs': [measure(false), measure(true)],
    }),
  );
}

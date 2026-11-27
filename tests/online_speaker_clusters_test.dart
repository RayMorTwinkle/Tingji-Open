import 'dart:typed_data';

import '../studio/lib/live/online_speaker_clusters.dart';

import '../studio/lib/live/speaker_timeline.dart';

void check(bool condition, String message) {
  if (!condition) throw StateError(message);
}

void main() {
  final a = Float32List.fromList([1, 0]);
  final b = Float32List.fromList([0, 1]);
  final tracker = OnlineSpeakerClusters();
  final first = tracker.observe(a);
  final provisional = tracker.observe(b);
  check(
    provisional.key == first.key && provisional.uncertain,
    'unconfirmed window',
  );
  final confirmed = tracker.observe(b);
  check(
    confirmed.key != first.key && !confirmed.uncertain,
    'confirmed second voice',
  );
  check(
    tracker.probe(a) == first.key && tracker.speakerCount == 2,
    'returning voice',
  );
  final split = OnlineSpeakerClusters(joinThreshold: .95, mergeThreshold: .75);
  final original = split.observe(a);
  final fragment = Float32List.fromList([.8, .6]);
  split.observe(fragment);
  final merged = split.observe(fragment);
  check(
    merged.merges.values.single == original.key && split.speakerCount == 1,
    'merged fragment',
  );
  final timeline = SpeakerTimeline();
  timeline.observe(16000, first.key, false);
  timeline.observe(32000, confirmed.key, true);
  check(timeline.at(30000, first.key).uncertain, 'low confidence turn');
  timeline.relabel(confirmed.key, first.key);
  check(
    timeline.at(33000, confirmed.key).key == first.key,
    'retroactive attribution',
  );
  print('Speaker confirmation, probing and relabeling passed');
}

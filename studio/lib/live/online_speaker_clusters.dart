import 'dart:typed_data';

import '../speakers/vector_math.dart';

class SpeakerObservation {
  const SpeakerObservation(this.key, this.merges, {this.uncertain = false});
  final bool uncertain;
  final String key;
  final Map<String, String> merges;
}

class _Voice {
  _Voice(this.key, Float32List vector, this.count)
    : sum = vector.toList(),
      center = vector;
  final String key;
  final List<double> sum;
  Float32List center;
  int count;
  void add(Float32List vector) {
    for (var i = 0; i < sum.length; i++) {
      sum[i] += vector[i];
    }
    count++;
    center = normalize(sum);
  }

  void absorb(_Voice other) {
    for (var i = 0; i < sum.length; i++) {
      sum[i] += other.sum[i];
    }
    count += other.count;
    center = normalize(sum);
  }
}

/// Independent implementation: stable identities, delayed births and merges.
/// Call with 2 s windows at 1 s intervals; probes must not update centroids.
class OnlineSpeakerClusters {
  OnlineSpeakerClusters({
    this.identify,
    this.joinThreshold = 0.56,
    this.mergeThreshold = 0.66,
  });
  final String? Function(Float32List vector)? identify;
  final double joinThreshold, mergeThreshold;
  final List<_Voice> _voices = [];
  _Voice? _candidate;
  String _last = 'speaker:0';
  int _next = 0;

  _Voice? _nearest(Float32List vector) {
    _Voice? nearest;
    var best = joinThreshold;
    for (final voice in _voices) {
      final score = cosine(vector, voice.center);
      if (score >= joinThreshold && (nearest == null || score > best)) {
        nearest = voice;
        best = score;
      }
    }
    return nearest;
  }

  String probe(Float32List vector) => _nearest(vector)?.key ?? _last;

  SpeakerObservation observe(Float32List input) {
    final vector = normalize(input);
    final merges = <String, String>{};
    final known = identify?.call(vector);
    if (known != null) {
      _last = known;
      _candidate = null;
      return SpeakerObservation(_last, merges);
    }
    final nearest = _nearest(vector);
    if (nearest != null) {
      nearest.add(vector);
      _last = nearest.key;
      _candidate = null;
    } else if (_voices.isEmpty) {
      final v = _Voice('speaker:${_next++}', vector, 1);
      _voices.add(v);
      _last = v.key;
    } else {
      // Two agreeing windows are required before a novel voice becomes stable.
      if (_candidate == null ||
          cosine(vector, _candidate!.center) < joinThreshold) {
        _candidate = _Voice('speaker:${_next++}', vector, 1);
      } else {
        _candidate!.add(vector);
      }
      if (_candidate!.count >= 2) {
        _voices.add(_candidate!);
        _last = _candidate!.key;
        _candidate = null;
      }
    }
    for (var i = 0; i < _voices.length; i++) {
      for (var j = _voices.length - 1; j > i; j--) {
        final a = _voices[i], b = _voices[j];
        // Only absorb a fragment when its vector strongly agrees.
        final threshold = (a.count <= 2 || b.count <= 2)
            ? mergeThreshold - 0.04
            : mergeThreshold;
        if (cosine(a.center, b.center) >= threshold) {
          merges[b.key] = a.key;
          a.absorb(b);
          _voices.removeAt(j);
          if (_last == b.key) {
            _last = a.key;
          }
        }
      }
    }
    return SpeakerObservation(_last, merges, uncertain: _candidate != null);
  }

  int get speakerCount => _voices.length;
}

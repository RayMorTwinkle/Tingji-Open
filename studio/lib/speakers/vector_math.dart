import 'dart:math' as math;
import 'dart:typed_data';

Float32List normalize(List<double> values) {
  final norm = math.sqrt(values.fold<double>(0, (s, v) => s + v * v));
  if (!norm.isFinite || norm <= 1e-12) {
    throw ArgumentError('embedding_invalid');
  }
  return Float32List.fromList(values.map((v) => v / norm).toList());
}

double cosine(List<double> a, List<double> b) {
  if (a.isEmpty || a.length != b.length) return -1;
  double dot = 0, aa = 0, bb = 0;
  for (var i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    aa += a[i] * a[i];
    bb += b[i] * b[i];
  }
  if (aa <= 1e-12 || bb <= 1e-12) return -1;
  final score = dot / math.sqrt(aa * bb);
  return score.isFinite ? score.clamp(-1, 1) : -1;
}

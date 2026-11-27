/// Window centers and turn midpoints are sample offsets in a 16 kHz stream.
/// Final VAD turns arrive chronologically. Retire windows behind their midpoint.
class SpeakerTimeline {
  final _windows = <({int center, String key, bool uncertain})>[];

  void observe(int center, String key, bool uncertain) {
    _windows.add((center: center, key: key, uncertain: uncertain));
  }

  ({String key, bool uncertain}) at(int middle, String fallback) {
    if (_windows.isEmpty) return (key: fallback, uncertain: true);
    final previous = _windows.lastIndexWhere((w) => w.center <= middle);
    if (previous > 0) _windows.removeRange(0, previous);
    var window = _windows.first;
    if (_windows.length > 1 &&
        (_windows[1].center - middle).abs() < (window.center - middle).abs()) {
      window = _windows[1];
    }
    return (
      key: window.key,
      uncertain: window.uncertain || (window.center - middle).abs() > 16000,
    );
  }

  void relabel(String from, String to) {
    for (var i = 0; i < _windows.length; i++) {
      final w = _windows[i];
      if (w.key == from) {
        _windows[i] = (center: w.center, key: to, uncertain: w.uncertain);
      }
    }
  }
}

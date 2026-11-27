// Rebuild with python3 tools/build_studio.py from the repository root.
import 'dart:convert';
import 'dart:js_interop';

import 'lib/live_export.dart';
import 'lib/live_translation_alignment.dart';

@JS('createTurnMatcher')
external set createTurnMatcher(JSFunction function);
@JS('exportTranscript')
external set exportTranscript(JSFunction function);

List<Map<String, dynamic>> rows(String encoded) =>
    (jsonDecode(encoded) as List).cast<Map<String, dynamic>>();

void main() {
  createTurnMatcher = ((String encoded) {
    final index = TranslationIndex(rows(encoded));
    return ((int start, int end) {
      final match = index.match(start, end);
      return jsonEncode(
        match == null
            ? null
            : {'id': match.id, 'needsReview': match.needsReview},
      );
    }).toJS;
  }).toJS;
  exportTranscript =
      ((String title, int duration, String encoded, String format) =>
              renderLiveTranscript(title, duration, [
                for (final row in rows(encoded))
                  (
                    startMs: row['startMs'] as int,
                    endMs: row['endMs'] as int,
                    speaker: row['speaker'] as String,
                    text: row['text'] as String,
                    translation: row['translation'] as String?,
                    needsReview: row['needsReview'] == true,
                  ),
              ], LiveFormat.values.byName(format)))
          .toJS;
}

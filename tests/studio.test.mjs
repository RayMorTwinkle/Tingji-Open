import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import test from 'node:test';
import { Replay } from '../docs/studio/replay.mjs';

const browser = vm.createContext({ console, TextDecoder, TextEncoder });
browser.self = browser;
vm.runInContext(
  readFileSync(new URL('../docs/studio/core.js', import.meta.url), 'utf8'),
  browser,
);
const matcher = (turns) => {
  const query = browser.createTurnMatcher(JSON.stringify(turns));
  return (lo, hi) => JSON.parse(query(lo, hi));
};
const turn = (id, start_ms, end_ms, text = id) => ({
  id,
  start_ms,
  end_ms,
  text,
});

test('standalone compiled index agrees with exhaustive half-open interval ranking', () => {
  let seed = 619;
  const random = (n) =>
    (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) % n;
  const turns = Array.from({ length: 400 }, (_, i) => {
    const lo = random(10000);
    return turn(String(i), lo, lo + random(1200), i % 10 ? 'voice' : ' ');
  });
  const query = matcher(turns);
  for (let i = 0; i < 500; i++) {
    const lo = random(11000),
      hi = lo + 1 + random(1400);
    const ranked = turns
      .filter((t) => t.text.trim() && t.start_ms < t.end_ms)
      .map((t) => ({
        ...t,
        overlap: Math.min(hi, t.end_ms) - Math.max(lo, t.start_ms),
        error: Math.abs(lo - t.start_ms) + Math.abs(hi - t.end_ms),
      }))
      .filter((t) => t.overlap > 0)
      .sort(
        (a, b) =>
          b.overlap - a.overlap ||
          a.error - b.error ||
          a.start_ms - b.start_ms ||
          a.end_ms - b.end_ms ||
          (a.id < b.id ? -1 : 1),
      );
    const [a, b] = ranked;
    assert.deepEqual(
      query(lo, hi),
      a
        ? {
            id: a.id,
            needsReview:
              a.overlap * 2 < hi - lo ||
              (a.overlap === b?.overlap && a.error === b?.error),
          }
        : null,
    );
  }
});

test('retroactive correction moves one attachment; seeking reconstructs its previous owner', () => {
  const replay = new Replay(
    {
      segments: [
        { startMs: 0, endMs: 10, text: 'one' },
        { startMs: 20, endMs: 30, text: 'two' },
      ],
      packets: [
        { atMs: 15, id: 1, startMs: 0, endMs: 10, text: 'first' },
        { atMs: 40, id: 1, startMs: 21, endMs: 30, text: 'corrected' },
        { atMs: 32, id: 2, startMs: 10, endMs: 20, text: 'silence' },
      ],
    },
    matcher,
  );
  replay.seek(42);
  assert.deepEqual(
    replay.snapshot().map((s) => s.translation),
    [null, 'corrected'],
  );
  replay.seek(15);
  assert.deepEqual(
    replay.snapshot().map((s) => s.translation),
    ['first', null],
  );
  replay.seek(0);
  assert.equal(replay.attachments.size, 0);
});

test('bundle exports three bilingual formats without a server', () => {
  const cues = JSON.stringify([
    {
      startMs: 4000000,
      endMs: 4000321,
      speaker: 'S',
      text: '*one* <tag>',
      translation: '译文',
      needsReview: true,
    },
  ]);
  const render = (f) => browser.exportTranscript('Session', 1, cues, f);
  assert.match(
    render('srt'),
    /01:06:40,000 --> 01:06:40,321\nS: \*one\* &lt;tag&gt;\n译文/,
  );
  assert.ok(render('md').includes('\\*one\\*'));
  assert.match(render('md'), /> 译文/);
  assert.equal(JSON.parse(render('json')).durationMs, 4000321);
  assert.equal(JSON.parse(render('json')).segments[0].needsReview, true);
});

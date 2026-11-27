import { Replay } from './replay.mjs';

const el = (id) => document.getElementById(id);
const audio = el('audio');
const clock = (ms) =>
  [Math.floor(ms / 60000), Math.floor(ms / 1000) % 60]
    .map((n) => String(n).padStart(2, '0'))
    .join(':');
let session,
  replay,
  active,
  drawnVersion = 0,
  failed = false;

function node(tag, text, css) {
  const n = document.createElement(tag);
  n.textContent = text;
  if (css) n.className = css;
  return n;
}

function highlight(value, query) {
  const fragment = document.createDocumentFragment();
  if (!query) {
    fragment.append(value);
    return fragment;
  }
  const escaped = Array.from(query, (ch) =>
    '\\^$.*+?()[]{}|'.includes(ch) ? '\\' + ch : ch,
  ).join('');
  let offset = 0;
  for (const match of value.matchAll(new RegExp(escaped, 'giu'))) {
    fragment.append(value.slice(offset, match.index), node('mark', match[0]));
    offset = match.index + match[0].length;
  }
  fragment.append(value.slice(offset));
  return fragment;
}

function drawRows() {
  const query = el('search').value.trim();
  const fragment = document.createDocumentFragment();
  let count = 0;
  for (const s of replay.snapshot()) {
    const source = highlight(s.text, query),
      translation = highlight(
        s.translation ?? '等待译文',
        s.translation ? query : '',
      );
    if (
      query &&
      !source.querySelector('mark') &&
      !translation.querySelector('mark')
    )
      continue;
    const row = node('article', '', 'cue');
    row.dataset.id = s.id;
    row.classList.toggle('active', active === s.id);
    const stamp = node(
      'button',
      s.speaker + ' · ' + clock(s.startMs),
      s.speaker === replay.turns[0].speaker ? 'stamp' : 'stamp other',
    );
    stamp.onclick = () => seek(s.startMs);
    const lines = node('div', '', 'lines');
    const left = node('p', ''),
      right = node('p', '', 'target');
    left.lang = 'en';
    left.append(source);
    right.append(translation);
    if (s.needsReview) right.append(node('small', ' · 时间待核对'));
    lines.append(left, right);
    row.append(stamp, lines);
    fragment.append(row);
    count++;
  }
  el('count').textContent =
    count + ' 段发言 · ' + replay.attachments.size + ' 条译文已回贴';
  if (!count) fragment.append(node('p', '没有匹配的发言'));
  el('rows').replaceChildren(fragment);
}

function drawTracks() {
  const speakers = [...new Set(replay.turns.map((s) => s.speaker))];
  for (const speaker of speakers) {
    const track = node('div', '', 'track'),
      rail = node('div', '', 'rail');
    for (const turn of replay.turns.filter((s) => s.speaker === speaker)) {
      const button = node('button', '');
      button.style.left = (100 * turn.startMs) / session.durationMs + '%';
      button.style.width =
        (100 * (turn.endMs - turn.startMs)) / session.durationMs + '%';
      button.setAttribute('aria-label', speaker + ' ' + clock(turn.startMs));
      button.onclick = () => seek(turn.startMs);
      rail.append(button);
    }
    track.append(node('span', speaker), rail);
    el('tracks').append(track);
  }
}

function drawWave(ms) {
  const canvas = el('wave'),
    ctx = canvas.getContext('2d'),
    scale = window.devicePixelRatio || 1;
  const w = Math.round(canvas.clientWidth * scale),
    h = Math.round(canvas.clientHeight * scale);
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w;
    canvas.height = h;
  }
  ctx.clearRect(0, 0, w, h);
  const theme = getComputedStyle(canvas);
  const played = theme.getPropertyValue('--pine'),
    remaining = theme.getPropertyValue('--soft');
  const step = w / session.peaks.length;
  for (const [i, peak] of session.peaks.entries()) {
    ctx.fillStyle =
      i / session.peaks.length <= ms / session.durationMs ? played : remaining;
    const height = Math.max(scale, Math.sqrt(peak) * h);
    ctx.fillRect(i * step, (h - height) / 2, Math.max(1, step * 0.63), height);
  }
}

function update(ms) {
  if (!replay) return;
  const patched = replay.seek(ms);
  const nextActive = replay.turns.find(
    (s) => s.startMs <= ms && ms < s.endMs,
  )?.id;
  if (patched || !drawnVersion) {
    active = nextActive;
    drawRows();
    drawnVersion++;
  } else if (active !== nextActive) {
    active = nextActive;
    for (const row of el('rows').children)
      row.classList.toggle('active', row.dataset.id === active);
  }
  el('clock').value = clock(ms);
  el('seek').value = ms;
  el('seek').setAttribute('aria-valuetext', clock(ms));
  el('next').disabled = replay.next === undefined;
  drawWave(ms);
}

function seek(ms) {
  audio.currentTime = ms / 1000;
  update(ms);
}

function error(message) {
  el('error').hidden = false;
  el('error').replaceChildren(node('p', message));
  const retry = node('button', '重新载入');
  retry.onclick = () => location.reload();
  el('error').append(retry);
}

async function init() {
  const response = await fetch('session.json');
  if (!response.ok) throw Error('session');
  session = await response.json();
  replay = new Replay(session, (turns) => {
    const match = window.createTurnMatcher(JSON.stringify(turns));
    return (start, end) => JSON.parse(match(start, end));
  });
  drawTracks();
  el('duration').textContent = clock(session.durationMs);
  el('seek').max = session.durationMs;
  el('seek').disabled = false;
  el('export').disabled = false;
  el('play').disabled = failed;
  el('state').textContent = failed ? '原声不可用' : '待播放';
  el('seek').oninput = (event) => seek(Number(event.target.value));
  el('next').onclick = () => {
    if (replay.next !== undefined) seek(replay.next);
  };
  el('speed').onchange = (event) => {
    audio.playbackRate = parseFloat(event.target.value);
  };
  el('search').oninput = drawRows;
  el('play').onclick = async () => {
    if (!audio.paused) {
      audio.pause();
      return;
    }
    try {
      await audio.play();
    } catch {
      error('原声播放失败，可拖动时间轴继续查看逐字稿。');
    }
  };
  el('export').onclick = () => {
    const format = el('format').value;
    const text = window.exportTranscript(
      session.title,
      session.durationMs,
      JSON.stringify(replay.snapshot()),
      format,
    );
    const url = URL.createObjectURL(
      new Blob([text], {
        type:
          format === 'json' ? 'application/json' : 'text/plain;charset=utf-8',
      }),
    );
    const a = node('a', '');
    a.href = url;
    a.download = session.title + '.' + format;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 3000);
  };
  for (const button of document.querySelectorAll('button[data-layout]')) {
    button.onclick = () => {
      el('rows').dataset.layout = button.dataset.layout;
      for (const sibling of button.parentNode.children)
        sibling.setAttribute('aria-pressed', sibling === button);
    };
  }
  new ResizeObserver(() => drawWave(replay.time)).observe(el('wave'));
  update(0);
}
// Paused seeks already updated the transcript at the exact requested time.
// Media decoders may report an earlier sample boundary after seeking.
audio.addEventListener('timeupdate', () => {
  if (!audio.paused && !audio.seeking) {
    update(Math.max(replay?.time ?? 0, Math.round(audio.currentTime * 1000)));
  }
});
audio.addEventListener('ended', () => update(session.durationMs));
audio.addEventListener('play', () =>
  update(Math.round(audio.currentTime * 1000)),
);
for (const event of ['play', 'pause', 'ended'])
  audio.addEventListener(event, () => {
    el('state').textContent = audio.ended
      ? '回放结束'
      : audio.paused
        ? '已暂停'
        : '播放中';
    el('play').textContent = audio.paused ? '▶ 播放' : 'Ⅱ 暂停';
  });
audio.addEventListener('error', () => {
  failed = true;
  el('play').disabled = true;
  el('state').textContent = '原声不可用';
  error('未能读取本地原声，可继续操作时间轴。');
});
init().catch(() => {
  el('state').textContent = '载入失败';
  error('未能载入回放。请通过本地 HTTP 服务打开工作台。');
});

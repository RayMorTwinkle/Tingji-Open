'use strict';

const turnLabels = { long: '长段', short: '短句', a: '前段', b: '后段' };
const explanations = {
  nested: {
    old: '两段都覆盖译文的全部时长。旧规则保留先扫描到的长段。',
    new: '两段交集相同。短句的两端都和译文吻合，边界误差更小。'
  },
  split: {
    old: '译文跨过两个片段，与后段相交的时间更长，只归入后段一次。',
    new: '最大正交集仍然优先。拆分前的译文只归入后段一次。'
  },
  silence: {
    old: '译文只碰到前后两段的端点。没有正长度的交集，保留空缺。',
    new: '译文只碰到前后两段的端点。没有正长度的交集，保留空缺。'
  }
};

function node(tag, className, text) {
  const el = document.createElement(tag);
  el.className = className;
  if (text !== undefined) el.textContent = text;
  return el;
}

function showRecording() {
  const scene = document.querySelector('[name="scene"]:checked').value;
  const version = document.querySelector('[name="version"]:checked').value;
  const run = recorded[scene];
  const picked = run[version][0]?.id;
  const rows = run.turns.map(turn => ({
    id: turn.id, label: turnLabels[turn.id], start: turn.start_ms, end: turn.end_ms
  }));
  rows.push({id: null, label: '实时译文', start: run.live.startMs, end: run.live.endMs});
  const limit = Math.max(...rows.map(row => row.end));
  const ms = limit < 1000;
  const unit = ms ? 'ms' : 's';
  const steps = limit === 10000 ? 5 : limit === 3000 ? 3 : 4;
  const diagram = document.getElementById('diagram');
  const ruler = node('div', 'ruler');
  ruler.append(node('span', 'track-name', '时间'));
  const axis = node('div', 'axis');
  for (let tick = 0; tick <= steps; tick++) {
    const t = limit * tick / steps;
    const label = node('small', '', (ms ? t : t / 1000) + unit);
    label.style.left = (100 * tick / steps) + '%';
    axis.append(label);
  }
  ruler.append(axis);
  diagram.replaceChildren(ruler);
  for (const row of rows) {
    const track = node('div', 'track');
    const rail = node('div', 'rail');
    const bar = node('div', 'bar');
    if (row.id === null) bar.classList.add('translation');
    if (row.id === picked) bar.classList.add('picked');
    bar.style.left = (100 * row.start / limit) + '%';
    bar.style.width = (100 * (row.end - row.start) / limit) + '%';
    rail.append(bar);
    track.append(node('span', 'track-name', row.label), rail);
    diagram.append(track);
  }
  const result = picked ? '归入' + turnLabels[picked] : '暂不归入任何段';
  diagram.setAttribute('aria-label', rows.map(row => row.label + '从' + row.start + '至' + row.end + '毫秒').join('，') + '。译文' + result);
  document.getElementById('outcome').replaceChildren(
    node('strong', '', '译文' + result),
    node('p', '', explanations[scene][version])
  );
}

document.getElementById('scenes').addEventListener('change', showRecording);
document.getElementById('versions').addEventListener('change', showRecording);
showRecording();

const audio = document.getElementById('studio-audio');
const audioStatus = document.getElementById('audio-status');
for (const cue of document.querySelectorAll('[data-start]')) {
  cue.addEventListener('click', async () => {
    try {
      audio.currentTime = Number(cue.dataset.start);
      await audio.play();
      audioStatus.textContent = '';
    } catch {
      audioStatus.textContent = '浏览器未能播放，请使用上方的音频控件重试。';
    }
  });
}

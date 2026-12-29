// The rough stage: plain shapes, to find out whether a scene plays well.
// The engine decides everything. This file shows it and passes taps on; stages/<scene>.js is how each scene looks.
//   ?scene=hollow-ford   which scene (last-call if left out)
//   ?seed=7       the first play          ?bar=1     the forecast bar from the first play
//   ?beat=2500    ms for each turn        ?mind=1    the character's beliefs open from the start
import { createScene, tap, step, belief, forecast, outcome } from './engine.mjs';

const SCENES = { 'last-call': 'Last Call at the Blink', 'hollow-ford': 'The Census of Hollow Ford',
  mapmaker: 'The Mapmaker of the Unfinished Sea' };
const $ = id => document.getElementById(id), ask = new URLSearchParams(location.search);
const pick = Object.hasOwn(SCENES, ask.get('scene') ?? '') ? ask.get('scene') : 'last-call';
const view = (await import(`./stages/${pick}.js`)).default, { scene, things } = view;
const [WHO] = Object.keys(scene.learners), ACTIONS = scene.learners[WHO].actions;
const BEAT = Math.max(200, Number(ask.get('beat')) || 3800), KEEP = 'toon-stage:' + scene.id;

// What has been seen, kept between visits. Private windows may refuse, so it is never needed.
let kept = { plays: 0, seen: [] };
try { kept = { ...kept, ...JSON.parse(localStorage.getItem(KEEP)) }; } catch { /* start fresh */ }
const keep = () => { try { localStorage.setItem(KEEP, JSON.stringify(kept)); } catch { /* not kept */ } };

let s = createScene(scene, 1), played = false, seed = 0, timer = 0, undo = 0, pointed = [], tuned = false, last = null, sound = true;

// What a view may use to move its shapes about.
const move = (id, x, y, more = '') => { $(id).style.transform = `translate(${x}px,${y}px) ${more}`; };
const fx = (svg, ms) => {
  const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  g.innerHTML = svg; $('fx').append(g); setTimeout(() => g.remove(), Math.min(ms, BEAT));
};
const go = ([x, y]) => move('hero', view.hero[0] + (x - view.hero[0]) * .45, view.hero[1] + (y - view.hero[1]) * .25);
const kit = { $, move, go, fx };

const song = new Audio(); song.preload = 'none'; song.loop = true; song.volume = .45; song.src = view.song;
let ears = null;
function blip(worth) {              // a tap is heard: high when it is heeded, low when they are tired of it
  if (!sound) return;
  try {
    ears ??= new AudioContext(); ears.resume();
    const o = ears.createOscillator(), g = ears.createGain(), t = ears.currentTime;
    o.frequency.value = 260 + 420 * worth; g.gain.setValueAtTime(.12, t); g.gain.exponentialRampToValueAtTime(.001, t + .18);
    o.connect(g).connect(ears.destination); o.start(t); o.stop(t + .2);
  } catch { /* no sound */ }
}

function look(t) {                  // the eye turns to a thing
  if (!t) return move('iris', 14, 0);
  const [x, y] = view.where(t, s), dx = x - view.hero[0], dy = y - view.hero[1], far = Math.hypot(dx, dy) || 1;
  move('iris', dx / far * 20, dy / far * 20);
}

function draw() {
  view.draw(s, kit);
  [...$('bulbs').children].forEach((b, i) => b.setAttribute('fill', i < scene.turns - s.turn ? '#ffb02e' : '#241a2c'));
  drawHeed(); drawForecast(); drawMind();
}
const drawHeed = () => move('lid', 0, 44 * (1 - s.learners[WHO].heed / 255));   // pestered, the eyelid droops

function drawForecast() {
  const show = played && (kept.plays > 0 || ask.get('bar') === '1');
  $('forecast').hidden = !show;
  if (!show) return;
  const f = forecast(scene, s, 60), parts = [];
  let unknown = 0;
  for (const e of scene.endings) {
    if (kept.seen.includes(e)) parts.push([view.endings[e].name, f.odds[e], view.endings[e].color]); else unknown += f.odds[e];
  }
  if (kept.seen.length < scene.endings.length) parts.push(['?', unknown, 'var(--unknown)']);
  $('fill').style.width = f.progress + '%';
  if ($('fill').children.length !== parts.length) $('fill').innerHTML = parts.map(() => '<i></i>').join('');
  parts.forEach(([, odds, color], i) => Object.assign($('fill').children[i].style, { width: odds + '%', background: color }));
  $('key').innerHTML = parts.map(([n, odds, color]) => `<span><b style="background:${color}"></b>${n} ${odds}%</span>`).join('');
  $('track').setAttribute('aria-label', 'Forecast: ' + parts.map(([n, o]) => `${n === '?' ? 'unknown' : n} ${o}%`).join(', '));
}

function drawMind() {
  if ($('mind').hidden || !played) return;
  const L = s.learners[WHO], meter = v => `<span class="meter"><i style="width:${v / 2.55}%"></i></span>`;
  const rows = Object.keys(ACTIONS).map(a => {
    const b = belief(scene, s, WHO, a), tried = b.key in L.beliefs;
    const thinks = !tried ? 'not tried' : b.eff > 5 ? 'helps a lot' : b.eff > 0 ? 'helps' : b.eff > -3 ? 'does little' : 'a setback';
    return `<tr class="${last === a ? 'now' : ''}"><td>${view.expects[a]}${view.when[b.context] ?? ''}</td><td>${thinks}${L.real?.includes(b.key) ? ', and it is real' : ''}</td><td>${meter(b.conf)}</td><td>${meter(L.attention[a].sal)}</td></tr>`;
  }).join('');
  const told = Object.entries(L.claims).map(([k, c]) => `<tr><td>${scene.claims[k].text}</td><td>${meter(c.conf)}</td><td>${c.by.join(', ')}</td></tr>`).join('');
  const world = Object.entries(s.world).filter(([, v]) => typeof v === 'number').map(([k, v]) => `${k} ${v}`).join(', ');
  $('mind').innerHTML = `<table><thead><tr><th>${view.name} thinks</th><th></th><th>Sure of it</th><th>In mind</th></tr></thead><tbody>${rows}</tbody></table>
    ${told && `<table class="told"><thead><tr><th>${view.name} has been told</th><th>Holds it</th><th>By</th></tr></thead><tbody>${told}</tbody></table>`}
    <p>Heeds a tap: ${meter(L.heed)} · ${world} · ${view.once} ${seed}, turn ${s.turn} · plays ${kept.plays}, endings ${kept.seen.length} of ${scene.endings.length}</p>`;
}

function onTap(t) {
  if (document.body.dataset.state !== 'playing') return;
  const heed = s.learners[WHO].heed / 255;
  if (!tap(scene, s, t)) return;
  pointed = pointed.filter(p => p !== t).concat(t); tuned = heed < .4;
  const [x, y] = view.where(t, s);
  fx(`<circle class="ring" cx="${x}" cy="${y}"/>`, 700); look(t); blip(heed);
  $('thought').textContent = tuned ? '…' : things[t].icon; $('bubblesize').style.transform = `scale(${.65 + .5 * heed})`;
  move('bubble', view.hero[0] - 34, view.hero[1] - 92); $('bubble').style.opacity = 1;
  $('tapnote').textContent = tuned ? `${view.name} is tired of being pointed at things.` : `${view.name} notices ${things[t].name}.`;
  drawHeed(); drawForecast(); drawMind();
}

// What became of the player's tap. This is the line the playtest is about.
function tellTap(p, was, before) {
  const did = ACTIONS[p.action].tap, { he } = view, He = he[0].toUpperCase() + he.slice(1);
  if (before.includes(did)) return `You pointed at ${things[did].name}, and ${he} tried it.`;
  if (before.length) {
    if (tuned) return `You have pointed a lot. This time ${he} did as ${he} liked.`;
    const t = things[before.at(-1)].name;
    return was.eff > 0 && was.conf >= 90 ? `${He} noticed ${t}, but ${he} trusts this more.` : `${He} noticed ${t}, but ${he} was curious about this.`;
  }
  return p.assisted ? `${He} remembered you pointing at ${things[did].name}.` : '';
}

function rest() {
  move('hero', ...view.hero); view.rest(s, kit);
  if (!pointed.length) look(null);
}

function beat() {
  const before = pointed, was = Object.fromEntries(Object.keys(ACTIONS).map(a => [a, belief(scene, s, WHO, a)]));
  const p = step(scene, s);
  pointed = []; last = p.action; $('bubble').style.opacity = 0;
  $('caption').textContent = view.tell(p, s); $('tapnote').textContent = tellTap(p, was[p.action], before); tuned = false;
  look(ACTIONS[p.action].tap); view.perform(p, s, kit);
  clearTimeout(undo); undo = setTimeout(rest, Math.min(1700, BEAT * .5));
  draw();
  timer = setTimeout(s.ending ? finish : beat, BEAT);
}

function start(n) {
  clearTimeout(timer); clearTimeout(undo);
  seed = n; s = createScene(scene, seed); played = true; pointed = []; tuned = false; last = null;
  document.body.dataset.state = 'playing'; $('veil').hidden = true; $('pause').disabled = false; $('pause').textContent = 'Pause';
  $('caption').textContent = view.opening; $('tapnote').textContent = '';
  $('bubble').style.opacity = 0; $('fx').innerHTML = ''; rest(); draw();
  if (sound) { song.currentTime = 0; song.play().catch(() => {}); }
  timer = setTimeout(beat, BEAT);
}

function finish() {
  const o = outcome(scene, s), e = view.endings[o.ending];
  kept.plays++; if (!kept.seen.includes(o.ending)) kept.seen.push(o.ending); keep();
  document.body.dataset.state = 'over'; $('pause').disabled = true; song.pause();
  $('caption').textContent = $('tapnote').textContent = '';
  $('vh').textContent = e.title; $('vp').textContent = e.text;
  $('vq').textContent = `${view.learned[o.understood ? 0 : 1]} Endings found: ${kept.seen.length} of ${scene.endings.length}.`;
  $('go').textContent = view.again[0]; $('same').hidden = false; $('veil').hidden = false; $('go').focus({ preventScroll: true });
  drawForecast(); drawMind();
}

function pause(on) {
  if (document.body.dataset.state !== (on ? 'playing' : 'paused')) return;
  document.body.dataset.state = on ? 'paused' : 'playing'; $('pause').textContent = on ? 'Go on' : 'Pause';
  clearTimeout(timer);
  if (on) song.pause(); else { if (sound) song.play().catch(() => {}); timer = setTimeout(s.ending ? finish : beat, BEAT / 2); }
}

document.title = view.title + ': rough stage'; $('title').textContent = view.title;
$('stage').setAttribute('aria-label', view.place); $('stage').innerHTML = view.svg;
[$('vh').textContent, $('vp').textContent] = view.intro; $('same').textContent = view.again[1];
$('bulbs').innerHTML = Array.from({ length: scene.turns }, (_, i) => `<circle cx="${22 + i * 26}" cy="14" r="7" fill="#ffb02e"/>`).join('');
$('others').innerHTML = 'Also on this stage: ' + Object.entries(SCENES).filter(([id]) => id !== pick).map(([id, t]) => `<a href="?scene=${id}">${t}</a>`).join(', ');
for (const g of document.querySelectorAll('[data-tap]')) {
  g.addEventListener('pointerdown', e => { e.preventDefault(); onTap(g.dataset.tap); });
  g.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) { e.preventDefault(); onTap(g.dataset.tap); } });
}
const given = ask.has('seed') ? Number(ask.get('seed')) >>> 0 : null;
const any = () => 1 + Math.floor(Math.random() * 999999);
$('go').onclick = () => start(!played && given !== null ? given : any());
$('same').onclick = () => start(seed);
$('pause').onclick = () => pause(document.body.dataset.state === 'playing');
$('sound').onclick = () => {
  sound = !sound; $('sound').textContent = sound ? 'Sound on' : 'Sound off'; $('sound').setAttribute('aria-pressed', sound);
  if (!sound) song.pause(); else if (document.body.dataset.state === 'playing') song.play().catch(() => {});
};
const mind = on => { $('mind').hidden = !on; $('think').setAttribute('aria-expanded', on); $('think').textContent = `${on ? 'Hide' : 'Show'} ${view.name}'s mind`; drawMind(); };
$('think').onclick = () => mind($('mind').hidden);
document.addEventListener('visibilitychange', () => { if (document.hidden) pause(true); });
mind(ask.get('mind') === '1'); rest(); draw();
document.body.dataset.ready = '1';

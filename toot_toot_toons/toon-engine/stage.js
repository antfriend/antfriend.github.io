// The rough stage: plain shapes, to find out whether a scene plays well.
// The engine decides everything. This file shows it and passes taps on; stages/<scene>.js is how each scene looks.
//   ?scene=hollow-ford   which scene (last-call if left out)
//   ?seed=7       the first play          ?bar=1     the forecast bar from the first play
//   ?beat=2500    ms for each turn        ?mind=1    the character's beliefs open from the start
import { createScene, tap, step, belief, forecast, outcome, actor } from './engine.mjs';
import { ui, hush, links, hovers, said } from '../ui.js';
import { TIMES } from '../ui-times.js';

const SCENES = { 'last-call-lesson': 'Last Call at the Blink', 'hollow-ford-lesson': 'The Census of Hollow Ford',
  'mapmaker-lesson': 'The Mapmaker of the Unfinished Sea', 'storm-lesson': 'The Eye of the Storm',
  'eye-of-the-storm': 'The Eye of the Storm, first version', 'last-call': 'Last Call at the Blink, first version',
  'hollow-ford': 'The Census of Hollow Ford, first version', mapmaker: 'The Mapmaker of the Unfinished Sea, first version' };
const $ = id => document.getElementById(id), ask = new URLSearchParams(location.search);
const pick = Object.hasOwn(SCENES, ask.get('scene') ?? '') ? ask.get('scene') : 'last-call';
const view = (await import(`./stages/${pick}.js`)).default, { scene, things } = view;
// Most scenes have one character. A view with a `crew` has several, who take turns: { id: { at, name, he } }.
const IDS = Object.keys(scene.learners), CREW = !!view.crew, one = id => (CREW ? view.crew[id] : { at: view.hero, name: view.name, he: view.he });
const part = (p, id) => (CREW ? `${p}-${id}` : p), actionsOf = id => scene.learners[id].actions;
const up = () => actor(scene, s), who = t => (scene.learners[t] ? t : up());   // whose turn it is, and who sees a tap
const BEAT = Math.max(200, Number(ask.get('beat')) || 3800), KEEP = 'toon-stage:' + scene.id;

// What has been seen, kept between visits. Private windows may refuse, so it is never needed.
let kept = { plays: 0, seen: [] };
try { kept = { ...kept, ...JSON.parse(localStorage.getItem(KEEP)) }; } catch { /* start fresh */ }
const keep = () => { try { localStorage.setItem(KEEP, JSON.stringify(kept)); } catch { /* not kept */ } };

let s = createScene(scene, 1), played = false, seed = 0, timer = 0, undo = 0, last = null, sound = true;
let asking = false, waiting = null;  // a view that `waits` stops at each turn of the lesson until the player chooses; what a pause put off
let pointed = {}, tuned = {};       // for each character: what they have been pointed at since they last acted, and if they were tired of it

// What a view may use to move its shapes about.
const move = (id, x, y, more = '') => { $(id).style.transform = `translate(${x}px,${y}px) ${more}`; };
const fx = (svg, ms) => {
  const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  g.innerHTML = svg; $('fx').append(g); setTimeout(() => g.remove(), Math.min(ms, BEAT));
};
const go = ([x, y], id = IDS[0], far = .45) => { const [a, b] = one(id).at; move(part('hero', id), a + (x - a) * far, b + (y - b) * far * .55); };
const kit = { $, move, go, fx, look };

const song = new Audio(); song.preload = 'none'; song.loop = true; song.volume = .45; song.src = view.song;
// Each thing has a sound of its own, said by the Verbalizer: slower and softer when they are tired of being pointed at.
const blip = (t, heed) => ui(scene.learners[t] ? 'person' : t in TIMES ? t : 'tap', { rate: .7 + .3 * heed, level: .5 + .5 * heed });

// How a turn went. The same again and again climbs when it is good, and sinks and softens when it is not.
let told = '', streak = 0;
function result(name) {
  streak = name === told ? Math.min(7, streak + 1) : 0; told = name;
  const good = name !== 'wrong' && name !== 'forgot';
  ui(name, good ? { rate: 1 + .035 * streak } : { rate: 1 - .025 * streak, level: 1 - .09 * streak });
}

function look(t, id = IDS[0]) {     // the eye turns to a thing
  if (!t || t === id) return move(part('iris', id), t ? 0 : 14, 0);
  const [x, y] = view.where(t, s), [a, b] = one(id).at, dx = x - a, dy = y - b, far = Math.hypot(dx, dy) || 1;
  move(part('iris', id), dx / far * 20, dy / far * 20);
}

function draw() {
  view.draw(s, kit);
  document.body.toggleAttribute('data-alone', !!scene.alone?.(s));   // nobody can hear the player now
  [...$('bulbs').children].forEach((b, i) => b.setAttribute('fill', i < scene.turns - s.turn ? view.bulb?.(i) ?? '#ffb02e' : '#241a2c'));
  drawHeed(); drawForecast(); drawMind();
}
const drawHeed = () => IDS.forEach(id => move(part('lid', id), 0, 44 * (1 - s.learners[id].heed / 255)));   // pestered, the eyelid droops

function drawForecast() {
  const show = !view.waits && played && (kept.plays > 0 || ask.get('bar') === '1');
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
  $('mind').innerHTML = IDS.map(mindOf).join('') + `<p>${worldOf()} · ${view.once} ${seed}, turn ${s.turn} · plays ${kept.plays}, endings ${kept.seen.length} of ${scene.endings.length}</p>`;
}
const worldOf = () => Object.entries(s.world).filter(([, v]) => typeof v === 'number').map(([k, v]) => `${k} ${v}`).join(', ');
function mindOf(id) {
  const L = s.learners[id], ACTIONS = actionsOf(id), { name } = one(id), meter = v => `<span class="meter"><i style="width:${v / 2.55}%"></i></span>`;
  const rows = Object.keys(ACTIONS).map(a => {
    const b = belief(scene, s, id, a), tried = b.key in L.beliefs;
    const thinks = !tried ? 'not tried' : b.eff > 5 ? 'helps a lot' : b.eff > 0 ? 'helps' : b.eff > -3 ? 'does little' : 'a setback';
    return `<tr class="${last === `${id} ${a}` ? 'now' : ''}"><td>${view.expects[a]}${view.when[b.context] ?? ''}</td><td>${thinks}${L.real?.includes(b.key) ? ', and it is real' : ''}</td><td>${meter(b.conf)}</td><td>${meter(L.attention[a].sal)}</td></tr>`;
  }).join('');
  const told = Object.entries(L.claims).map(([k, c]) => `<tr><td>${scene.claims[k].text}</td><td>${meter(c.conf)}</td><td>${c.by.join(', ')}</td></tr>`).join('');
  return `<table><thead><tr><th>${name} thinks</th><th></th><th>Sure of it</th><th>In mind</th></tr></thead><tbody>${rows}</tbody></table>
    ${told && `<table class="told"><thead><tr><th>${name} has been told</th><th>Holds it</th><th>By</th></tr></thead><tbody>${told}</tbody></table>`}
    <p>Heeds a tap: ${meter(L.heed)}</p>`;
}

function onTap(t) {
  if (document.body.dataset.state !== 'playing') return;
  if (view.waits && !asking && !scene.alone?.(s)) { ui('dud'); return; }
  if (scene.alone?.(s)) { ui('deaf'); $('tapnote').textContent = view.deaf; return; }
  const id = who(t), { at, name } = one(id), heed = s.learners[id].heed / 255, tired = heed < .4;
  if (!tap(scene, s, t)) return;
  pointed[id] = (pointed[id] ?? []).filter(p => p !== t).concat(t); tuned[id] = tired;
  const [x, y] = view.where(t, s);
  fx(`<circle class="ring" cx="${x}" cy="${y}"/>`, 700); look(t, id); blip(t, heed);
  $('thought').textContent = tired ? '…' : things[t].icon; $('bubblesize').style.transform = `scale(${.65 + .5 * heed})`;
  move('bubble', at[0] - 34, at[1] - 92); $('bubble').style.opacity = 1;
  $('tapnote').textContent = tired ? `${name} is tired of being pointed at things.` : t === id ? `${name} notices you, and takes a breath.` : `${name} notices ${things[t].name}.`;
  drawHeed(); drawForecast(); drawMind();
  if (view.waits) { choice(false); $('tapnote').textContent = ''; later(beat, BEAT * .2); }
}

// What became of the player's tap. This is the line the playtest is about.
function tellTap(p, was, before, tired) {
  const did = actionsOf(p.learner)[p.action].tap, { he } = one(p.learner), He = he[0].toUpperCase() + he.slice(1);
  if (before.includes(did) && did === p.learner) return `You pointed at ${he}, and ${he} spoke up.`;
  if (before.includes(did)) return `You pointed at ${things[did].name}, and ${he} tried it.`;
  if (before.length) {
    if (tired) return `You have pointed a lot. This time ${he} took no notice.`;
    const t = before.at(-1) === p.learner ? 'you' : things[before.at(-1)].name;
    return was.eff > 0 && was.conf >= 90 ? `${He} noticed ${t}, but trusts this more.` : `${He} noticed ${t}, but was curious about this.`;
  }
  return p.assisted ? `${He} remembered you pointing at ${did === p.learner ? he : things[did].name}.` : '';
}

function rest() {
  for (const id of IDS) { move(part('hero', id), ...one(id).at); if (!pointed[id]?.length) look(null, id); }
  view.rest(s, kit);
}

const later = (f, ms) => { waiting = f; timer = setTimeout(() => { waiting = null; f(); }, ms); };

// A turn in a view that waits: first the question, then the answer. In the lesson the player answers it.
function turn() {
  if (s.ending) return finish();
  rest(); draw();
  $('caption').textContent = view.ask(s); $('tapnote').textContent = '';
  if (scene.alone(s)) { later(beat, BEAT * .4); return; }
  choice(true);
}
function choice(on) {                 // open or close the choice
  asking = on; document.body.toggleAttribute('data-asking', on);
  const hint = on && view.hint(s);
  for (const g of document.querySelectorAll('[data-tap]')) g.classList.toggle('hint', g.dataset.tap === hint);
  $('skip').hidden = !on; if (on) { $('skip').textContent = view.skip(s); if (hint) $('tapnote').textContent = view.hinted(s); }
}
function letGo() {                  // the player's part is over, and it takes a press of a button to say so
  document.body.dataset.state = 'letgo'; $('pause').disabled = true;
  [$('vh').textContent, $('vp').textContent, $('vq').textContent, $('go').textContent] = view.letGo(s); $('same').hidden = true;
  $('veil').hidden = false; $('go').focus({ preventScroll: true });
}
function goOn() { document.body.dataset.state = 'playing'; $('pause').disabled = false; $('veil').hidden = true; turn(); }

function beat() {
  const id = up(), before = pointed[id] ?? [], tired = tuned[id], was = Object.fromEntries(Object.keys(actionsOf(id)).map(a => [a, belief(scene, s, id, a)]));
  const badges = scene.badges?.(s), alone = scene.alone?.(s), p = step(scene, s);
  pointed[id] = []; tuned[id] = false; last = `${id} ${p.action}`; $('bubble').style.opacity = 0;
  $('caption').textContent = view.tell(p, s); $('tapnote').textContent = tellTap(p, was[p.action], before, tired);
  look(actionsOf(id)[p.action].tap, id); view.perform(p, s, kit);
  clearTimeout(undo);
  if (view.waits) {
    const right = view.right(p);
    result(alone ? (right ? 'remembered' : 'forgot') : scene.badges(s) > badges ? 'learned' : right ? 'right' : 'wrong');
    $('tapnote').textContent = view.news(p, s, before); draw(); later(p.breaks ? letGo : turn, BEAT * .75); return;
  }
  undo = setTimeout(rest, Math.min(1700, BEAT * .5));
  draw();
  timer = setTimeout(s.ending ? finish : beat, p.breaks ? BEAT * 1.8 : BEAT);
}

function start(n) {
  clearTimeout(timer); clearTimeout(undo);
  seed = n; s = createScene(scene, seed); played = true; pointed = {}; tuned = {}; last = null; told = '';
  document.body.dataset.state = 'playing'; $('veil').hidden = true; $('pause').disabled = false; $('pause').textContent = 'Pause';
  $('caption').textContent = view.opening; $('tapnote').textContent = '';
  $('bubble').style.opacity = 0; $('fx').innerHTML = ''; rest(); draw();
  if (sound) { song.currentTime = 0; song.play().catch(() => {}); }
  waiting = null; choice(false);
  if (view.waits) turn(); else timer = setTimeout(beat, BEAT);
}

function finish() {
  const o = outcome(scene, s), e = view.endings[o.ending];
  kept.plays++; if (!kept.seen.includes(o.ending)) kept.seen.push(o.ending); keep();
  document.body.dataset.state = 'over'; $('pause').disabled = true; song.pause();
  ui(o.ending in TIMES ? o.ending : o.ending === scene.best ? 'win' : 'end');
  $('caption').textContent = $('tapnote').textContent = '';
  $('vh').textContent = e.title; $('vp').textContent = e.text;
  $('vq').textContent = view.lesson?.(s) ?? `${view.learned[o.understood ? 0 : 1]} Endings found: ${kept.seen.length} of ${scene.endings.length}.`;
  $('go').textContent = view.again[0]; $('same').hidden = false; $('veil').hidden = false; $('go').focus({ preventScroll: true });
  drawForecast(); drawMind();
}

function pause(on) {
  if (document.body.dataset.state !== (on ? 'playing' : 'paused')) return;
  document.body.dataset.state = on ? 'paused' : 'playing'; $('pause').textContent = on ? 'Go on' : 'Pause';
  clearTimeout(timer);
  if (on) return song.pause();
  if (sound) song.play().catch(() => {});
  if (view.waits) { if (waiting) later(waiting, BEAT / 4); }
  else { timer = setTimeout(s.ending ? finish : beat, BEAT / 2); }
}

document.title = view.title + ': rough stage'; $('title').textContent = view.title;
$('goal').textContent = view.goal ?? ''; $('goal').hidden = !view.goal;
$('stage').setAttribute('aria-label', view.place); $('stage').innerHTML = view.svg;
[$('vh').textContent, $('vp').textContent, $('vq').textContent = ''] = view.intro; $('same').textContent = view.again[1];
$('bulbs').innerHTML = Array.from({ length: scene.turns }, (_, i) => `<circle cx="${22 + i * 26}" cy="14" r="7" fill="#ffb02e"/>`).join('');
$('others').innerHTML = 'Also on this stage: ' + Object.entries(SCENES).filter(([id]) => id !== pick).map(([id, t]) => `<a href="?scene=${id}">${t}</a>`).join(', ');
for (const g of document.querySelectorAll('[data-tap]')) {
  g.addEventListener('pointerdown', e => { e.preventDefault(); onTap(g.dataset.tap); });
  g.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) { e.preventDefault(); onTap(g.dataset.tap); } });
}
const given = ask.has('seed') ? Number(ask.get('seed')) >>> 0 : null;
const any = () => 1 + Math.floor(Math.random() * 999999);
document.body.toggleAttribute('data-calm', !!view.waits);
$('think').hidden = !!view.waits && ask.get('mind') !== '1';
$('skip').onclick = () => { if (asking && document.body.dataset.state === 'playing') { ui('decide'); choice(false); $('tapnote').textContent = ''; later(beat, BEAT * .1); } };
$('go').onclick = () => {
  const at = document.body.dataset.state; ui(at === 'letgo' ? 'letgo' : at === 'over' ? 'again' : 'start');
  if (at === 'letgo') goOn(); else start(!played && given !== null ? given : any());
};
$('same').onclick = () => { ui('same'); start(seed); };
$('pause').onclick = () => { const on = document.body.dataset.state === 'playing'; ui(on ? 'pause' : 'resume'); pause(on); };
$('sound').onclick = () => {
  sound = !sound; hush(false); ui(sound ? 'on' : 'off'); hush(!sound); $('sound').textContent = sound ? 'Sound on' : 'Sound off'; $('sound').setAttribute('aria-pressed', sound);
  if (!sound) song.pause(); else if (document.body.dataset.state === 'playing') song.play().catch(() => {});
};
const mind = on => { $('mind').hidden = !on; $('think').setAttribute('aria-expanded', on); $('think').textContent = `${on ? 'Hide' : 'Show'} ${view.minds ?? `${view.name}'s mind`}`; drawMind(); };
$('think').onclick = () => { ui($('mind').hidden ? 'open' : 'close'); mind($('mind').hidden); };
links(); hovers('button,a,[data-tap]', () => !view.waits || asking || document.body.dataset.state !== 'playing');
document.addEventListener('visibilitychange', () => { if (document.hidden) pause(true); });
mind(ask.get('mind') === '1'); rest(); draw();
window.stage = { said };                // for the checks
document.body.dataset.ready = '1';

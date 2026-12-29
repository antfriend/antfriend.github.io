// The rough stage for Last Call at the Blink: plain shapes, to find out whether the scene plays well.
// The engine decides everything. This file only shows it, and passes taps on.
//   ?seed=7       a particular night      ?bar=1     the forecast bar from the first play
//   ?beat=2500    ms for each turn        ?mind=1    Lash's beliefs open from the start
import { createScene, tap, step, belief, forecast, outcome } from './engine.mjs';
import scene from './scenes/last-call.mjs';

const $ = id => document.getElementById(id), ask = new URLSearchParams(location.search);
const BEAT = Math.max(200, Number(ask.get('beat')) || 3800), KEEP = 'toon-stage:last-call';
const LASH = [250, 280], BULBS = scene.turns;

const THINGS = {   // what a tap points at: where it is, its name, and how it looks in a thought
  velvet: { name: 'Velvet', icon: '👁' }, rose: { at: [330, 424], name: 'the rose', icon: '🌹' },
  lamp: { at: [215, 88], name: 'the lamp', icon: '💡' }, door: { at: [66, 262], name: 'the door', icon: '🚪' },
  umbrella: { at: [160, 366], name: 'the umbrella', icon: '☂' }, smoke: { name: 'the smoke', icon: '💨' },
};
const DID = { sing: 'sang', offer_rose: 'offered the rose', turn_lamp: 'turned to the lamp', open_door: 'went to the door',
  open_umbrella: 'tried the umbrella', greet_smoke: 'spoke to the smoke' };
const EXPECTS = { sing: 'Singing', offer_rose: 'The rose', turn_lamp: 'The lamp', open_door: 'The door',
  open_umbrella: 'The umbrella', greet_smoke: 'Greeting the smoke' };
const WHEN = { 'lamp-low': ', lamp low', 'lamp-bright': ', lamp bright', 'door-open': ', door open', 'door-shut': ', door shut' };
const ENDINGS = {
  umbrella_dance: { name: 'The dance', color: 'var(--dance)', title: 'They dance', text: 'Velvet takes his hand, and they dance under one umbrella.' },
  smoke_takes_her: { name: 'The smoke', color: 'var(--smoke)', title: 'The smoke takes her', text: 'The smoke closes round Velvet, and the chair is empty again.' },
  befriend_smoke: { name: 'A friend', color: 'var(--friend)', title: 'The smoke joins the band', text: 'It only wanted to be asked. Lash has a new friend, and the band has a fog machine.' },
};

// What has been seen, kept between visits. Private windows may refuse, so it is never needed.
let kept = { plays: 0, seen: [] };
try { kept = { ...kept, ...JSON.parse(localStorage.getItem(KEEP)) }; } catch { /* start fresh */ }
const keep = () => { try { localStorage.setItem(KEEP, JSON.stringify(kept)); } catch { /* not kept */ } };

let s = null, seed = 0, timer = 0, undo = 0, pointed = [], tuned = false, last = null, sound = true;

const move = (id, x, y, more = '') => { $(id).style.transform = `translate(${x}px,${y}px) ${more}`; };
const where = t => t === 'velvet' ? [velvetX(), 290] : t === 'smoke' ? smokeAt() : THINGS[t].at;
const velvetX = () => 500 - (s?.world.warmth ?? 0) * 1.5;
const smokeAt = () => { const g = (s?.world.grip ?? 0) / 100; return [570 + (velvetX() + 60 - 570) * g, 90 + 90 * g]; };

const song = new Audio(); song.preload = 'none'; song.loop = true; song.volume = .45;
song.src = '../../sounds/lounge.MP3';
let ears = null;
function blip(worth) {              // a tap is heard: high when he heeds it, low when he is tired of it
  if (!sound) return;
  try {
    ears ??= new AudioContext(); ears.resume();
    const o = ears.createOscillator(), g = ears.createGain(), t = ears.currentTime;
    o.frequency.value = 260 + 420 * worth; g.gain.setValueAtTime(.12, t); g.gain.exponentialRampToValueAtTime(.001, t + .18);
    o.connect(g).connect(ears.destination); o.start(t); o.stop(t + .2);
  } catch { /* no sound */ }
}

function look(t) {                  // Lash's eye turns to a thing
  if (!t) return move('iris', 14, 0);
  const [x, y] = where(t), dx = x - LASH[0], dy = y - LASH[1], far = Math.hypot(dx, dy) || 1;
  move('iris', dx / far * 20, dy / far * 20);
}

function drawWorld() {
  const w = s.world, friend = Math.min(1, w.kinship / 42), [sx, sy] = smokeAt();
  move('velvet', velvetX(), 290); move('smoke', sx, sy, `scale(${1 + w.grip / 500})`);
  move('wisps', velvetX(), 250, `scale(${.6 + w.grip / 130})`); $('wisps').style.opacity = w.grip / 130;
  $('puff').style.fill = $('wisps').style.fill = `color-mix(in srgb, var(--friend) ${Math.round(friend * 100)}%, var(--smoke))`;
  $('mouth').setAttribute('d', w.kinship >= 13 ? 'M-10 12q10 12 20 0' : 'M-10 16q10-8 20 0');
  $('panel').style.transformOrigin = '20px 0'; $('panel').style.transform = w.doorOpen ? 'scaleX(.18)' : '';
  $('rain').style.opacity = w.doorOpen ? 1 : 0;
  $('dim').style.opacity = w.lampLow ? .38 : 0; $('cone').style.opacity = w.lampLow ? .14 : .3;
  $('bulb').style.fill = w.lampLow ? '#ff9a3c' : '#fff6c8';
  [...$('bulbs').children].forEach((b, i) => b.setAttribute('fill', i < BULBS - s.turn ? '#ffb02e' : '#241a2c'));
  drawHeed();
}
const drawHeed = () => move('lid', 0, 44 * (1 - s.learners.lash.heed / 255));   // pestered, he droops

function drawForecast() {
  const show = kept.plays > 0 || ask.get('bar') === '1';
  $('forecast').hidden = !show;
  if (!show) return;
  const f = forecast(scene, s, 60), parts = [];
  let unknown = 0;
  for (const e of scene.endings) {
    if (kept.seen.includes(e)) parts.push([ENDINGS[e].name, f.odds[e], ENDINGS[e].color]); else unknown += f.odds[e];
  }
  if (kept.seen.length < scene.endings.length) parts.push(['?', unknown, 'var(--unknown)']);
  $('fill').style.width = f.progress + '%';
  if ($('fill').children.length !== parts.length) $('fill').innerHTML = parts.map(() => '<i></i>').join('');
  parts.forEach(([, odds, color], i) => Object.assign($('fill').children[i].style, { width: odds + '%', background: color }));
  $('key').innerHTML = parts.map(([n, odds, color]) => `<span><b style="background:${color}"></b>${n} ${odds}%</span>`).join('');
  $('track').setAttribute('aria-label', 'Forecast: ' + parts.map(([n, o]) => `${n === '?' ? 'unknown' : n} ${o}%`).join(', '));
}

function drawMind() {
  if ($('mind').hidden || !s) return;
  const L = s.learners.lash, meter = v => `<span class="meter"><i style="width:${v / 2.55}%"></i></span>`;
  const rows = Object.keys(scene.learners.lash.actions).map(a => {
    const b = belief(scene, s, 'lash', a), tried = b.key in L.beliefs;
    const thinks = !tried ? 'not tried' : b.eff > 5 ? 'helps a lot' : b.eff > 0 ? 'helps' : b.eff > -3 ? 'does little' : 'sets him back';
    return `<tr class="${last === a ? 'now' : ''}"><td>${EXPECTS[a]}${WHEN[b.context] ?? ''}</td><td>${thinks}</td><td>${meter(b.conf)}</td><td>${meter(L.attention[a].sal)}</td></tr>`;
  }).join('');
  const w = s.world;
  $('mind').innerHTML = `<table><thead><tr><th>Lash thinks</th><th></th><th>Sure of it</th><th>On his mind</th></tr></thead><tbody>${rows}</tbody></table>
    <p>Heeds a tap: ${meter(L.heed)} · warmth ${w.warmth}, smoke ${w.grip}, kinship ${w.kinship} · night ${seed}, turn ${s.turn} · plays ${kept.plays}, endings ${kept.seen.length} of ${scene.endings.length}</p>`;
}

function ring([x, y]) {
  const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
  c.setAttribute('cx', x); c.setAttribute('cy', y); c.setAttribute('class', 'ring');
  $('fx').append(c); setTimeout(() => c.remove(), 700);
}

function think(icon, size) {
  $('thought').textContent = icon; $('bubblesize').style.transform = `scale(${size})`;
  move('bubble', LASH[0] - 34, LASH[1] - 92); $('bubble').style.opacity = 1;
}

function onTap(t) {
  if (document.body.dataset.state !== 'playing') return;
  const heed = s.learners.lash.heed / 255;
  if (!tap(scene, s, t)) return;
  pointed = pointed.filter(p => p !== t).concat(t); tuned = heed < .4;
  ring(where(t)); look(t); blip(heed); think(tuned ? '…' : THINGS[t].icon, .65 + .5 * heed);
  $('tapnote').textContent = tuned ? 'Lash is tired of being pointed at things.' : `Lash notices ${THINGS[t].name}.`;
  drawHeed(); drawForecast(); drawMind();
}

function tell(p) {
  const w = p.after, bright = p.context === 'lamp-bright', shut = p.context === 'door-shut';
  if (p.blocked) return `Lash ${DID[p.action]} again. The smoke saw it coming, and slid in between.`;
  return {
    sing: 'Lash sings. Velvet sways a little closer.',
    offer_rose: bright ? 'Lash offers the rose. Under the bright lamp it looks like plastic.' : 'Lash offers the rose. In the low light it glows, and so does Velvet.',
    turn_lamp: w.lampLow ? 'Lash turns the lamp down. The room goes soft.' : 'Lash turns the lamp up. The mood goes with the shadows.',
    open_door: w.doorOpen ? 'Lash opens the door. Rain blows in, and the smoke thins.' : 'Lash shuts the door. The smoke settles back in.',
    open_umbrella: shut ? 'Lash opens the umbrella indoors. Velvet looks for the rain.' : 'Rain at the door, and Lash has an umbrella. Velvet steps under it.',
    greet_smoke: w.kinship >= 26 ? 'Lash chats with the smoke. It is almost smiling.' : 'Lash says good evening to the smoke. Nobody ever does.',
  }[p.action];
}

// What became of the player's tap. This is the line the playtest is about.
function tellTap(p, was, before) {
  const did = scene.learners.lash.actions[p.action].tap;
  if (before.includes(did)) return `You pointed at ${THINGS[did].name}, and he tried it.`;
  if (before.length) {
    const t = THINGS[before.at(-1)].name;
    if (tuned) return `You have pointed a lot. This time he did as he liked.`;
    return was.eff > 0 && was.conf >= 90 ? `He noticed ${t}, but he trusts this more.` : `He noticed ${t}, but he was curious about this.`;
  }
  return p.assisted ? `He remembered you pointing at ${THINGS[did].name}.` : '';
}

function perform(p) {               // Lash goes to the thing, does it, and comes back
  const t = scene.learners.lash.actions[p.action].tap, [x, y] = where(t);
  look(t);
  if (p.action === 'sing') {
    $('fx').insertAdjacentHTML('beforeend', '<text class="note" x="290" y="250">♪</text><text class="note" x="300" y="290">♫</text>');
    setTimeout(() => document.querySelectorAll('.note').forEach(n => n.remove()), 1500);
  } else move('lash', LASH[0] + (x - LASH[0]) * .45, LASH[1] + (y - LASH[1]) * .25);
  if (p.action === 'offer_rose') move('rose', velvetX() - 330 - 70, -100);
  if (p.action === 'open_umbrella') {
    $('brolly').setAttribute('d', 'M160 312q-62 4-66 56h132q-4-52-66-56Z');
    move('umbrella', p.context === 'door-open' ? velvetX() - 160 : 40, p.context === 'door-open' ? -120 : -60);
  }
  clearTimeout(undo); undo = setTimeout(rest, Math.min(1700, BEAT * .5));
}
function rest() {
  move('lash', ...LASH); move('rose', 0, 0); move('umbrella', 0, 0);
  $('brolly').setAttribute('d', 'M160 312l-13 76h26Z');
  if (!pointed.length) look(null);
}

function beat() {
  const before = pointed, was = Object.fromEntries(Object.keys(scene.learners.lash.actions).map(a => [a, belief(scene, s, 'lash', a)]));
  const p = step(scene, s);
  pointed = []; last = p.action; $('bubble').style.opacity = 0;
  $('caption').textContent = tell(p); $('tapnote').textContent = tellTap(p, was[p.action], before); tuned = false;
  perform(p); drawWorld(); drawForecast(); drawMind();
  timer = setTimeout(s.ending ? finish : beat, BEAT);
}

function start(n) {
  clearTimeout(timer); clearTimeout(undo);
  seed = n; s = createScene(scene, seed); pointed = []; tuned = false; last = null;
  document.body.dataset.state = 'playing'; $('veil').hidden = true; $('pause').disabled = false; $('pause').textContent = 'Pause';
  $('caption').textContent = 'Last call at the Blink. Lash straightens his tie.'; $('tapnote').textContent = '';
  $('bubble').style.opacity = 0; rest(); drawWorld(); drawForecast(); drawMind();
  if (sound) { song.currentTime = 0; song.play().catch(() => {}); }
  timer = setTimeout(beat, BEAT);
}

function finish() {
  const o = outcome(scene, s), e = ENDINGS[o.ending], fresh = !kept.seen.includes(o.ending);
  kept.plays++; if (fresh) kept.seen.push(o.ending); keep();
  document.body.dataset.state = 'over'; $('pause').disabled = true; song.pause();
  $('caption').textContent = $('tapnote').textContent = '';
  $('vh').textContent = e.title; $('vp').textContent = e.text;
  $('vq').textContent = `${o.understood ? 'Lash knows what he learned tonight.' : 'Lash is not sure how it happened.'} Endings found: ${kept.seen.length} of ${scene.endings.length}.`;
  $('go').textContent = 'Another night'; $('same').hidden = false; $('veil').hidden = false; $('go').focus({ preventScroll: true });
  drawForecast(); drawMind();
}

function pause(on) {
  if (document.body.dataset.state !== (on ? 'playing' : 'paused')) return;
  document.body.dataset.state = on ? 'paused' : 'playing'; $('pause').textContent = on ? 'Go on' : 'Pause';
  clearTimeout(timer);
  if (on) song.pause(); else { if (sound) song.play().catch(() => {}); timer = setTimeout(s.ending ? finish : beat, BEAT / 2); }
}

$('bulbs').innerHTML = Array.from({ length: BULBS }, (_, i) => `<circle cx="${22 + i * 26}" cy="14" r="7" fill="#ffb02e"/>`).join('');
for (const g of document.querySelectorAll('[data-tap]')) {
  g.addEventListener('pointerdown', e => { e.preventDefault(); onTap(g.dataset.tap); });
  g.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) { e.preventDefault(); onTap(g.dataset.tap); } });
}
const given = ask.has('seed') ? Number(ask.get('seed')) >>> 0 : null;
const anyNight = () => 1 + Math.floor(Math.random() * 999999);
$('go').onclick = () => start(s === null && given !== null ? given : anyNight());
$('same').onclick = () => start(seed);
$('pause').onclick = () => pause(document.body.dataset.state === 'playing');
$('sound').onclick = () => {
  sound = !sound; $('sound').textContent = sound ? 'Sound on' : 'Sound off'; $('sound').setAttribute('aria-pressed', sound);
  if (!sound) song.pause(); else if (document.body.dataset.state === 'playing') song.play().catch(() => {});
};
const mind = on => { $('mind').hidden = !on; $('think').setAttribute('aria-expanded', on); $('think').textContent = on ? "Hide Lash's mind" : "Show Lash's mind"; drawMind(); };
$('think').onclick = () => mind($('mind').hidden);
document.addEventListener('visibilitychange', () => { if (document.hidden) pause(true); });

s = createScene(scene, 1); rest(); drawWorld(); s = null;
if (ask.get('mind') === '1') mind(true);

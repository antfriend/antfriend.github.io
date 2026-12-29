// How Last Call at the Blink looks and speaks when it is a lesson. The rules are in scenes/last-call-lesson.mjs.
import scene, { RIGHT } from '../scenes/last-call-lesson.mjs';
import first from './last-call.js';

const HERO = [240, 280], AT = { mic: [150, 330], rose: [330, 424], door: [66, 200], umbrella: [70, 424], lamp: [215, 88] };
const CUES = Object.keys(RIGHT), ICON = { look: '🌹', away: '🎤', smoke: '🚪' };
const HEARTS = 8, velvetX = w => (w.last ? 530 - w.warmth * 1.75 : 500);
const heart = 'M0 9C-16-2-10-13 0-6C10-13 16-2 0 9Z';
let now = { cue: 'look', last: false, cleared: false };   // the moment on show, and if it was met: the next one waits for its question
let knew = {}, left = null;          // what he knew, and what he knew when the player had to let go

export default {
  scene, hero: HERO, name: 'Lash', he: 'he', song: first.song, title: first.title, place: first.place,
  waits: true,
  intro: ['Lash is shy', '🌹 She looks at him: offer the rose.\n🎤 She looks away: sing.\n🚪 Smoke creeps in: open the door.', 'Teach him. When the last song starts, he must win the dance without you.'],
  opening: '',
  ask(s) {
    const cue = { look: 'She looks at him!', away: 'She looks away.', smoke: 'Here comes the smoke!' }[s.world.cue];
    return `${cue} ${s.world.last ? 'Will Lash remember?' : 'What should Lash do?'}`;
  },
  // Each kind of moment is shown to the player once, the first time it comes.
  hint: s => (s.turn < 3 ? { look: 'rose', away: 'mic', smoke: 'door' }[s.world.cue] : null),
  hinted: s => ({ look: 'Tap the rose.', away: 'Tap the microphone.', smoke: 'Tap the door.' })[s.world.cue],
  skip: () => 'Let Lash decide',
  letGo: s => {
    const n = scene.badges(s);
    return ['The last song', 'Velvet is back at her table. Lash is on his own now.', n === 3 ? 'You taught him everything.' : `He has learned ${n} of 3 things.`, 'Let go'];
  },
  right: p => p.action === RIGHT[p.cue],
  news(p, s, before) {
    const did = scene.learners.lash.actions[p.action].tap, fresh = scene.knows(s, p.cue) && !knew[p.cue];
    for (const c of CUES) knew[c] = scene.knows(s, c);
    if (s.world.last && !p.breaks) return p.action === RIGHT[p.cue] ? 'Lash remembered!' : '';
    if (before.length && !before.includes(did)) return 'Lash had another idea.';
    return fresh ? 'Lash has learned that!' : '';
  },
  deaf: 'He cannot hear you over the music. It is up to him now.',
  again: ['Teach him again', 'Same night again'], once: 'night',
  things: { rose: { name: 'the rose', icon: '🌹' }, mic: { name: 'the microphone', icon: '🎤' }, door: { name: 'the door', icon: '🚪' }, umbrella: { name: 'the umbrella', icon: '☂' }, lamp: { name: 'the lamp', icon: '💡' } },
  expects: { offer_rose: 'Offering the rose', sing: 'Singing', open_door: 'Opening the door', hide: 'Hiding under the umbrella', dim_lamp: 'Dimming the lamp' },
  when: { look: ', when she looks', away: ', when she looks away', smoke: ', in smoke' },
  endings: {
    dance: { name: 'The dance', color: 'var(--dance)', title: 'They dance!', text: 'Velvet holds out her hand, and Lash takes it. He did it without you.' },
    closing_time: { name: 'Closing time', color: 'var(--smoke)', title: 'Closing time', text: 'The lights come up, and nobody has danced. There is always tomorrow night.' },
  },

  where: t => AT[t],

  draw(s, { $, move }) {
    const w = { ...s.world, ...now }, x = velvetX(w), creeping = w.cue === 'smoke' && !w.cleared;
    // Everything the player needs to read is in her eye and in the smoke.
    move('velvet', x, 290); move('glance', w.cue === 'look' || w.cleared ? -17 : w.cue === 'away' ? 19 : 6, w.cue === 'smoke' && !w.cleared ? -14 : 0);
    $('spark').style.opacity = w.cue === 'look' ? 1 : 0; move('frock', 0, 0, w.cue === 'away' && !w.cleared ? 'skewX(-9deg)' : '');
    move('smoke', creeping ? (x + HERO[0]) / 2 + 30 : 690, creeping ? 205 : 60, `scale(${creeping ? 1.5 : .8})`); $('puff').classList.toggle('creep', creeping);
    $('haze').style.opacity = w.smoke / 160;
    $('dim').style.opacity = w.last ? .22 : 0; $('spot').style.opacity = w.last ? .22 : 0;
    $('school').style.opacity = w.last ? 0 : 1; $('school').textContent = `Learned ${scene.badges(s)} of 3`;
    $('hearts').style.opacity = w.last ? 1 : 0;
    [...$('hearts').children].forEach((h, i) => h.setAttribute('fill', w.warmth >= (i + 1) * 100 / HEARTS - .01 ? '#ff5d8f' : '#4a3a55'));
    for (const c of CUES) $('know-' + c).style.opacity = scene.knows(s, c) ? 1 : 0;
  },

  perform(p, s, { $, move, fx }) {
    const x = velvetX(p.before), right = p.action === RIGHT[p.cue];
    now.cleared = right;
    const glad = () => { fx([[-30, 0], [6, -22], [36, 4]].map(([a, b]) => `<g transform="translate(${x + a} ${218 + b})"><path d="${heart}" fill="#ff5d8f" stroke="#17131c" stroke-width="1.5" transform="scale(1.7)"/></g>`).join(''), 2400); $('lashes').classList.add('happy'); setTimeout(() => $('lashes').classList.remove('happy'), 1500); };
    setTimeout(() => {                 // after draw()
      if (p.action === 'offer_rose') move('rose', (right ? x - 62 : x - 120) - 330, right ? -90 : -40, right ? '' : 'rotate(0deg)');
      if (p.action === 'open_door') { $('panel').style.transform = 'scaleX(.18)'; $('rain').style.opacity = 1; }
      if (p.action === 'hide') { $('brolly').setAttribute('d', 'M70 370q-62 4-66 56h132q-4-52-66-56Z'); move('umbrella', 170, -150); }
      if (p.action === 'dim_lamp') $('dark').style.opacity = .6;
      if (p.action === 'sing') move('hero', HERO[0] - 30, HERO[1] + 4);
    }, 30);
    if (p.action === 'sing') fx([0, 1, 2].map(i => `<text class="note" x="${230 + i * 46}" y="${250 - i * 22}">${'♪♫♪'[i]}</text>`).join(''), 1500);
    if (right && p.cue !== 'smoke') glad();
    if (p.cue === 'smoke' && right) fx('<text x="150" y="170" font-size="40">💨</text>', 1700);
    if (p.cue === 'smoke' && !right) fx(`<g class="say"><rect x="${x - 44}" y="190" width="88" height="38" rx="12"/><text x="${x}" y="216" text-anchor="middle">Cough!</text></g>`, 2400);
    if (p.breaks) left = Object.fromEntries(CUES.map(c => [c, scene.knows(s, c)]));
    if (s.ending === 'dance') { move('velvet', 330, 290); fx(`<g transform="translate(286 200)"><path d="${heart}" fill="#ff5d8f" stroke="#17131c" stroke-width="1" transform="scale(4.4)"/></g>`, 9000); }
  },
  rest(s, { $, move }) {
    if (!s.turn) knew = {};
    now = { cue: s.world.cue, last: s.world.last, cleared: false };
    move('rose', 0, 0); move('umbrella', 0, 0); $('brolly').setAttribute('d', 'M70 370l-13 76h26Z');
    $('panel').style.transformOrigin = '20px 0'; $('panel').style.transform = ''; $('rain').style.opacity = 0; $('dark').style.opacity = 0;
  },

  lesson() {
    const gaps = [['look', 'offer the rose when she looks at him'], ['away', 'sing when she looks away'], ['smoke', 'open the door when the smoke comes']].filter(([c]) => !left[c]).map(([, what]) => what);
    if (!gaps.length) return 'When you let go, he knew what to do.';
    return `He had not learned to ${gaps.length > 1 ? `${gaps.slice(0, -1).join(', ')} or ${gaps.at(-1)}` : gaps[0]}.`;
  },

  tell(p, s) {
    if (s.ending === 'dance') return 'She holds out her hand!';
    return {
      offer_rose: { look: 'She loves the rose!', away: 'She did not even see it.', smoke: 'She cannot see it for smoke.' },
      sing: { look: 'She smiles, a little.', away: 'She turns to listen!', smoke: 'Too smoky to sing!' },
      open_door: { look: 'Brr! What a draught.', away: 'Brr! What a draught.', smoke: 'Out goes the smoke!' },
      hide: { look: 'He hides. She looks puzzled.', away: 'He hides. It feels safe.', smoke: 'He hides. The smoke moves in.' },
      dim_lamp: { look: 'Now she cannot see him.', away: 'Dark. It feels safe.', smoke: 'The smoke likes the dark.' },
    }[p.action][p.cue];
  },

  svg: `
  <rect width="640" height="480" fill="#3a2350"/><rect y="372" width="640" height="108" fill="#5a3328"/>
  <g data-tap="door" role="button" tabindex="0" aria-label="Door">
    <rect x="20" y="120" width="92" height="254" fill="#27466e"/>
    <g id="rain" class="fade" stroke="#a9d2ff" stroke-width="3" opacity="0"><path d="M36 140l-8 26M62 136l-8 26M88 142l-8 26M46 192l-8 26M76 196l-8 26M102 188l-8 26M36 250l-8 26M66 256l-8 26M94 248l-8 26M50 302l-8 26M82 304l-8 26"/></g>
    <g id="panel" class="move"><rect x="20" y="120" width="92" height="254" fill="#8a4a2c" stroke="#17131c" stroke-width="4"/><circle cx="98" cy="256" r="6" fill="#ffb02e"/></g>
    <circle class="hit" cx="66" cy="200" r="50"/>
  </g>
  <path d="M215 100L90 480H400Z" fill="#ffe9a0" opacity=".26" pointer-events="none"/>
  <path id="spot" class="slow" d="M320 30L180 480H640Z" fill="#ffd1e8" opacity="0" pointer-events="none"/>
  <g id="velvet" class="slow">
    <g id="frock" class="move"><path d="M0 26L-40 100H40Z" fill="#c2185b" stroke="#17131c" stroke-width="4"/></g>
    <g id="lashes"><path d="M-30-26l-16-14M-14-38l-8-18M8-40l2-20M26-30l14-16" stroke="#17131c" stroke-width="5" stroke-linecap="round"/>
    <circle r="42" fill="#fff" stroke="#17131c" stroke-width="4"/><g id="glance" class="move"><circle r="18" fill="#7a3fb0"/><circle r="8" fill="#17131c"/></g></g>
    <path id="spark" class="fade" d="M-62-30l-14-8M-66-8h-17M-62 14l-14 8" stroke="#ffb02e" stroke-width="6" stroke-linecap="round"/>
  </g>
  <g data-tap="mic" role="button" tabindex="0" aria-label="Microphone"><path d="M150 316V436M126 440H174" stroke="#17131c" stroke-width="6" stroke-linecap="round"/><rect x="137" y="284" width="26" height="40" rx="13" fill="#c9ced8" stroke="#17131c" stroke-width="4"/><path d="M139 298h22M139 308h22" stroke="#17131c" stroke-width="2"/><circle class="hit" cx="150" cy="330" r="50"/></g>
  <g id="hero" class="move">
    <rect x="-26" y="34" width="52" height="66" rx="8" fill="#17131c"/><path d="M0 48l-22-11v22zM0 48l22-11v22z" fill="#e2231a"/>
    <circle r="42" fill="#fff" stroke="#17131c" stroke-width="4"/>
    <g id="iris" class="move"><circle r="18" fill="#2f7fc1"/><circle r="8" fill="#17131c"/></g>
    <clipPath id="ball"><circle r="42"/></clipPath><g clip-path="url(#ball)"><rect id="lid" class="move" x="-44" y="-130" width="88" height="88" fill="#e8b48a" stroke="#17131c" stroke-width="4"/></g>
    ${CUES.map((c, i) => `<g id="know-${c}" class="fade" opacity="0" transform="translate(${-34 + i * 34} 82)"><circle r="17" fill="#fff3d6" stroke="#17131c" stroke-width="2"/><text y="7" text-anchor="middle" font-size="21">${ICON[c]}</text></g>`).join('')}
  </g>
  <g data-tap="lamp" role="button" tabindex="0" aria-label="Lamp"><path d="M215 0V62" stroke="#17131c" stroke-width="5"/><path d="M190 62H240L262 104H168Z" fill="#d1542f" stroke="#17131c" stroke-width="4"/><circle cx="215" cy="110" r="13" fill="#fff6c8"/><circle class="hit" cx="215" cy="88" r="50"/></g>
  <g data-tap="rose" role="button" tabindex="0" aria-label="Rose"><ellipse cx="330" cy="454" rx="54" ry="14" fill="#17131c"/>
    <g id="rose" class="move"><path d="M330 418v34M330 436l14-9" stroke="#4fc07a" stroke-width="5"/><circle cx="330" cy="408" r="16" fill="#e2231a" stroke="#17131c" stroke-width="4"/><path d="M323 408q7-9 14 0q-7 8-9 0" fill="none" stroke="#ffb0a8" stroke-width="3"/></g><circle class="hit" cx="330" cy="424" r="50"/></g>
  <rect id="haze" class="slow" y="28" width="640" height="452" fill="#9b6bd6" opacity="0" pointer-events="none"/>
  <g id="smoke" class="slow" pointer-events="none"><g id="puff"><g fill="#9b6bd6"><circle cx="-24" cy="6" r="28"/><circle cx="22" cy="8" r="30"/><circle cx="0" cy="-16" r="30"/></g>
    <circle cx="-12" cy="-6" r="7" fill="#fff"/><circle cx="14" cy="-6" r="7" fill="#fff"/><circle cx="-13" cy="-3" r="3" fill="#17131c"/><circle cx="13" cy="-3" r="3" fill="#17131c"/><path d="M-22-18l14 6M24-18l-14 6" stroke="#17131c" stroke-width="4" stroke-linecap="round"/><path d="M-10 16q10-8 20 0" fill="none" stroke="#17131c" stroke-width="4" stroke-linecap="round"/></g></g>
  <rect id="dim" class="slow" width="640" height="480" fill="#0a0618" opacity="0" pointer-events="none"/><rect id="dark" class="slow" width="640" height="480" fill="#0a0618" opacity="0" pointer-events="none"/>
  <g data-tap="umbrella" role="button" tabindex="0" aria-label="Umbrella"><g id="umbrella" class="move"><path d="M70 388v62q0 12 12 10" fill="none" stroke="#fff3d6" stroke-width="5"/><path id="brolly" d="M70 370l-13 76h26Z" fill="#2a9d8f" stroke="#17131c" stroke-width="4"/></g><circle class="hit" cx="70" cy="424" r="50"/></g>
  <rect width="640" height="30" fill="#17131c"/><g id="bulbs" opacity="0"></g><text id="school" x="320" y="22" text-anchor="middle" font-size="20" font-weight="700" fill="#ffb02e"></text>
  <g id="hearts" opacity="0">${Array.from({ length: HEARTS }, (_, i) => `<path transform="translate(${194 + i * 36} 16) scale(1.15)" d="${heart}" fill="#4a3a55"/>`).join('')}</g>
  <g id="bubble" class="fade" opacity="0" pointer-events="none"><g id="bubblesize"><circle r="33" fill="#fff3d6" stroke="#17131c" stroke-width="4"/><circle cx="18" cy="40" r="7" fill="#fff3d6"/><circle cx="26" cy="55" r="4" fill="#fff3d6"/><text id="thought" y="12" text-anchor="middle" font-size="34" fill="#17131c">?</text></g></g>
  <g id="fx" pointer-events="none"></g>
`,
};

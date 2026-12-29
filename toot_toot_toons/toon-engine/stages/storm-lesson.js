// How The Eye of the Storm looks and speaks when it is a lesson. The rules are in scenes/storm-lesson.mjs.
import scene, { RIGHT } from '../scenes/storm-lesson.mjs';
import first, { sailor, bandana, cap, wheel, NAME } from './eye-of-the-storm.js';

const AT = { sails: [320, 112], lighthouse: [556, 116], lantern: [225, 250], deep: [320, 424], port: [130, 282], iris: [320, 270], starboard: [510, 282] };
const ICON = { steer_light: '💡', reef_sails: '⛵', sit_close: '🏮', follow_deep: '👁' }, IDS = Object.keys(scene.learners);
// What each has learned, worn on the coat: the light for low waves, the sail for high ones.
const badges = id => [['low', -18, '💡'], ['high', 18, '⛵']].map(([w, x, icon]) => `<g id="know-${id}-${w}" class="fade" opacity="0" transform="translate(${x} 60)"><circle r="17" fill="#fff3d6" stroke="#17131c" stroke-width="2"/><text y="7" text-anchor="middle" font-size="21">${icon}</text></g>`).join('');
const list = a => (a.length > 1 ? `${a.slice(0, -1).join(', ')} and ${a.at(-1)}` : a[0]);
const the = id => (id === 'iris' ? 'the captain' : NAME[id]), upper = t => t[0].toUpperCase() + t.slice(1), turnOf = s => IDS[s.turn % 3];
let knew = {}, left = null;                     // who knew what when the player had to let go

export default {
  scene, minds: first.minds, song: first.song, title: first.title, place: first.place, crew: Object.fromEntries(IDS.map(id => [id, { ...first.crew[id], at: AT[id] }])),
  waits: true,
  intro: ['Teach them to sail', '💡 Calm sea: steer for the lighthouse.\n⛵ Big wave: take in the sail.', 'Teach all three. When the storm comes, they must do it without you.'],
  opening: '',
  ask: s => {
    const n = the(turnOf(s)), big = s.world.wave === 'high';
    return s.world.storm ? `${big ? 'Big wave!' : 'A calm patch.'} Will ${n} remember?` : `${big ? 'Big wave coming!' : 'Calm sea.'} What should ${n} do?`;
  },
  // The first calm sea and the first big wave are shown to the player. After that it is up to them.
  hint: s => (s.turn === 0 ? 'lighthouse' : s.turn === 1 ? 'sails' : null),
  hinted: s => (s.turn === 0 ? 'Tap the lighthouse.' : 'Tap the sail.'),
  skip: s => `Let ${the(turnOf(s))} decide`,
  letGo: s => {
    const n = scene.badges(s);
    return ['The storm is here', 'They cannot hear you any more.', n === 6 ? 'You taught them everything.' : `They have learned ${n} of 6 things.`, 'Let go'];
  },
  right: p => p.action === RIGHT[p.high ? 'high' : 'low'],
  // The one line under the answer: what somebody has just learned, or that they had an idea of their own.
  news(p, s, before) {
    const n = upper(the(p.learner)), did = scene.learners[p.learner].actions[p.action].tap, wave = p.high ? 'high' : 'low';
    const has = scene.knows(s, p.learner, wave), fresh = has && !knew[p.learner + wave];
    for (const id of IDS) for (const w of ['low', 'high']) knew[id + w] = scene.knows(s, id, w);
    if (s.world.storm && !p.breaks) return p.action === RIGHT[wave] ? `${n} remembered!` : '';
    if (before.length && !before.includes(did)) return `${n} had another idea.`;
    return fresh ? `${n} has learned that!` : '';
  },
  deaf: 'They cannot hear you over the storm. It is up to them now.',
  again: ['Teach them again', 'Same waves again'], once: 'voyage',
  things: { lighthouse: { name: 'the lighthouse', icon: '💡' }, sails: { name: 'the sails', icon: '⛵' }, lantern: { name: 'the lantern', icon: '🏮' }, deep: { name: 'the eye in the deep', icon: '👁' } },
  expects: { steer_light: 'Steering for the lighthouse', reef_sails: 'Taking in sail', sit_close: 'Sitting by the lantern', follow_deep: 'Following the deep' },
  when: { low: ', low waves', high: ', big wave' },
  endings: {
    home: { name: 'Home', color: 'var(--dance)', title: 'They got home', text: 'Soaked, and very pleased with themselves. They did it without you.' },
    adrift: { name: 'Adrift', color: 'var(--smoke)', title: 'They did not get home', text: 'The crew are safe, but the harbor is still a long way off.' },
  },

  where: t => AT[t],

  draw(s, { $, move }) {
    const w = s.world, near = w.home / 100, high = w.wave === 'high';
    move('light', 556, 176, `scale(${.5 + near * .55})`); $('beam').style.opacity = .12 + near * .6;
    [...$('tears').children].forEach((t, i) => { t.style.opacity = w.damage > 15 + i * 17 ? 1 : 0; });
    // In the storm the row of lights gives way to the voyage: a ship on its way to a light.
    $('bulbs').style.opacity = 0; $('voyage').style.opacity = w.storm ? 1 : 0; $('school').style.opacity = w.storm ? 0 : 1;
    move('boat', 34 + near * 540, 15); $('school').textContent = `Learned ${scene.badges(s)} of 6`;
    $('ship').classList.toggle('bob', w.storm); $('rain').style.opacity = w.storm ? .5 : 0;
    $('gloom').style.opacity = w.storm ? .3 : 0; $('awake').style.opacity = w.storm ? 1 : 0; $('asleep').style.opacity = w.storm ? 0 : 1;
    move('surge', high ? 0 : -210, high ? 0 : 60); move('front', 0, high ? -14 : 0);
    for (const id of IDS) for (const wave of ['low', 'high']) $(`know-${id}-${wave}`).style.opacity = scene.knows(s, id, wave) ? 1 : 0;
  },

  perform(p, s, { $, move, go, fx, look }) {
    const [x, y] = AT[p.learner];
    go(AT[scene.learners[p.learner].actions[p.action].tap], p.learner, .14);
    for (const id of IDS) if (id !== p.learner) look(p.learner, id);
    const good = s.learners[p.learner].beliefs[p.said.key].eff > 0;
    fx(`<g class="say"><rect x="${x + 22}" y="${y - 88}" width="84" height="38" rx="12"/><text x="${x + 64}" y="${y - 62}" text-anchor="middle">${ICON[p.action]} ${good ? 'yes' : 'no'}</text></g>`, 2600);
    const how = p.action === 'reef_sails' ? (p.high ? 'ride' : '') : p.high ? 'crash' : p.action === 'steer_light' ? 'glide' : '';
    const ship = $('ship'); ship.classList.remove('bob'); if (how) { ship.classList.add(how); setTimeout(() => ship.classList.remove(how), 1300); }
    move('canvas', 0, p.action === 'reef_sails' ? 34 : 0, `scale(1,${p.action === 'reef_sails' ? .45 : 1})`);
    if (how === 'crash') fx('<path d="M60 330Q20 230 110 180Q90 240 150 210Q130 270 210 250Q160 300 190 340Z" fill="#d8f3ff" stroke="#17131c" stroke-width="4" opacity=".9"/>', 900);
    if (s.world.storm && how === 'crash') fx('<rect class="flash" width="640" height="480" fill="#fff"/>', 900);
    if (!p.breaks) return;
    left = IDS.map(id => ({ id, low: scene.knows(s, id, 'low'), high: scene.knows(s, id, 'high') }));
  },
  rest(s, { $, move }) { if (!s.turn) knew = {}; move('canvas', 0, 0); $('ship').classList.toggle('bob', s.world.storm); const id = turnOf(s); move('helm', AT[id][0] + 62, AT[id][1] + 62); },

  // Why it went as it did, in terms of what was taught.
  lesson() {
    const without = wave => left.filter(k => !k[wave]).map(k => (k.id === 'iris' ? 'the captain' : NAME[k.id]));
    const say = (who, what) => (who.length === 3 ? `Nobody had learned to ${what}.` : who.length ? `When you let go, ${list(who)} had not learned to ${what}.` : '');
    const gaps = [say(without('low'), 'steer for the light when the water is calm'), say(without('high'), 'take in sail when a big wave comes')].filter(Boolean);
    return gaps.length ? gaps.join(' ') : 'When you let go, all three knew what to do.';
  },

  tell: p => ({
    steer_light: p.high ? 'Crash! Too much sail.' : 'Closer to home!',
    reef_sails: p.high ? 'Up and over!' : 'Safe, but slow.',
    sit_close: p.high ? 'Cosy. Then, crash!' : 'Cosy, but nobody is steering.',
    follow_deep: p.high ? 'So pretty. Then, crash!' : 'So pretty. Wrong way!',
  }[p.action]),

  svg: `
  <clipPath id="ball"><circle r="40"/></clipPath>
  <rect width="640" height="480" fill="#33415f"/><path d="M0 28H640V150Q520 90 400 150T160 150T0 140Z" fill="#26304a"/>
  <g fill="#fff3d6"><circle cx="420" cy="52" r="3"/><circle cx="462" cy="86" r="2"/><circle cx="214" cy="56" r="3"/><circle cx="628" cy="60" r="2"/></g>
  <path d="M30 126Q8 92 46 78Q54 42 94 50Q136 36 148 76Q184 88 166 126Q138 156 98 148Q56 158 30 126Z" fill="#6d7894" stroke="#17131c" stroke-width="4"/>
  <g id="asleep" class="fade"><path d="M64 104Q97 126 130 104" fill="none" stroke="#17131c" stroke-width="5" stroke-linecap="round"/><text x="150" y="62" font-size="24" font-style="italic" fill="#fff3d6">z z</text></g>
  <g id="awake" class="fade" opacity="0"><path d="M62 104Q96 72 132 104Q96 136 62 104Z" fill="#fff" stroke="#17131c" stroke-width="4"/><circle cx="97" cy="104" r="13" fill="#9b6bd6"/><circle cx="97" cy="104" r="6" fill="#17131c"/><path d="M58 88l34 6M138 86l-32 8" stroke="#17131c" stroke-width="5" stroke-linecap="round"/></g>
  <path d="M0 190q20-14 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0V480H0Z" fill="#24506e"/>
  <g data-tap="lighthouse" role="button" tabindex="0" aria-label="Lighthouse"><g id="light" class="slow"><path id="beam" class="slow" d="M0-88L-330-150V-10Z" fill="#ffe9a0" opacity=".12" pointer-events="none"/><path d="M-20 20L-14-70H14L20 20Z" fill="#fff3d6" stroke="#17131c" stroke-width="4"/><path d="M-17-20H17L19 0H-19Z" fill="#e2231a"/><circle cy="-88" r="22" fill="#fff" stroke="#17131c" stroke-width="4"/><circle cy="-88" r="10" fill="#ffb02e"/><circle cy="-88" r="5" fill="#17131c"/><path d="M-26-108L0-128L26-108Z" fill="#e2231a" stroke="#17131c" stroke-width="4"/></g><circle class="hit" cx="556" cy="116" r="50"/></g>
  <g id="surge" class="slow" pointer-events="none"><path d="M0 420V214Q46 176 84 214Q104 238 82 254Q80 226 56 232Q34 262 70 330L110 420Z" fill="#3f86ab" stroke="#17131c" stroke-width="4"/><path d="M12 232Q44 196 74 218M10 262Q24 240 38 236" fill="none" stroke="#d8f3ff" stroke-width="5" stroke-linecap="round"/></g>
  <g id="ship">
  <g data-tap="sails" role="button" tabindex="0" aria-label="Sails"><path d="M320 44V340" stroke="#17131c" stroke-width="10"/><g id="canvas" class="move"><path d="M236 62Q320 80 404 62Q386 118 404 176Q320 194 236 176Q254 118 236 62Z" fill="#fff3d6" stroke="#17131c" stroke-width="4"/>
    <g id="tears" fill="#33415f" stroke="#17131c" stroke-width="2"><path class="fade" d="M270 84l12 22-16-6z"/><path class="fade" d="M366 80l-10 26 16-10z"/><path class="fade" d="M262 144l22 6-14 12z"/><path class="fade" d="M378 140l-24 4 14 14z"/><path class="fade" d="M314 152l14 24-24-6z"/></g></g><circle class="hit" cx="320" cy="112" r="50"/></g>
  <path d="M20 326H620L560 402H80Z" fill="#8a4a2c" stroke="#17131c" stroke-width="5"/><path d="M36 346H604M52 366H588" stroke="#5a2f1c" stroke-width="3"/>
  <g data-tap="lantern" role="button" tabindex="0" aria-label="Lantern"><path d="M225 206V226M225 274V326" stroke="#17131c" stroke-width="6"/><rect x="203" y="226" width="44" height="50" rx="9" fill="#17131c"/><rect x="209" y="232" width="32" height="38" rx="5" fill="#7a4a1c"/><path d="M225 234Q239 254 225 266Q211 254 225 234Z" fill="#ffb02e"/><circle class="hit" cx="225" cy="250" r="50"/></g>
  ${sailor('port', '#e2574c', '#d03a30', bandana('#e2231a'), false, badges('port'))}${sailor('starboard', '#3f9d68', '#2f9d58', bandana('#2f9d58'), false, badges('starboard'))}${sailor('iris', '#2b3a6a', '#d98a2b', cap, false, badges('iris'))}
  <g pointer-events="none"><g id="helm" class="move">${wheel}</g></g>
  </g>
  <g id="front" class="slow"><path d="M0 384q20-12 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0V500H0Z" fill="#17384f"/></g>
  <g data-tap="deep" role="button" tabindex="0" aria-label="The eye in the deep"><path d="M236 430Q320 360 404 430Q320 490 236 430Z" fill="#dff3ff" stroke="#17131c" stroke-width="4"/><circle cx="320" cy="428" r="24" fill="#2e7fc0"/><circle cx="320" cy="428" r="11" fill="#17131c"/><circle class="hit" cx="320" cy="424" r="50"/></g>
  <rect id="gloom" class="slow" y="28" width="640" height="452" fill="#0b0710" opacity="0" pointer-events="none"/>
  <g id="rain" class="fade" opacity="0" stroke="#d8f3ff" stroke-width="3" stroke-linecap="round" pointer-events="none"><path d="M200 60l-12 34M260 210l-12 34M430 70l-12 34M470 200l-12 34M600 230l-12 34M60 190l-12 34M150 180l-12 34M390 220l-12 34M620 90l-12 34M30 330l-12 34M600 380l-12 34M130 410l-12 34M500 410l-12 34"/></g>
  <rect width="640" height="30" fill="#17131c"/><g id="bulbs"></g><text id="school" x="320" y="22" text-anchor="middle" font-size="20" font-weight="700" fill="#ffb02e"></text>
  <g id="voyage" opacity="0"><path d="M34 22H590" stroke="#5b7fa8" stroke-width="3" stroke-dasharray="3 9" stroke-linecap="round"/><circle cx="608" cy="15" r="11" fill="#fff"/><circle cx="608" cy="15" r="6" fill="#ffb02e"/><g id="boat" class="move"><path d="M-16 2H16L10 11H-10Z" fill="#c8683f"/><path d="M0 0V-13L11 0Z" fill="#fff3d6"/></g></g>
  <g id="bubble" class="fade" opacity="0" pointer-events="none"><g id="bubblesize"><circle r="33" fill="#fff3d6" stroke="#17131c" stroke-width="4"/><circle cx="18" cy="40" r="7" fill="#fff3d6"/><circle cx="26" cy="55" r="4" fill="#fff3d6"/><text id="thought" y="12" text-anchor="middle" font-size="34" fill="#17131c">?</text></g></g>
  <g id="fx" pointer-events="none"></g>
`,
};

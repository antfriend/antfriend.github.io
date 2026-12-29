// How The Mapmaker of the Unfinished Sea looks and speaks when it is a lesson. The rules are in scenes/mapmaker-lesson.mjs.
import scene, { RIGHT, RULES, LESSON, MILES } from '../scenes/mapmaker-lesson.mjs';
import first from './mapmaker.js';

const HERO = [220, 238], AT = { anchor: [70, 424], oars: [195, 424], quill: [320, 424], page: [445, 424], atlas: [570, 424] };
const CUES = Object.keys(RIGHT), ICON = { clear: '⛵', tired: '✒️', fog: '📄' };
const NAMES = ['Thornwick', 'Saltmere', 'Gullscar', 'Heronsay', 'Low Hope', 'Merrow', 'Oarsend', 'Ternholm', 'Candle Rock', 'Driftwick'], nameOf = n => NAMES[(n - 1) % NAMES.length];
const SLOTS = [[412, 300, 1], [92, 214, .6], [30, 207, .45], [300, 206, .35]];    // the newest island is beside her, and the older ones fall behind
const island = n => `<path d="M-52 0Q-44-30-20-30Q-6-52 14-34Q42-34 52 0Q0 14-52 0Z" fill="${['#5d8a4e', '#7a8a4e', '#4e7a5a'][n % 3]}" stroke="#17131c" stroke-width="4" stroke-linejoin="round"/><path d="M14-32q4-16 0-30M14-62q-18-6-24 8M14-62q16-10 26 4M14-62q-2-14 12-16" fill="none" stroke="#17131c" stroke-width="5" stroke-linecap="round"/>`;
const flame = 'M0-13Q11 0 0 8Q-11 0 0-13Z', dot = n => 150 + n * 42;
const spent = w => (w.last ? Math.max(0, Math.min(1, (w.turn - LESSON) / RULES.oil)) : 0);

let now = { cue: 'clear', last: false, done: false, stray: false };   // the mile on show: the next one waits for its question
let knew = {}, left = null;          // what she knew, and what she knew when the player had to let go

export default {
  scene, hero: HERO, name: 'Isel', he: 'she', song: first.song, title: first.title, place: 'A small boat on the Ledger Sea',
  waits: true,
  intro: ['What Isel draws comes true', '⛵ Clear sea: row.\n✒️ Tired: draw an island to rest on.\n📄 Fog: never draw what you cannot see. Leave the page blank.', 'Teach her. Then she must take oil to Ash’s lighthouse without you, before the lamp burns out.'],
  opening: '',
  ask(s) {
    const cue = { clear: 'The sea is clear.', tired: 'Isel is too tired to row.', fog: 'Here comes the fog!' }[s.world.cue];
    return `${cue} ${s.world.last ? 'Will Isel remember?' : 'What should Isel do?'}`;
  },
  // Each kind of mile is shown to the player once, the first time it comes.
  hint: s => (s.turn < 3 ? scene.learners.isel.actions[RIGHT[s.world.cue]].tap : null),
  hinted: s => ({ clear: 'Tap the oars.', tired: 'Tap the feather pen, to draw an island.', fog: 'Tap the blank page.' })[s.world.cue],
  skip: () => 'Let Isel decide',
  letGo: s => {
    const n = scene.badges(s);
    return ['The last crossing', 'Ash’s lamp is burning low, and it is eight miles away. Isel is on her own now.', n === 3 ? 'You taught her everything.' : `She has learned ${n} of 3 things.`, 'Let go'];
  },
  right: p => p.action === RIGHT[p.cue],
  news(p, s, before) {
    const did = scene.learners.isel.actions[p.action].tap, fresh = scene.knows(s, p.cue) && !knew[p.cue];
    for (const c of CUES) knew[c] = scene.knows(s, c);
    if (s.world.last && !p.breaks) return p.right ? 'Isel remembered!' : s.ending ? 'The lamp is out.' : p.drift ? (p.action === 'drop_anchor' ? 'The tide drags her back a mile.' : 'The boat drifts back a mile.') : 'She gets no nearer.';
    if (before.length && !before.includes(did)) return 'Isel had another idea.';
    return fresh ? 'Isel has learned that!' : '';
  },
  deaf: 'She is too far out to hear you. It is up to her now.',
  again: ['Teach her again', 'Same voyage again'], once: 'voyage',
  things: { oars: { name: 'the oars', icon: '⛵' }, quill: { name: 'the feather pen', icon: '✒️' }, page: { name: 'the blank page', icon: '📄' }, anchor: { name: 'the anchor', icon: '⚓' }, atlas: { name: 'the old atlas', icon: '📖' } },
  expects: { row: 'Rowing', draw_island: 'Drawing an island', leave_blank: 'Leaving the page blank', drop_anchor: 'Dropping the anchor', read_atlas: 'Reading the old atlas' },
  when: { clear: ', in a clear sea', tired: ', when she is tired', fog: ', in fog' },
  endings: {
    light_on: { name: 'The light stays on', color: 'var(--friend)', title: 'The light stays on!', text: 'Isel brings the oil, and Ash fills the lamp. Nobody ever drew this island, and it was here all along.' },
    light_out: { name: 'The lamp goes out', color: 'var(--smoke)', title: 'The lamp goes out', text: 'Isel cannot find the lighthouse in the dark. Ash lights a candle, and waits for tomorrow.' },
  },

  where: t => AT[t],

  draw(s, { $, move }) {
    const w = { ...s.world, ...now, turn: s.turn }, far = w.last ? w.miles / MILES : 0, late = spent(w);
    // Everything the player needs to read is in her face and in the sea.
    $('fog').style.opacity = w.cue === 'fog' && !w.done ? 1 : 0; move('fog', w.cue === 'fog' && !w.done ? 0 : 260, 0);
    $('sleepy').style.opacity = w.cue === 'tired' && !w.done ? 1 : 0;
    $('rock').style.opacity = w.stray ? 1 : 0;
    const beside = w.cue === 'tired' && w.done;                                      // only while she rests is an island close by
    $('isles').innerHTML = SLOTS.map(([x, y, size], i) => { const n = w.drawn - i + (beside ? 0 : 1); return n < 1 || n > w.drawn ? '' : `<g transform="translate(${x} ${y}) scale(${size})">${island(n)}</g>`; }).reverse().join('');
    move('light', 520, 202, `scale(${.4 + far * .48})`); $('beam').style.opacity = w.last ? .75 * (1 - late) + (s.ending === 'light_on' ? .6 : 0) : .5;
    $('lamp').setAttribute('fill', s.ending === 'light_out' ? '#4a3a55' : '#ffb02e');
    $('sky').style.fill = `color-mix(in srgb, #2b2350 ${Math.round(late * 100)}%, #f0b98a)`; $('night').style.opacity = late * .4;
    $('school').style.opacity = w.last ? 0 : 1; $('school').textContent = `Learned ${scene.badges(s)} of 3`;
    $('chart').style.opacity = w.last ? 1 : 0; move('tiny', dot(w.miles), 27); move('flame', 545, 30, `scale(${s.ending === 'light_on' ? 2 : 2 * (1 - late)})`);
    for (const c of CUES) $('know-' + c).style.opacity = scene.knows(s, c) ? 1 : 0;
  },

  perform(p, s, { $, move, fx }) {
    const [x, y] = HERO;
    now.done = p.right; now.stray = p.action === 'draw_island' && !p.right;
    setTimeout(() => {                 // after draw()
      if (p.action === 'row') move('hero', x + (p.right ? 74 : p.cue === 'fog' ? -44 : 12), y);
      if (p.action === 'draw_island') { move('quill', 0, -24); if (p.right) move('hero', x + 26, y); }
      if (p.action === 'leave_blank') move('page', 0, -30);
      if (p.action === 'drop_anchor') move('anchor', 60, -70);
      if (p.action === 'read_atlas') move('atlas', 0, -30);
      if (p.drift) move('hero', x - 60, y);
    }, 30);
    if (p.action === 'draw_island' && p.right) fx(`<text x="412" y="342" text-anchor="middle" fill="#fff3d6" font-size="26" font-weight="700" font-style="italic">${nameOf(s.world.drawn)}</text>`, 2600);
    if (p.cue === 'tired' && p.right) fx('<text class="note" x="250" y="170">♪</text>', 1500);
    if (p.breaks) left = Object.fromEntries(CUES.map(c => [c, scene.knows(s, c)]));
    if (s.ending === 'light_on') fx(`<g transform="translate(452 160) scale(.62)"><path d="M-18 24h36l10 54h-56z" fill="#c94f4f" stroke="#17131c" stroke-width="4"/><circle r="30" fill="#fff" stroke="#17131c" stroke-width="4"/><circle cx="-6" r="13" fill="#4f7a3a"/><circle cx="-6" r="6" fill="#17131c"/><path d="M-32-12Q-28-46 0-46Q28-46 32-12Q0-26-32-12Z" fill="#33506e" stroke="#17131c" stroke-width="4"/><path d="M22 36L46 4" stroke="#17131c" stroke-width="7" stroke-linecap="round"/></g><g class="say"><rect x="334" y="82" width="116" height="36" rx="12"/><text x="392" y="106" text-anchor="middle">You came!</text></g>`, 9000);
  },
  rest(s, { move }) {
    if (!s.turn) knew = {};
    now = { cue: s.world.cue, last: s.world.last, done: false, stray: false };
    for (const t of ['quill', 'page', 'anchor', 'atlas']) move(t, 0, 0);
  },

  lesson(s) {
    const gaps = [['clear', 'row when the sea is clear'], ['tired', 'draw an island when she is tired'], ['fog', 'leave the page blank in fog']].filter(([c]) => !left[c]).map(([, what]) => what);
    if (!gaps.length) return 'When you let go, she knew what to do.';
    const far = s.ending === 'light_on' ? '' : `She came ${s.world.miles} of the ${MILES} miles. `;
    return `${far}She had not learned to ${gaps.length > 1 ? `${gaps.slice(0, -1).join(', ')} or ${gaps.at(-1)}` : gaps[0]}.`;
  },

  tell(p, s) {
    if (s.ending === 'light_on') return 'There is the lighthouse!';
    return {
      row: { clear: 'Off she goes!', tired: 'Too tired. The boat only drifts.', fog: 'She rows in circles.' },
      draw_island: { clear: 'She draws a rock, right in her way!', tired: `She draws ${nameOf(s.world.drawn)}, and there it is!`, fog: 'She drew blind. Bump, a rock!' },
      leave_blank: { clear: 'She waits, for nothing.', tired: 'She waits, still tired.', fog: 'She waits, and the fog lifts!' },
      drop_anchor: { clear: 'Safe, and going nowhere.', tired: 'Safe, and still yawning.', fog: 'Safe, and lost in the fog.' },
      read_atlas: { clear: 'The old atlas does not show this sea.', tired: 'She reads, and yawns.', fog: 'It is too foggy to read.' },
    }[p.action][p.cue];
  },

  svg: `
  <rect id="sky" class="slow" width="640" height="480" fill="#f0b98a"/>
  <g id="light" class="slow"><path id="beam" class="slow" d="M-10-126L-330-190V-60Z" fill="#ffe9a0" opacity=".5"/><path d="M-62 6Q-40-22 0-22T62 6Z" fill="#6b5a4a" stroke="#17131c" stroke-width="4"/><path d="M-20-14L-13-108H13L20-14Z" fill="#fff3d6" stroke="#17131c" stroke-width="4"/><path d="M-17-50H17L15-76H-15Z" fill="#e2231a"/><rect id="lamp" x="-13" y="-138" width="26" height="30" fill="#ffb02e" stroke="#17131c" stroke-width="4"/><path d="M-20-138H20L0-160Z" fill="#33506e" stroke="#17131c" stroke-width="4"/></g>
  <rect y="200" width="640" height="280" fill="#2f6f8f"/>
  <path d="M0 236q20-8 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0M-20 344q20-8 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0" fill="none" stroke="#5b9ab5" stroke-width="3"/>
  <g id="isles"></g>
  <g id="hero" class="move">
    <path d="M-20 32h40l10 50h-60z" fill="#2c5a7a" stroke="#17131c" stroke-width="4"/><path d="M-24 36q24 14 48 0l3 10q-27 14-54 0z" fill="#ffb02e" stroke="#17131c" stroke-width="3"/>
    <circle r="42" fill="#fff" stroke="#17131c" stroke-width="4"/>
    <g id="iris" class="move"><circle r="18" fill="#c0702f"/><circle r="8" fill="#17131c"/></g>
    <clipPath id="ball"><circle r="42"/></clipPath><g clip-path="url(#ball)"><rect id="lid" class="move" x="-44" y="-130" width="88" height="88" fill="#b97f58" stroke="#17131c" stroke-width="4"/></g>
    <g id="sleepy" class="fade" opacity="0"><g clip-path="url(#ball)"><rect x="-46" y="-46" width="92" height="50" fill="#b97f58" stroke="#17131c" stroke-width="4"/></g><g fill="#fff3d6" stroke="#17131c" stroke-width="5" paint-order="stroke" font-weight="700"><text x="44" y="-34" font-size="26">z</text><text x="60" y="-56" font-size="34">Z</text></g></g>
    <path d="M-40-18Q-46-58 0-54T40-18Q0-40-40-18Z" fill="#5a2f1c" stroke="#17131c" stroke-width="3"/>
    <path d="M-84 66H84L62 106H-62Z" fill="#8a4a2c" stroke="#17131c" stroke-width="4" stroke-linejoin="round"/><path d="M-79 76H79" stroke="#17131c" stroke-width="2"/>
    ${CUES.map((c, i) => `<g id="know-${c}" class="fade" opacity="0" transform="translate(${-38 + i * 38} 87)"><circle r="17" fill="#fff3d6" stroke="#17131c" stroke-width="2"/><text y="7" text-anchor="middle" font-size="20">${ICON[c]}</text></g>`).join('')}
  </g>
  <rect id="night" class="slow" y="50" width="640" height="430" fill="#0a0618" opacity="0" pointer-events="none"/>
  <g id="fog" class="slow" opacity="0" pointer-events="none" fill="#e9eef2"><circle cx="350" cy="250" r="44"/><circle cx="400" cy="200" r="62"/><circle cx="470" cy="150" r="70"/><circle cx="550" cy="130" r="74"/><circle cx="620" cy="190" r="80"/><circle cx="480" cy="240" r="74"/><circle cx="570" cy="270" r="76"/><circle cx="410" cy="290" r="50"/><path d="M400 214q14-12 28 0t28 0M480 180q14-12 28 0t28 0M456 262q14-12 28 0t28 0" fill="none" stroke="#b9c4cc" stroke-width="6" stroke-linecap="round"/></g>
  <g id="rock" class="fade" opacity="0"><path d="M300 338L324 268L346 300L368 254L404 338Z" fill="#4a4550" stroke="#17131c" stroke-width="4" stroke-linejoin="round"/><path d="M290 340q16-10 32 0t32 0 32 0 32 0" fill="none" stroke="#d8f3ff" stroke-width="4"/></g>
  <rect y="362" width="640" height="118" fill="#5a3328"/><path d="M0 362H640" stroke="#17131c" stroke-width="4"/>
  <g data-tap="anchor" role="button" tabindex="0" aria-label="Anchor"><g id="anchor" class="move"><path d="M70 398V454M54 412H86M40 436Q48 458 70 458T100 436" fill="none" stroke="#17131c" stroke-width="13" stroke-linecap="round"/><circle cx="70" cy="391" r="8" fill="none" stroke="#17131c" stroke-width="11"/><path d="M70 398V454M54 412H86M40 436Q48 458 70 458T100 436" fill="none" stroke="#aab4c0" stroke-width="7" stroke-linecap="round"/><circle cx="70" cy="391" r="8" fill="none" stroke="#aab4c0" stroke-width="5"/></g><circle class="hit" cx="70" cy="424" r="50"/></g>
  <g data-tap="oars" role="button" tabindex="0" aria-label="Oars"><path d="M168 460L214 402M222 460L176 402" stroke="#17131c" stroke-width="13" stroke-linecap="round"/><path d="M168 460L214 402M222 460L176 402" stroke="#d9a35a" stroke-width="7" stroke-linecap="round"/><path d="M206 398L222 380L232 390L218 410ZM184 398L168 380L158 390L172 410Z" fill="#d9a35a" stroke="#17131c" stroke-width="4" stroke-linejoin="round"/><circle class="hit" cx="195" cy="424" r="50"/></g>
  <g data-tap="quill" role="button" tabindex="0" aria-label="Pen"><g id="quill" class="move"><path d="M298 456Q306 398 352 384Q352 426 306 448Z" fill="#fff3d6" stroke="#17131c" stroke-width="4"/><path d="M290 466L344 394" stroke="#17131c" stroke-width="3"/></g><circle class="hit" cx="320" cy="424" r="50"/></g>
  <g data-tap="page" role="button" tabindex="0" aria-label="Blank page"><g id="page" class="move"><path d="M415 386l10 6 10-6 10 6 10-6 10 6 12-6v76h-62z" fill="#fffaf0" stroke="#17131c" stroke-width="4" stroke-linejoin="round"/></g><circle class="hit" cx="445" cy="424" r="50"/></g>
  <g data-tap="atlas" role="button" tabindex="0" aria-label="Old atlas"><g id="atlas" class="move"><path d="M524 392h92v66h-92z" fill="#3f7d58" stroke="#17131c" stroke-width="4"/><path d="M532 398h36v54h-36zM572 398h36v54h-36z" fill="#fff3d6"/><path d="M538 420q10-14 22 0t-4 18-18-18M580 412q12 4 20 0t-2 20-18 6 0-26" fill="none" stroke="#2f6f8f" stroke-width="3"/></g><circle class="hit" cx="570" cy="424" r="50"/></g>
  <rect width="640" height="50" fill="#17131c"/><g id="bulbs" opacity="0"></g><text id="school" x="320" y="33" text-anchor="middle" font-size="24" font-weight="700" fill="#ffb02e"></text>
  <g id="chart" opacity="0"><path d="M${dot(0)} 34H${dot(MILES)}" stroke="#7c6572" stroke-width="3" stroke-dasharray="2 8" stroke-linecap="round"/>${Array.from({ length: MILES + 1 }, (_, n) => `<circle cx="${dot(n)}" cy="34" r="4" fill="#7c6572"/>`).join('')}
    <g id="tiny" class="slow"><path d="M-16 2H16L10 13H-10Z" fill="#c9743f"/><path d="M0 0V-20L13-3H0" fill="#fff3d6"/></g><path d="M530 42h30l-5 6h-20z" fill="#7c6572"/><g id="flame" class="slow"><path d="${flame}" fill="#ffb02e"/></g></g>
  <g id="bubble" class="fade" opacity="0" pointer-events="none"><g id="bubblesize"><circle r="33" fill="#fff3d6" stroke="#17131c" stroke-width="4"/><circle cx="18" cy="40" r="7" fill="#fff3d6"/><circle cx="26" cy="55" r="4" fill="#fff3d6"/><text id="thought" y="12" text-anchor="middle" font-size="34" fill="#17131c">?</text></g></g>
  <g id="fx" pointer-events="none"></g>
`,
};

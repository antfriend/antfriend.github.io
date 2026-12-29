// How The Census of Hollow Ford looks and speaks when it is a lesson. The rules are in scenes/hollow-ford-lesson.mjs.
import scene, { RIGHT, RULES, LESSON, STREET } from '../scenes/hollow-ford-lesson.mjs';
import first from './hollow-ford.js';

const HERO = [280, 262], AT = { door: [500, 250], neighbour: [80, 250], book: [250, 424], pen: [410, 424], eraser: [530, 424] };
const CUES = Object.keys(RIGHT), ICON = { match: '✏️', missing: '👋', empty: '💬' };
const eye = (r, color) => `<circle r="${r}" fill="#fff" stroke="#17131c" stroke-width="4"/><circle r="${r * .43}" fill="${color}"/><circle r="${r * .19}" fill="#17131c"/>`;

// Who lives where: nine doors in the lesson, then the eight of the last street. The last of all is Tobiah.
const HATS = {
  bonnet: '<path d="M-32-6Q-34-46 0-46Q34-46 32-6Q20-24 0-24Q-20-24-32-6Z"/>', cap: '<path d="M-30-14Q-26-42 4-42Q30-40 32-17L46-12Q0-24-30-14Z"/>',
  tall: '<path d="M-34-20H34V-28H20V-54H-20V-28H-34Z"/>', bun: '<circle cy="-42" r="12"/><path d="M-30-10Q-26-36 0-36Q26-36 30-10Q0-28-30-10Z"/>',
  straw: '<path d="M-22-22Q-20-48 0-48Q20-48 22-22Z"/><ellipse cy="-20" rx="42" ry="8"/>', miller: '<path d="M-28-16Q-44-54 0-52Q44-54 28-16Q0-26-28-16Z"/>',
};
const PEOPLE = [['Ada', 'bonnet', '#c94f4f', '#6b4a2b'], ['Bram', 'cap', '#3f7d58', '#2f7fc1'], ['Cora', 'bun', '#7a5c99', '#4f7a3a'], ['Dov', 'tall', '#33506e', '#6b4a2b'], ['Edie', 'straw', '#d98a2b', '#2f7fc1'],
  ['Finn', 'cap', '#8e3b2f', '#4f7a3a'], ['Greta', 'bonnet', '#2a8d8f', '#6b4a2b'], ['Hob', 'straw', '#6d5a2f', '#7a3fb0'], ['Ines', 'bun', '#c2185b', '#2f7fc1'],
  ['Jory', 'tall', '#3f7d58', '#7a3fb0'], ['Kit', 'cap', '#d98a2b', '#6b4a2b'], ['Lena', 'bonnet', '#4a6fa5', '#4f7a3a'], ['Moss', 'straw', '#8e3b2f', '#2f7fc1'], ['Nell', 'bun', '#2a8d8f', '#6b4a2b'],
  ['Otto', 'tall', '#7a5c99', '#4f7a3a'], ['Pia', 'bonnet', '#d98a2b', '#7a3fb0'], ['Tobiah', 'miller', '#6d5a2f', '#4f7a3a']];
const PLACES = ['Gone fishing', 'At the well', 'In the barn', 'At the shop'], WALLS = ['#e6cfa3', '#d9b8a0', '#c9d3b4', '#d6c3d9', '#b9cdd6'];
const TOBIAH = PEOPLE.length - 1, nameOf = i => PEOPLE[i][0], place = i => PLACES[i % PLACES.length];
const person = i => { const [, hat, coat, iris] = PEOPLE[i]; return `<path d="M-18 24h36l10 54h-56z" fill="${coat}" stroke="#17131c" stroke-width="4"/>${eye(30, iris)}<g fill="${hat === 'miller' ? '#fff' : coat}" stroke="#17131c" stroke-width="4" stroke-linejoin="round">${HATS[hat]}</g>`; };
const at = w => w.door;

let now = { cue: 'match', door: 0, last: false, done: false, wrong: false };   // the door on show: the next one waits for its question
let knew = {}, left = null;          // what she knew, and what she knew when the player had to let go

export default {
  scene, hero: HERO, name: 'Mara', he: 'she', song: first.song, title: first.title, place: first.place,
  waits: true,
  intro: ['Mara trusts the book', '✏️ Home, and in the book: tick the name.\n👋 Not in the book: say hello.\n💬 Not at home: ask the neighbour.', 'Teach her. On the last street she must count everybody without you, before the sun goes down.'],
  opening: '',
  ask(s) {
    const w = s.world, name = nameOf(at(w));
    const cue = at(w) === TOBIAH ? 'Tobiah, at the mill, is not in the book!'
      : { match: `${name} is home, and in the book.`, missing: `${name} is not in the book!`, empty: `${name} is not at home.` }[w.cue];
    return `${cue} ${w.last ? 'Will Mara remember?' : 'What should Mara do?'}`;
  },
  // Each kind of door is shown to the player once, the first time it comes.
  hint: s => (s.turn < 3 ? scene.learners.mara.actions[RIGHT[s.world.cue]].tap : null),
  hinted: s => ({ match: 'Tap the pencil.', missing: `Tap ${nameOf(at(s.world))}.`, empty: 'Tap the neighbour.' })[s.world.cue],
  skip: () => 'Let Mara decide',
  letGo: s => {
    const n = scene.badges(s);
    return ['The last street', 'Eight people live here, and the sun is going down. Mara is on her own now.', n === 3 ? 'You taught her everything.' : `She has learned ${n} of 3 things.`, 'Let go'];
  },
  right: p => p.action === RIGHT[p.cue],
  news(p, s, before) {
    const did = scene.learners.mara.actions[p.action].tap, fresh = scene.knows(s, p.cue) && !knew[p.cue];
    for (const c of CUES) knew[c] = scene.knows(s, c);
    if (s.world.last && !p.breaks) return p.right ? 'Mara remembered!' : s.ending ? 'The sun is down.' : 'She will have to come back.';
    if (before.length && !before.includes(did)) return 'Mara had another idea.';
    return fresh ? 'Mara has learned that!' : '';
  },
  deaf: 'She is too far down the street to hear you. It is up to her now.',
  again: ['Teach her again', 'Same day again'], once: 'day',
  things: { pen: { name: 'the pencil', icon: '✏️' }, door: { name: 'the door', icon: '👋' }, neighbour: { name: 'the neighbour', icon: '💬' }, eraser: { name: 'the eraser', icon: '▰' }, book: { name: 'the book', icon: '📖' } },
  expects: { tick: 'Ticking the name', say_hello: 'Saying hello', ask_neighbour: 'Asking the neighbour', rub_out: 'Rubbing it out', read_book: 'Reading the book' },
  when: { match: ', when they are home and in the book', missing: ', when they are not in the book', empty: ', when nobody is home' },
  endings: {
    everybody: { name: 'Everybody counts', color: 'var(--friend)', title: 'Everybody counts!', text: 'All eight, even Tobiah at the mill, whom nobody had written down. Mara did it without you.' },
    left_out: { name: 'Left out', color: 'var(--smoke)', title: 'The sun goes down', text: 'The book is neat, and somebody is missing from it. There is always tomorrow.' },
  },

  where: t => AT[t],

  draw(s, { $, move }) {
    const i = at(now), written = now.cue !== 'missing' || now.done, mill = i === TOBIAH;
    // Everything the player needs to read is in the doorway and on the page.
    if ($('home').dataset.of !== String(i)) { $('home').dataset.of = i; $('home').innerHTML = person(i); $('face').innerHTML = person(i); }
    $('home').style.opacity = now.cue === 'empty' && !now.done ? 0 : 1; $('nobody').style.opacity = now.cue === 'empty' && !now.done ? 1 : 0;
    $('face').style.opacity = written ? 1 : 0; $('blank').style.opacity = written ? 0 : 1; $('line').textContent = written ? nameOf(i) : '';
    $('ticked').style.opacity = now.done ? 1 : 0; $('crossed').style.opacity = now.wrong ? 1 : 0;
    $('wall').setAttribute('fill', mill ? '#b9a58a' : WALLS[i % WALLS.length]); $('millwheel').style.opacity = mill ? 1 : 0;
    const spent = now.last ? Math.max(0, Math.min(1, (s.turn - LESSON) / RULES.sun)) : 0;      // the sun is her clock
    move('sun', 385, 100 + spent * 195); $('sky').style.fill = `color-mix(in srgb, #e0784a ${Math.round(spent * 100)}%, #7fb6d6)`; $('dusk').style.opacity = spent * .45;
    $('school').style.opacity = now.last ? 0 : 1; $('school').textContent = `Learned ${scene.badges(s)} of 3`;
    $('street').style.opacity = now.last ? 1 : 0;
    [...$('street').children].forEach((c, n) => { c.style.opacity = now.last && !s.world.street.some(([d]) => d === LESSON + n) ? 1 : .25; });
    for (const c of CUES) $('know-' + c).style.opacity = scene.knows(s, c) ? 1 : 0;
  },

  perform(p, s, { $, move, fx }) {
    const [x, y] = HERO, i = at(now);
    now.done = p.right; now.wrong = p.action === 'tick' && !p.right;
    const say = (words, cx, cy) => { const wide = words.length * 9.5 + 24, l = Math.max(6, Math.min(634 - wide, cx - wide / 2)); fx(`<g class="say"><rect x="${l}" y="${cy - 22}" width="${wide}" height="36" rx="12"/><text x="${l + wide / 2}" y="${cy + 2}" text-anchor="middle">${words}</text></g>`, 2600); };
    setTimeout(() => {                 // after draw()
      if (p.action === 'tick') move('pen', -72, -36);
      if (p.action === 'rub_out') move('eraser', -262, -12);
      if (p.action === 'say_hello') move('hero', x + 96, y);
      if (p.action === 'ask_neighbour') move('hero', x - 88, y);
      if (p.action === 'read_book') move('hero', x - 14, y + 26);
    }, 30);
    if (p.action === 'say_hello') say(p.cue === 'empty' ? 'Knock, knock!' : p.right ? `I am ${nameOf(i)}!` : 'Lovely day!', 500, 158);
    if (p.action === 'ask_neighbour') say(p.right ? `${place(i)}!` : 'Ask them yourself!', 92, 158);
    if (p.breaks) left = Object.fromEntries(CUES.map(c => [c, scene.knows(s, c)]));
    if (s.ending === 'everybody') fx(Array.from({ length: 7 }, (_, n) => `<g transform="translate(${60 + n * 87} ${n % 2 ? 400 : 416}) scale(.8)">${person(LESSON + n)}</g>`).join(''), 9000);
  },
  rest(s, { move }) {
    if (!s.turn) knew = {};
    now = { cue: s.world.cue, door: s.world.door, last: s.world.last, done: false, wrong: false };
    move('pen', 0, 0); move('eraser', 0, 0);
  },

  lesson(s) {
    const gaps = [['match', 'tick the name of somebody who is home'], ['missing', 'say hello to somebody the book has missed'], ['empty', 'ask the neighbour when nobody is home']].filter(([c]) => !left[c]).map(([, what]) => what);
    if (!gaps.length) return 'When you let go, she knew what to do.';
    return `She counted ${s.world.counted} of ${STREET}. She had not learned to ${gaps.length > 1 ? `${gaps.slice(0, -1).join(', ')} or ${gaps.at(-1)}` : gaps[0]}.`;
  },

  tell(p, s) {
    const i = at(now), name = nameOf(i);
    if (s.ending === 'everybody') return i === TOBIAH ? 'Hello, Tobiah! That is everybody!' : `${name} too! That is everybody!`;
    return {
      tick: { match: `${name} is counted!`, missing: 'She ticks the wrong line!', empty: 'She ticks it, but saw nobody!' },
      say_hello: { match: 'A nice chat, but no tick.', missing: `Hello, ${name}! Into the book.`, empty: 'Nobody answers.' },
      ask_neighbour: { match: `But ${name} is right there!`, missing: 'The neighbour is no help here.', empty: `${name} is found, and counted!` },
      rub_out: { match: 'A neat page. Nobody is counted.', missing: 'A neat page. Nobody is counted.', empty: 'A neat page. Nobody is counted.' },
      read_book: { match: 'She reads the page again.', missing: `The book has never heard of ${name}.`, empty: 'The book does not say where.' },
    }[p.action][p.cue];
  },

  svg: `
  <rect id="sky" class="slow" width="640" height="480" fill="#7fb6d6"/>
  <g id="sun" class="slow"><circle r="34" fill="#ffd34d" stroke="#17131c" stroke-width="4"/></g>
  <path d="M0 290Q160 240 330 282T640 262V480H0Z" fill="#5d8a4e"/><rect y="340" width="640" height="140" fill="#8a6a45"/>
  <g data-tap="neighbour" role="button" tabindex="0" aria-label="Neighbour">
    <path d="M0 172L74 118L156 172Z" fill="#33506e" stroke="#17131c" stroke-width="4"/><rect x="8" y="172" width="142" height="170" fill="#cfc2a0" stroke="#17131c" stroke-width="4"/>
    <rect x="34" y="202" width="92" height="96" fill="#5a3328" stroke="#17131c" stroke-width="4"/><g transform="translate(80 254)">${eye(30, '#6b4a2b')}<path d="M-32-8Q-30-46 0-46Q30-46 32-8Q0-30-32-8Z" fill="#c9ced8" stroke="#17131c" stroke-width="4"/></g>
    <rect x="28" y="292" width="104" height="14" fill="#8a4a2c" stroke="#17131c" stroke-width="4"/><circle class="hit" cx="80" cy="250" r="50"/>
  </g>
  <g id="millwheel" class="fade" opacity="0" transform="translate(604 262)"><g id="wheel"><circle r="60" fill="none" stroke="#5a3328" stroke-width="11"/><path d="M-60 0H60M0-60V60M-42-42L42 42M-42 42L42-42" stroke="#5a3328" stroke-width="7"/></g></g>
  <g data-tap="door" role="button" tabindex="0" aria-label="Door">
    <path d="M410 172L500 96L590 172Z" fill="#8e3b2f" stroke="#17131c" stroke-width="4"/><rect id="wall" class="slow" x="424" y="172" width="152" height="170" fill="#e6cfa3" stroke="#17131c" stroke-width="4"/>
    <rect x="450" y="186" width="100" height="156" fill="#3a2a2c" stroke="#17131c" stroke-width="4"/>
    <text id="nobody" class="fade" x="500" y="284" text-anchor="middle" font-size="40" fill="#8d7a80" opacity="0">…</text>
    <g transform="translate(500 260)"><g id="home" class="fade"></g></g><circle class="hit" cx="500" cy="250" r="50"/>
  </g>
  <g id="hero" class="move">
    <path d="M-20 32h40l12 66h-64z" fill="#7b2d43" stroke="#17131c" stroke-width="4"/>
    <circle r="42" fill="#fff" stroke="#17131c" stroke-width="4"/>
    <g id="iris" class="move"><circle r="18" fill="#3c8a6b"/><circle r="8" fill="#17131c"/></g>
    <clipPath id="ball"><circle r="42"/></clipPath><g clip-path="url(#ball)"><rect id="lid" class="move" x="-44" y="-130" width="88" height="88" fill="#d9a37a" stroke="#17131c" stroke-width="4"/></g>
    <path d="M-44-16Q0-46 44-16L30-38Q0-58-30-38Z" fill="#17131c"/>
    ${CUES.map((c, i) => `<g id="know-${c}" class="fade" opacity="0" transform="translate(${-34 + i * 34} 78)"><circle r="17" fill="#fff3d6" stroke="#17131c" stroke-width="2"/><text y="7" text-anchor="middle" font-size="20">${ICON[c]}</text></g>`).join('')}
  </g>
  <rect id="dusk" class="slow" y="50" width="640" height="430" fill="#1a1040" opacity="0" pointer-events="none"/>
  <g data-tap="book" role="button" tabindex="0" aria-label="Book">
    <path d="M168 372H332V476H168Z" fill="#2f5d43" stroke="#17131c" stroke-width="4"/><path d="M176 378h71v92h-71zM253 378h71v92h-71z" fill="#fff3d6"/>
    <g transform="translate(211 418) scale(.62)"><g id="face" class="fade"></g></g><text id="blank" class="fade" x="211" y="442" text-anchor="middle" font-size="54" font-weight="700" fill="#b9a58a" opacity="0">?</text>
    <text id="line" x="288" y="400" text-anchor="middle" font-size="18" font-weight="700" fill="#17131c"></text><path d="M262 408h53" stroke="#b9a58a" stroke-width="3"/>
    <path id="ticked" class="fade" d="M268 434l14 16 28-32" fill="none" stroke="#2e9e57" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" opacity="0"/><path id="crossed" class="fade" d="M272 420l30 30M302 420l-30 30" stroke="#e2231a" stroke-width="9" stroke-linecap="round" opacity="0"/>
    <circle class="hit" cx="250" cy="424" r="50"/>
  </g>
  <g data-tap="pen" role="button" tabindex="0" aria-label="Pencil"><g id="pen" class="move"><path d="M384 456l6-22 40-44 16 14-40 44z" fill="#ffb02e" stroke="#17131c" stroke-width="4" stroke-linejoin="round"/><path d="M384 456l6-22 16 14z" fill="#fff3d6" stroke="#17131c" stroke-width="4" stroke-linejoin="round"/></g><circle class="hit" cx="410" cy="424" r="50"/></g>
  <g data-tap="eraser" role="button" tabindex="0" aria-label="Eraser"><g id="eraser" class="move"><path d="M500 426l40-30 22 26-40 30z" fill="#f2a7a0" stroke="#17131c" stroke-width="4"/><path d="M500 426l14-10 22 26-14 10z" fill="#fff" stroke="#17131c" stroke-width="4"/></g><circle class="hit" cx="530" cy="424" r="50"/></g>
  <rect width="640" height="50" fill="#17131c"/><g id="bulbs" opacity="0"></g><text id="school" x="320" y="33" text-anchor="middle" font-size="24" font-weight="700" fill="#ffb02e"></text>
  <g id="street" opacity="0">${Array.from({ length: STREET }, (_, n) => `<g class="fade" opacity=".25"><g transform="translate(${127 + n * 55} 22) scale(.34)">${person(LESSON + n)}</g></g>`).join('')}</g>
  <g id="bubble" class="fade" opacity="0" pointer-events="none"><g id="bubblesize"><circle r="33" fill="#fff3d6" stroke="#17131c" stroke-width="4"/><circle cx="18" cy="40" r="7" fill="#fff3d6"/><circle cx="26" cy="55" r="4" fill="#fff3d6"/><text id="thought" y="12" text-anchor="middle" font-size="34" fill="#17131c">?</text></g></g>
  <g id="fx" pointer-events="none"></g>
`,
};

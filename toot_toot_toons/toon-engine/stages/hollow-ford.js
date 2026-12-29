// How The Census of Hollow Ford looks and speaks. The rules are in scenes/hollow-ford.mjs.
// The story, its people and its endings come from model_existence/stories/hollow_ford.
import scene from '../scenes/hollow-ford.mjs';

const AT = { door: [72, 200], neighbour: [84, 366], mill: [560, 178], register: [318, 418], pen: [462, 418], eraser: [574, 418] };
const VOICE = { complete: 'Every soul is here.', tobiah: 'Tobiah? Always here.' };
const eye = (r, color) => `<circle r="${r}" fill="#fff" stroke="#17131c" stroke-width="4"/><circle r="${r * .43}" fill="${color}"/><circle r="${r * .19}" fill="#17131c"/>`;

export default {
  scene, hero: [300, 220], name: 'Mara', he: 'she', song: '../../sounds/folk.MP3',
  title: 'The Census of Hollow Ford', place: 'Hollow Ford, a town by a mill',
  intro: ['A town to count before the bell', 'Mara Quill is the new census-taker. Everyone in Hollow Ford is a line in the register, and she wants it finished today.'],
  opening: 'Mara Quill comes over the ford with a satchel. The register is open on the counter.',
  again: ['Another day', 'Same day again'], once: 'day',
  learned: ['Mara knows what she learned today.', 'Mara is not sure what she learned.'],
  things: {
    register: { name: 'the register', icon: '📖' }, door: { name: 'the door', icon: '🚪' }, neighbour: { name: 'the neighbour', icon: '💬' },
    mill: { name: 'the mill', icon: '⚙' }, pen: { name: 'the pen', icon: '✒' }, eraser: { name: 'the eraser', icon: '▰' },
  },
  expects: { check_register: 'Reading the register', knock_door: 'Knocking on doors', ask_townsfolk: 'Asking a neighbour',
    visit_mill: 'Going to the mill', write_him_in: 'Writing him in', strike_him: 'Striking him out' },
  when: { 'new-names': ', new names to copy', 'nothing-new': ', no new names', met: '', 'not-met': ', nobody met yet',
    vouched: ', town vouches', alone: ', nobody vouches', written: ', again', struck: ', again' },
  endings: {
    margin: { name: 'The margin', color: 'var(--friend)', title: 'He writes his own line', text: 'Mara holds out the register. Tobiah writes his name in the margin, with no number beside it, and this time the ink stays.' },
    line_213: { name: 'Line 213', color: 'var(--dance)', title: 'Line 213', text: 'The book is done, and he is in it. But his number has walked off the page, and there is a knock: somebody else the book has missed.' },
    erased: { name: 'The book balances', color: 'var(--smoke)', title: 'The book balances', text: 'Every line has a number. Next week the mill wheel stops, and nobody remembers who used to mend it.' },
  },

  where: t => AT[t],

  draw(s, { $, move }) {
    const w = s.world, late = s.turn / scene.turns;
    $('sky').style.fill = `color-mix(in srgb, #2b2350 ${Math.round(late * 100)}%, #7fb6d6)`;
    $('lines').innerHTML = Array.from({ length: 14 }, (_, i) => i < Math.round(w.entries * .14)
      ? `<path d="M${i < 7 ? 246 : 330} ${386 + (i % 7) * 10}h${i < 7 ? 58 : 50}"/>` : '').join('');
    $('him').style.opacity = w.written || w.struck ? 1 : 0; $('strike').style.opacity = w.struck ? 1 : 0;
    $('tobiah').style.opacity = !w.met ? 0 : w.struck ? .35 : 1;
    [...$('crowd').children].forEach((c, i) => { c.style.opacity = w.trust >= 9 + i * 9 ? 1 : 0; });   // the town comes out to listen
    move('mill', 0, 0); $('iris').firstElementChild.setAttribute('r', 17 + w.doubt / 12);             // doubt widens her eye
  },

  perform(p, s, { go, fx }) {
    const [x, y] = AT[scene.learners.mara.actions[p.action].tap];
    go([x, y]);
    const said = p.said[0];
    if (!said) return;
    const from = said.by === 'her own count' ? [300, 150] : said.by === 'the elders' ? [440, 60] : said.by === 'Tobiah Wren' ? [470, 130] : [x, y - 74];
    const words = VOICE[said.claim], wide = words.length * 9 + 22, left = Math.max(6, Math.min(634 - wide, from[0] - wide / 2));
    fx(`<g class="say ${said.claim === 'tobiah' ? 'town' : ''}"><rect x="${left}" y="${from[1] - 20}" width="${wide}" height="32" rx="12"/><text x="${left + wide / 2}" y="${from[1] + 2}" text-anchor="middle">${words}</text></g>`, 2600);
  },
  rest() {},

  tell(p) {
    const b = p.before, by = p.said[0]?.by;
    switch (p.action) {
      case 'check_register': return b.fresh ? 'Mara copies in the new names. The book adds up beautifully.' : 'Mara reads the register again. Every line has a number, and every number has a line.';
      case 'knock_door': return b.met ? 'Mara knocks, and counts one more household.' : 'Mara knocks, and counts a household. The book agrees with her.';
      case 'ask_townsfolk': return b.met ? `“Tobiah has always lived here,” says ${by}.` : `“Have you done Tobiah, at the mill?” asks ${by}. “He has always lived here.”`;
      case 'visit_mill': return b.met ? 'Tobiah is still mending the wheel. He is hard to leave out.' : 'At the mill a man is mending the wheel. Tobiah Wren, he says. The book has no line for him.';
      case 'write_him_in':
        if (p.idle) return b.met ? 'Mara would write him in, but nobody will witness the line yet.' : 'Mara uncaps the pen. She has nobody to write in.';
        return b.written ? 'She writes him in again. The number walks off again.' : 'Mara writes him in as line 213. The number walks off the page, and the ink stays wet.';
      default:
        if (p.idle) return b.met ? 'He is already struck out. The paper is wearing thin.' : 'Mara picks up the eraser. She has nobody to strike out.';
        return 'One clean line, and Tobiah is out of the count. The elders nod. The street goes quiet.';
    }
  },

  svg: `
  <rect id="sky" class="slow" width="640" height="480" fill="#7fb6d6"/><path d="M0 250Q160 190 330 246T640 214V480H0Z" fill="#5d8a4e"/><rect y="346" width="640" height="134" fill="#8a6a45"/>
  <g id="bulbs"></g>
  <g data-tap="door" role="button" tabindex="0" aria-label="Door">
    <path d="M8 128L74 84L140 128Z" fill="#8e3b2f" stroke="#17131c" stroke-width="4"/><rect x="18" y="128" width="112" height="140" fill="#e6cfa3" stroke="#17131c" stroke-width="4"/>
    <rect x="46" y="162" width="52" height="106" fill="#2f6b74" stroke="#17131c" stroke-width="4"/><circle cx="88" cy="218" r="5" fill="#ffb02e"/><circle class="hit" cx="72" cy="200" r="50"/>
  </g>
  <g id="crowd">${[[150, 330], [182, 318], [214, 332], [160, 298]].map(([x, y], i) => `<g class="fade" opacity="0"><g transform="translate(${x} ${y})"><path d="M-11 12h22l5 26h-32z" fill="${['#a0522d', '#4a6fa5', '#7a5c99', '#3f7d58'][i]}"/>${eye(14, '#6b4a2b')}</g></g>`).join('')}</g>
  <g data-tap="neighbour" role="button" tabindex="0" aria-label="Neighbour">
    <g transform="translate(84 356)"><path d="M-22 28h44l12 50h-68z" fill="#4a6fa5" stroke="#17131c" stroke-width="4"/>${eye(34, '#6b4a2b')}<path d="M-34-14Q0-62 34-14Z" fill="#8e3b2f" stroke="#17131c" stroke-width="4"/></g>
    <circle class="hit" cx="84" cy="366" r="50"/>
  </g>
  <g id="mill" data-tap="mill" role="button" tabindex="0" aria-label="Mill">
    <path d="M512 112L570 66L632 112Z" fill="#5a3328" stroke="#17131c" stroke-width="4"/><rect x="522" y="112" width="100" height="136" fill="#b9a58a" stroke="#17131c" stroke-width="4"/>
    <g transform="translate(560 190)"><g id="wheel"><circle r="42" fill="none" stroke="#5a3328" stroke-width="9"/><path d="M-42 0H42M0-42V42M-30-30L30 30M-30 30L30-30" stroke="#5a3328" stroke-width="6"/></g></g>
    <circle class="hit" cx="560" cy="178" r="50"/>
  </g>
  <g id="tobiah" class="slow" opacity="0" pointer-events="none"><g transform="translate(466 214)"><path d="M-18 24h36l9 46h-54z" fill="#6d5a2f" stroke="#17131c" stroke-width="4"/>${eye(28, '#4f7a3a')}<path d="M26 34l26-18" stroke="#17131c" stroke-width="6" stroke-linecap="round"/></g></g>
  <g id="hero" class="move">
    <path d="M-20 32h40l12 66h-64z" fill="#7b2d43" stroke="#17131c" stroke-width="4"/><rect x="14" y="58" width="32" height="26" rx="4" fill="#c08a4a" stroke="#17131c" stroke-width="3"/><path d="M-16 34L30 60" stroke="#c08a4a" stroke-width="5"/>
    <circle r="42" fill="#fff" stroke="#17131c" stroke-width="4"/>
    <g id="iris" class="move"><circle r="17" fill="#3c8a6b"/><circle r="8" fill="#17131c"/></g>
    <clipPath id="ball"><circle r="42"/></clipPath><g clip-path="url(#ball)"><rect id="lid" class="move" x="-44" y="-130" width="88" height="88" fill="#d9a37a" stroke="#17131c" stroke-width="4"/></g>
    <path d="M-44-16Q0-46 44-16L30-38Q0-58-30-38Z" fill="#17131c"/>
  </g>
  <g data-tap="register" role="button" tabindex="0" aria-label="Register">
    <path d="M232 370h176v98H232z" fill="#2f5d43" stroke="#17131c" stroke-width="4"/><path d="M240 376h76v84h-76zM320 376h80v84h-80z" fill="#fff3d6"/>
    <g id="lines" stroke="#5b4a55" stroke-width="3"></g><g id="him" class="fade" opacity="0"><path d="M386 384v64" stroke="#2f7fc1" stroke-width="5" stroke-dasharray="9 4"/><path id="strike" class="fade" d="M392 378L380 456" stroke="#e2231a" stroke-width="4" opacity="0"/></g>
    <circle class="hit" cx="318" cy="418" r="50"/>
  </g>
  <g data-tap="pen" role="button" tabindex="0" aria-label="Pen"><path d="M438 448L482 382l14 9-44 66-18 8z" fill="#1f5f8b" stroke="#17131c" stroke-width="4"/><circle class="hit" cx="462" cy="418" r="50"/></g>
  <g data-tap="eraser" role="button" tabindex="0" aria-label="Eraser"><path d="M544 420l40-30 22 26-40 30z" fill="#f2a7a0" stroke="#17131c" stroke-width="4"/><path d="M544 420l14-10 22 26-14 10z" fill="#fff" stroke="#17131c" stroke-width="4"/><circle class="hit" cx="574" cy="418" r="50"/></g>
  <g id="bubble" class="fade" opacity="0" pointer-events="none"><g id="bubblesize"><circle r="33" fill="#fff3d6" stroke="#17131c" stroke-width="4"/><circle cx="18" cy="40" r="7" fill="#fff3d6"/><circle cx="26" cy="55" r="4" fill="#fff3d6"/><text id="thought" y="12" text-anchor="middle" font-size="34" fill="#17131c">?</text></g></g>
  <g id="fx" pointer-events="none"></g>
`,
};

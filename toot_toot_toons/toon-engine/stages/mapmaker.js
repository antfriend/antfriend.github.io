// How The Mapmaker of the Unfinished Sea looks and speaks. The rules are in scenes/mapmaker.mjs.
// The story, its people and its endings come from model_existence/stories/mapmaker.
import scene from '../scenes/mapmaker.mjs';

const AT = { boat: [80, 296], fog: [562, 236], quill: [80, 420], atlas: [236, 420], entry: [396, 420], page: [552, 420] };
// Where each certainty shows in the sea once it is real, and what it is: a current, or a reef.
const SEA = { sail: [320, 252], read_atlas: [420, 262], follow_entry: [330, 296], enter_fog: [470, 312], draw_coast: [400, 338], leave_blank: [300, 340] };
const REAL = {
  sail: ['a current sets east under her oars', 'a shoal lies wherever she rows'],
  draw_coast: ['every coast she inks has a harbour', 'every coast she inks grows teeth'],
  read_atlas: ['the old routes run like rivers', 'the old routes silt up'],
  enter_fog: ['a channel opens in the fog', 'the fog has rocks in it'],
  follow_entry: ['tomorrow has a tide of its own', 'a reef stands where tomorrow was'],
  leave_blank: ['the unnamed water lies calm', 'the unnamed water hides a shoal'],
};
const BORN = { Thornwick: 'By morning gulls are nesting on it.', Saltmere: 'By morning there are herons on its salt pans.', Gullscar: 'By morning it has cliffs, and a cove nobody has named.' };
const current = '<path d="M-34-5q11-9 22 0t22 0 22 0M-26 8q11-9 22 0t22 0M26-13l10 8-11 7" fill="none" stroke="#d8f3ff" stroke-width="4" stroke-linecap="round"/>';
const reef = '<path d="M-32 10L-20-10L-10 10ZM-12 10L2-16L16 10ZM12 10L24-7L34 10Z" fill="#17131c" stroke="#d8f3ff" stroke-width="2"/>';

export default {
  scene, hero: [212, 226], name: 'Isel', he: 'she', song: '../../sounds/shantier.MP3',
  title: 'The Mapmaker of the Unfinished Sea', place: 'A quay on the Ledger Sea',
  intro: ['An island on no chart', 'Isel Varra makes maps, and what she writes in her atlas comes true. One entry, in her own hand and dated tomorrow, is for an island she has never seen.'],
  opening: 'Isel stands on the quay with a small boat and a blank page.',
  again: ['Another voyage', 'Same voyage again'], once: 'voyage',
  learned: ['Isel knows what she learned at sea.', 'Isel is not sure what she learned.'],
  things: {
    boat: { name: 'the boat', icon: '⛵' }, quill: { name: 'the quill', icon: '✒' }, atlas: { name: 'the atlas', icon: '📖' },
    fog: { name: 'the fog', icon: '🌫' }, entry: { name: 'tomorrow’s entry', icon: '📅' }, page: { name: 'the blank page', icon: '📄' },
  },
  expects: { sail: 'Rowing east', draw_coast: 'Naming an island', read_atlas: 'Following the atlas', enter_fog: 'Going into the fog',
    follow_entry: 'Following tomorrow’s entry', leave_blank: 'Leaving the page blank' },
  when: { open: '', crowded: ', crowded sea', past: ', past the charts', near: ', near home', steady: '', blurring: ', sea blurring' },
  endings: {
    blank_page: { name: 'The blank page', color: 'var(--friend)', title: 'The page left blank', text: 'A lighthouse stands in the fog. Its keeper gives a name, Ash, and no position. Isel sails home, leaves the last page blank, and writes one word in its margin.' },
    vast_world: { name: 'The blurred world', color: 'var(--dance)', title: 'A vast, blurred world', text: 'She reaches the island and draws it. Now the atlas holds a sentence it has made untrue, and every other island is blurring at the edges.' },
    tiny_world: { name: 'The small sea', color: 'var(--smoke)', title: 'A small, safe sea', text: 'Every island has a name and two numbers. There is no room left for one that is on no chart.' },
  },

  where: t => AT[t],

  draw(s, { $, move }) {
    const w = s.world, near = 1 - w.distance / 100, isles = Math.round(w.land / 10);
    $('isles').innerHTML = Array.from({ length: isles }, (_, i) => {
      const x = 292 + (i * 97) % 214, h = 16 + (i * 7) % 15;                       // the sea fills up
      return `<path d="M${x - 24} 200q8-${h} 24-${h}t24 ${h}Z" fill="${['#5d8a4e', '#7a8a4e', '#4e7a5a'][i % 3]}" stroke="#17131c" stroke-width="3"/>`;
    }).join('');
    move('light', 600 - near * 60, 198, `scale(${.35 + near * .85})`); $('light').style.opacity = .1 + near * .9;
    $('far').style.filter = w.blur ? `blur(${(w.blur / 22).toFixed(1)}px)` : '';
    $('mist').style.opacity = .95 - near * .35;
    $('real').innerHTML = Object.entries(w.terrain).map(([a, sign]) => `<g transform="translate(${SEA[a]})">${sign > 0 ? current : reef}</g>`).join('');
  },

  perform(p, s, { go, fx }) {
    go(AT[scene.learners.isel.actions[p.action].tap]);
    if (p.island) fx(`<text x="400" y="160" text-anchor="middle" fill="#fff3d6" font-size="28" font-style="italic">${p.island}</text>`, 2600);
    if (p.became) fx(`<circle class="ring" cx="${SEA[p.action][0]}" cy="${SEA[p.action][1]}"/>`, 700);
  },
  rest() {},

  tell(p) {
    const did = {
      sail: p.context === 'past' ? 'Past the last longitude Isel rows all day, and the boat comes back facing the way it left.'
        : p.context === 'crowded' ? 'Isel rows round one island after another. It is slow going.' : 'Isel rows east over open water.',
      draw_coast: p.island ? `Isel writes a name, ${p.island}. ${BORN[p.island]}` : 'Isel names another island, and the sea has a little less room.',
      read_atlas: 'Isel follows her grandmother’s atlas, from one known island to the next.',
      enter_fog: !p.through ? 'The fog turns her round. Every direction looks like east.'
        : p.context === 'past' ? 'The fog closes behind her, and opens further on.' : 'Isel tries the fog. It is thin here, and leads nowhere much.',
      follow_entry: p.again ? 'Isel follows the entry again. It is still dated tomorrow.' : 'Isel follows the entry dated tomorrow. It is quick, and it cannot be true.',
      leave_blank: p.context === 'blurring' ? 'Isel puts the quill down and leaves the page blank. The sea finds its edges again.' : 'Isel leaves the page blank. The sea keeps still.',
    }[p.action];
    if (!p.became) return did;
    const real = `${did} She is sure of it now, so it is real: ${REAL[p.action][p.became.sign > 0 ? 0 : 1]}.`;
    return p.became.clash ? `${real} She was just as sure of the opposite, and the sea blurs.` : real;
  },

  svg: `
  <rect width="640" height="480" fill="#f0b98a"/><circle cx="330" cy="196" r="46" fill="#ffe1a8"/>
  <g id="far"><g id="light" class="slow" opacity=".1"><path d="M-12 0L-8-64H8L12 0Z" fill="#fff3d6" stroke="#17131c" stroke-width="4"/><path d="M-10-26H10L11-10H-11Z" fill="#e2231a"/><rect x="-10" y="-80" width="20" height="16" fill="#ffb02e" stroke="#17131c" stroke-width="4"/><path d="M-10-74L-90-90V-54Z" fill="#ffe9a0" opacity=".6"/></g><g id="isles"></g></g>
  <rect y="198" width="640" height="282" fill="#2f6f8f"/><path d="M0 226q20-8 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0" fill="none" stroke="#5b9ab5" stroke-width="3"/>
  <g id="real" pointer-events="none"></g>
  <rect width="640" height="28" fill="#17131c"/><g id="bulbs"></g>
  <g data-tap="boat" role="button" tabindex="0" aria-label="Boat"><path d="M28 300H134L116 330H46Z" fill="#8a4a2c" stroke="#17131c" stroke-width="4"/><path d="M80 300V244L116 288H80" fill="#fff3d6" stroke="#17131c" stroke-width="4"/><circle class="hit" cx="80" cy="296" r="50"/></g>
  <path d="M150 318H274V366H150Z" fill="#6b4a33" stroke="#17131c" stroke-width="4"/><path d="M150 334H274" stroke="#17131c" stroke-width="2"/>
  <g id="hero" class="move">
    <path d="M-20 32h40l12 60h-64z" fill="#2c5a7a" stroke="#17131c" stroke-width="4"/><path d="M-24 38q24 16 48 0l4 12q-28 16-56 0z" fill="#ffb02e" stroke="#17131c" stroke-width="3"/>
    <circle r="42" fill="#fff" stroke="#17131c" stroke-width="4"/>
    <g id="iris" class="move"><circle r="18" fill="#c0702f"/><circle r="8" fill="#17131c"/></g>
    <clipPath id="ball"><circle r="42"/></clipPath><g clip-path="url(#ball)"><rect id="lid" class="move" x="-44" y="-130" width="88" height="88" fill="#b97f58" stroke="#17131c" stroke-width="4"/></g>
    <path d="M-40-18Q-46-58 0-54T40-18Q0-40-40-18Z" fill="#5a2f1c" stroke="#17131c" stroke-width="3"/>
  </g>
  <g data-tap="fog" role="button" tabindex="0" aria-label="Fog"><g id="mist" class="slow" fill="#e9eef2"><circle cx="522" cy="246" r="30"/><circle cx="560" cy="226" r="38"/><circle cx="604" cy="242" r="34"/><circle cx="564" cy="262" r="32"/><circle cx="632" cy="262" r="28"/></g><circle class="hit" cx="562" cy="236" r="50"/></g>
  <rect y="362" width="640" height="118" fill="#5a3328"/><path d="M0 362H640" stroke="#17131c" stroke-width="4"/>
  <g data-tap="quill" role="button" tabindex="0" aria-label="Quill"><path d="M58 456Q66 396 112 382Q112 424 66 446Z" fill="#fff3d6" stroke="#17131c" stroke-width="4"/><path d="M50 466L104 392" stroke="#17131c" stroke-width="3"/><circle class="hit" cx="80" cy="420" r="50"/></g>
  <g data-tap="atlas" role="button" tabindex="0" aria-label="Atlas"><path d="M190 388h92v66h-92z" fill="#3f7d58" stroke="#17131c" stroke-width="4"/><path d="M198 394h36v54h-36zM238 394h36v54h-36z" fill="#fff3d6"/><path d="M204 416q10-14 22 0t-4 18-18-18M246 408q12 4 20 0t-2 20-18 6 0-26" fill="none" stroke="#2f6f8f" stroke-width="3"/><circle class="hit" cx="236" cy="420" r="50"/></g>
  <g data-tap="entry" role="button" tabindex="0" aria-label="Tomorrow's entry"><path d="M362 386h68v70h-68z" fill="#ffd27a" stroke="#17131c" stroke-width="4"/><path d="M362 404h68" stroke="#e2231a" stroke-width="6"/><path d="M374 420h44M374 432h44M374 444h26" stroke="#5b4a55" stroke-width="3"/><circle class="hit" cx="396" cy="420" r="50"/></g>
  <g data-tap="page" role="button" tabindex="0" aria-label="Blank page"><path d="M520 382l10 6 10-6 10 6 10-6 10 6 14-6v76h-64z" fill="#fffaf0" stroke="#17131c" stroke-width="4"/><circle class="hit" cx="552" cy="420" r="50"/></g>
  <g id="bubble" class="fade" opacity="0" pointer-events="none"><g id="bubblesize"><circle r="33" fill="#fff3d6" stroke="#17131c" stroke-width="4"/><circle cx="18" cy="40" r="7" fill="#fff3d6"/><circle cx="26" cy="55" r="4" fill="#fff3d6"/><text id="thought" y="12" text-anchor="middle" font-size="34" fill="#17131c">?</text></g></g>
  <g id="fx" pointer-events="none"></g>
`,
};

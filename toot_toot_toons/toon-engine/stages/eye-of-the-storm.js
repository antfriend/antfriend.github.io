// How The Eye of the Storm looks and speaks. The rules are in scenes/eye-of-the-storm.mjs.
// The crew, the lighthouse, the storm and the eye in the deep come from the film, SHANTY.
import scene from '../scenes/eye-of-the-storm.mjs';

const AT = { storm: [96, 104], sails: [320, 112], lighthouse: [556, 116], port: [130, 282], iris: [320, 270], starboard: [510, 282], deep: [320, 424] };
const ICON = { steer_light: '💡', reef_sails: '⛵', steer_eye: '🌀', follow_deep: '👁', call: '📣' };
const NOUN = { steer_light: 'the lighthouse', reef_sails: 'the sails', steer_eye: 'the storm’s eye', follow_deep: 'the deep' };
export const NAME = { iris: 'Captain Iris', port: 'Port', starboard: 'Starboard' };

// One eyeball of the crew. `iris` and `lid` are moved by the stage; tapping the sailor asks them to speak up.
export const sailor = (id, body, eye, hat, tapped = true, badges = '') => `
  <g id="hero-${id}" class="move"${tapped ? ` data-tap="${id}" role="button" tabindex="0" aria-label="${NAME[id]}"` : ''}>
    <path d="M-18 30h36l10 52h-56z" fill="${body}" stroke="#17131c" stroke-width="4"/>
    <circle r="40" fill="#fff" stroke="#17131c" stroke-width="4"/>
    <g id="iris-${id}" class="move"><circle r="17" fill="${eye}"/><circle r="8" fill="#17131c"/></g>
    <g clip-path="url(#ball)"><rect id="lid-${id}" class="move" x="-42" y="-128" width="84" height="88" fill="#c98b6b" stroke="#17131c" stroke-width="4"/></g>
    ${hat}${badges}${tapped ? '<circle class="hit" r="50"/>' : ''}
  </g>`;
export const bandana = c => `<path d="M-39-12Q-34-46 0-46T39-12Q0-34-39-12Z" fill="${c}" stroke="#17131c" stroke-width="3"/><path d="M36-18l16-6-4 14z" fill="${c}" stroke="#17131c" stroke-width="3"/>`;

export const cap = '<path d="M-44-20Q-50-46-30-50Q0-74 30-50Q50-46 44-20Q0-40-44-20Z" fill="#2b3a6a" stroke="#17131c" stroke-width="4"/><circle cy="-46" r="6" fill="#ffb02e"/>';
export const wheel = '<path d="M-34 0H34M0-34V34M-24-24L24 24M24-24L-24 24" stroke="#17131c" stroke-width="8" stroke-linecap="round"/><path d="M-32 0H32M0-32V32M-23-23L23 23M23-23L-23 23" stroke="#ffb02e" stroke-width="4" stroke-linecap="round"/><circle r="22" fill="none" stroke="#17131c" stroke-width="11"/><circle r="22" fill="none" stroke="#ffb02e" stroke-width="6"/>';

export default {
  scene, minds: 'the crew’s minds', song: '../../sounds/shanty.MP3',
  crew: { iris: { at: AT.iris, name: NAME.iris, he: 'the captain' }, port: { at: AT.port, name: NAME.port, he: 'Port' }, starboard: { at: AT.starboard, name: NAME.starboard, he: 'Starboard' } },
  title: 'The Eye of the Storm', place: 'A small ship in a big storm',
  intro: ['Three at one wheel', 'Captain Iris watches the lighthouse, Port watches the waves and Starboard watches the stars. They take turns to steer, and each says what they think.'],
  opening: 'The wind gets up. The captain takes the wheel first.',
  again: ['Another storm', 'Same storm again'], once: 'storm',
  learned: ['All three know what they learned out there.', 'Not all of them are sure what they learned.'],
  things: {
    lighthouse: { name: 'the lighthouse', icon: '💡' }, sails: { name: 'the sails', icon: '⛵' }, storm: { name: 'the storm’s eye', icon: '🌀' },
    deep: { name: 'the eye in the deep', icon: '👁' }, iris: { name: 'the captain', icon: '📣' }, port: { name: 'Port', icon: '📣' }, starboard: { name: 'Starboard', icon: '📣' },
  },
  expects: { steer_light: 'Steering for the lighthouse', reef_sails: 'Taking in sail', steer_eye: 'Making for the storm’s eye', follow_deep: 'Following the deep', call: 'Calling out' },
  when: { together: ', crew agreed', apart: ', crew at odds' },
  endings: {
    lighthouse: { name: 'Home', color: 'var(--dance)', title: 'Home by the lighthouse', text: 'The light opens its eye, and there is the harbor. All three say they knew the way. For once they are nearly right.' },
    split_crew: { name: 'Split crew', color: 'var(--smoke)', title: 'A split crew', text: 'Three headings, one wheel, and nobody listening. The ship goes round and round until somebody says sorry.' },
    shelter: { name: 'Shelter', color: 'var(--friend)', title: 'Sheltering in the storm’s eye', text: 'The ship can take no more tonight. In the middle of the storm it is quite still, and the storm looks down at them and lets them stay.' },
  },

  where: t => AT[t],

  draw(s, { $, move }) {
    const w = s.world, near = w.home / 100;
    move('light', 556, 176, `scale(${.5 + near * .55})`); $('beam').style.opacity = .12 + near * .6;
    [...$('tears').children].forEach((t, i) => { t.style.opacity = w.damage > 15 + i * 17 ? 1 : 0; });
    $('gloom').style.opacity = w.damage / 230;
    move('flame', 225, 262, `scale(${.25 + w.accord / 80})`);                      // the crew's lantern burns as they agree
  },

  perform(p, s, { go, fx, look }) {
    const [x, y] = AT[p.learner], did = scene.learners[p.learner].actions[p.action].tap;
    if (did !== p.learner) go(AT[did], p.learner, .14);
    for (const id of Object.keys(scene.learners)) if (id !== p.learner) look(p.learner, id);   // they turn to whoever speaks
    if (p.action === 'call') fx(`<circle class="ring" cx="${x}" cy="${y}"/>`, 700);
    if (!p.said) return;
    const key = p.said.key.split('|')[0], good = s.learners[p.learner].beliefs[p.said.key].eff > 0;
    fx(`<g class="say${p.action === 'call' ? ' town' : ''}"><rect x="${x + 22}" y="${y - 88}" width="84" height="38" rx="12"/><text x="${x + 64}" y="${y - 62}" text-anchor="middle">${ICON[key]} ${good ? 'yes' : 'no'}</text></g>`, 2600);
  },
  // The wheel goes to whoever is next.
  rest(s, { move }) { const id = Object.keys(scene.learners)[s.turn % 3]; move('helm', AT[id][0], AT[id][1] + 66); },

  tell(p) {
    const n = NAME[p.learner], veer = p.veered ? ' The ship swings round, and there is grumbling.' : '';
    if (p.action === 'call') return p.said ? `${n} calls out: “Trust me about ${NOUN[p.said.key.split('|')[0]]}!” They all pull a little closer.` : `${n} calls out, with nothing to say yet. It helps to hear a voice.`;
    return {
      steer_light: p.context === 'together' ? `${n} steers for the lighthouse, and everybody hauls together.` : `${n} steers for the lighthouse, but the crew are not pulling together.`,
      reef_sails: `${n} takes in sail, and the ship rides easier.`,
      steer_eye: `${n} makes for the storm’s eye. It is calmer there, and further from home.`,
      follow_deep: `${n} follows the eye in the deep. It leads on, and the others do not like it.`,
    }[p.action] + veer;
  },

  svg: `
  <clipPath id="ball"><circle r="40"/></clipPath>
  <rect width="640" height="480" fill="#33415f"/><path d="M0 28H640V150Q520 90 400 150T160 150T0 140Z" fill="#26304a"/>
  <g fill="#fff3d6"><circle cx="420" cy="52" r="3"/><circle cx="462" cy="86" r="2"/><circle cx="214" cy="56" r="3"/><circle cx="628" cy="60" r="2"/></g>
  <g data-tap="storm" role="button" tabindex="0" aria-label="The storm's eye"><path d="M30 126Q8 92 46 78Q54 42 94 50Q136 36 148 76Q184 88 166 126Q138 156 98 148Q56 158 30 126Z" fill="#6d7894" stroke="#17131c" stroke-width="4"/><path d="M62 104Q96 72 132 104Q96 136 62 104Z" fill="#fff" stroke="#17131c" stroke-width="4"/><circle cx="97" cy="104" r="13" fill="#9b6bd6"/><circle cx="97" cy="104" r="6" fill="#17131c"/><path d="M58 88l34 6M138 86l-32 8" stroke="#17131c" stroke-width="5" stroke-linecap="round"/><circle class="hit" cx="96" cy="104" r="50"/></g>
  <path d="M0 190q20-14 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0V480H0Z" fill="#24506e"/>
  <g data-tap="lighthouse" role="button" tabindex="0" aria-label="Lighthouse"><g id="light" class="slow"><path id="beam" class="slow" d="M0-88L-330-150V-10Z" fill="#ffe9a0" opacity=".12" pointer-events="none"/><path d="M-20 20L-14-70H14L20 20Z" fill="#fff3d6" stroke="#17131c" stroke-width="4"/><path d="M-17-20H17L19 0H-19Z" fill="#e2231a"/><circle cy="-88" r="22" fill="#fff" stroke="#17131c" stroke-width="4"/><circle cy="-88" r="10" fill="#ffb02e"/><circle cy="-88" r="5" fill="#17131c"/><path d="M-26-108L0-128L26-108Z" fill="#e2231a" stroke="#17131c" stroke-width="4"/></g><circle class="hit" cx="556" cy="116" r="50"/></g>
  <g data-tap="sails" role="button" tabindex="0" aria-label="Sails"><path d="M320 44V340" stroke="#17131c" stroke-width="10"/><path d="M236 62Q320 80 404 62Q386 118 404 176Q320 194 236 176Q254 118 236 62Z" fill="#fff3d6" stroke="#17131c" stroke-width="4"/>
    <g id="tears" fill="#33415f" stroke="#17131c" stroke-width="2"><path class="fade" d="M270 84l12 22-16-6z"/><path class="fade" d="M366 80l-10 26 16-10z"/><path class="fade" d="M262 144l22 6-14 12z"/><path class="fade" d="M378 140l-24 4 14 14z"/><path class="fade" d="M314 152l14 24-24-6z"/></g><circle class="hit" cx="320" cy="112" r="50"/></g>
  <path d="M20 326H620L560 402H80Z" fill="#8a4a2c" stroke="#17131c" stroke-width="5"/><path d="M36 346H604M52 366H588" stroke="#5a2f1c" stroke-width="3"/>
  <g pointer-events="none"><path d="M225 218V236" stroke="#17131c" stroke-width="4"/><rect x="207" y="236" width="36" height="46" rx="8" fill="#17131c"/><g id="flame" class="slow"><path d="M0-20Q16 0 0 14Q-16 0 0-20Z" fill="#ffb02e"/></g><path d="M225 282V326" stroke="#17131c" stroke-width="6"/></g>
  ${sailor('port', '#e2574c', '#d03a30', bandana('#e2231a'))}${sailor('starboard', '#3f9d68', '#2f9d58', bandana('#2f9d58'))}
  ${sailor('iris', '#2b3a6a', '#d98a2b', cap)}
  <g pointer-events="none"><g id="helm" class="move">${wheel}</g></g>
  <path d="M0 384q20-12 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0V480H0Z" fill="#17384f"/>
  <g data-tap="deep" role="button" tabindex="0" aria-label="The eye in the deep"><path d="M236 430Q320 360 404 430Q320 490 236 430Z" fill="#dff3ff" stroke="#17131c" stroke-width="4"/><circle cx="320" cy="428" r="24" fill="#2e7fc0"/><circle cx="320" cy="428" r="11" fill="#17131c"/><circle class="hit" cx="320" cy="424" r="50"/></g>
  <rect id="gloom" class="slow" y="28" width="640" height="452" fill="#0b0710" opacity="0" pointer-events="none"/>
  <rect width="640" height="28" fill="#17131c"/><g id="bulbs"></g>
  <g id="bubble" class="fade" opacity="0" pointer-events="none"><g id="bubblesize"><circle r="33" fill="#fff3d6" stroke="#17131c" stroke-width="4"/><circle cx="18" cy="40" r="7" fill="#fff3d6"/><circle cx="26" cy="55" r="4" fill="#fff3d6"/><text id="thought" y="12" text-anchor="middle" font-size="34" fill="#17131c">?</text></g></g>
  <g id="fx" pointer-events="none"></g>
`,
};

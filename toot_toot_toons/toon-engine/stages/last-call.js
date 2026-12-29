// How Last Call at the Blink looks and speaks. The rules are in scenes/last-call.mjs.
import scene from '../scenes/last-call.mjs';

const HERO = [250, 280];
const velvetX = s => 500 - s.world.warmth * 1.5;
const smokeAt = s => { const g = s.world.grip / 100; return [570 + (velvetX(s) + 60 - 570) * g, 90 + 90 * g]; };
const DID = { sing: 'sang', offer_rose: 'offered the rose', turn_lamp: 'turned to the lamp', open_door: 'went to the door',
  open_umbrella: 'tried the umbrella', greet_smoke: 'spoke to the smoke' };

export default {
  scene, hero: HERO, name: 'Lash', he: 'he', song: '../../sounds/lounge.MP3',
  title: 'Last Call at the Blink', place: 'The Blink, a night club',
  intro: ['One dance before closing', 'Lash is a crooner at the Blink. Tonight he wants to dance with Velvet, and the smoke wants her too.'],
  opening: 'Last call at the Blink. Lash straightens his tie.',
  again: ['Another night', 'Same night again'], once: 'night',
  learned: ['Lash knows what he learned tonight.', 'Lash is not sure how it happened.'],
  things: {   // what a tap points at: its name, and how it looks in a thought
    velvet: { name: 'Velvet', icon: '👁' }, rose: { name: 'the rose', icon: '🌹' }, lamp: { name: 'the lamp', icon: '💡' },
    door: { name: 'the door', icon: '🚪' }, umbrella: { name: 'the umbrella', icon: '☂' }, smoke: { name: 'the smoke', icon: '💨' },
  },
  expects: { sing: 'Singing', offer_rose: 'The rose', turn_lamp: 'The lamp', open_door: 'The door',
    open_umbrella: 'The umbrella', greet_smoke: 'Greeting the smoke' },
  when: { 'lamp-low': ', lamp low', 'lamp-bright': ', lamp bright', 'door-open': ', door open', 'door-shut': ', door shut' },
  endings: {
    umbrella_dance: { name: 'The dance', color: 'var(--dance)', title: 'They dance', text: 'Velvet takes his hand, and they dance under one umbrella.' },
    smoke_takes_her: { name: 'The smoke', color: 'var(--smoke)', title: 'The smoke takes her', text: 'The smoke closes round Velvet, and the chair is empty again.' },
    befriend_smoke: { name: 'A friend', color: 'var(--friend)', title: 'The smoke joins the band', text: 'It only wanted to be asked. Lash has a new friend, and the band has a fog machine.' },
  },

  where: (t, s) => ({ velvet: [velvetX(s), 290], smoke: smokeAt(s), rose: [330, 424], lamp: [215, 88], door: [66, 262], umbrella: [160, 366] })[t],

  draw(s, { $, move }) {
    const w = s.world, friend = Math.min(1, w.kinship / 42), [sx, sy] = smokeAt(s);
    move('velvet', velvetX(s), 290); move('smoke', sx, sy, `scale(${1 + w.grip / 500})`);
    move('wisps', velvetX(s), 250, `scale(${.6 + w.grip / 130})`); $('wisps').style.opacity = w.grip / 130;
    $('puff').style.fill = $('wisps').style.fill = `color-mix(in srgb, var(--friend) ${Math.round(friend * 100)}%, var(--smoke))`;
    $('mouth').setAttribute('d', w.kinship >= 13 ? 'M-10 12q10 12 20 0' : 'M-10 16q10-8 20 0');
    $('panel').style.transformOrigin = '20px 0'; $('panel').style.transform = w.doorOpen ? 'scaleX(.18)' : '';
    $('rain').style.opacity = w.doorOpen ? 1 : 0;
    $('dim').style.opacity = w.lampLow ? .38 : 0; $('cone').style.opacity = w.lampLow ? .14 : .3;
    $('bulb').style.fill = w.lampLow ? '#ff9a3c' : '#fff6c8';
  },

  perform(p, s, { $, move, go, fx }) {
    if (p.action === 'sing') fx('<text class="note" x="290" y="250">♪</text><text class="note" x="300" y="290">♫</text>', 1500);
    else go(this.where(scene.learners.lash.actions[p.action].tap, s));
    if (p.action === 'offer_rose') move('rose', velvetX(s) - 330 - 70, -100);
    if (p.action === 'open_umbrella') {
      $('brolly').setAttribute('d', 'M160 312q-62 4-66 56h132q-4-52-66-56Z');
      move('umbrella', p.context === 'door-open' ? velvetX(s) - 160 : 40, p.context === 'door-open' ? -120 : -60);
    }
  },
  rest(s, { $, move }) { move('rose', 0, 0); move('umbrella', 0, 0); $('brolly').setAttribute('d', 'M160 312l-13 76h26Z'); },

  tell(p) {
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
  },

  svg: `
  <rect width="640" height="480" fill="#3a2350"/><rect y="372" width="640" height="108" fill="#5a3328"/>
  <g id="bulbs"></g>
  <g data-tap="door" role="button" tabindex="0" aria-label="Door">
    <rect x="20" y="150" width="92" height="224" fill="#27466e"/>
    <g id="rain" class="fade" stroke="#a9d2ff" stroke-width="3" opacity="0"><path d="M36 170l-8 26M62 166l-8 26M88 172l-8 26M46 222l-8 26M76 226l-8 26M102 218l-8 26M36 280l-8 26M66 286l-8 26M94 278l-8 26M50 332l-8 26M82 334l-8 26"/></g>
    <g id="panel" class="move"><rect x="20" y="150" width="92" height="224" fill="#8a4a2c" stroke="#17131c" stroke-width="4"/><circle cx="98" cy="266" r="6" fill="#ffb02e"/></g>
    <circle class="hit" cx="66" cy="262" r="50"/>
  </g>
  <path id="cone" class="slow" d="M215 100L90 480H400Z" fill="#ffe9a0" opacity=".3" pointer-events="none"/>
  <g id="velvet" class="slow"><g data-tap="velvet" role="button" tabindex="0" aria-label="Velvet">
    <path d="M0 26L-40 100H40Z" fill="#c2185b" stroke="#17131c" stroke-width="4"/>
    <path d="M-30-26l-16-14M-14-38l-8-18M8-40l2-20M26-30l14-16" stroke="#17131c" stroke-width="5" stroke-linecap="round"/>
    <circle r="42" fill="#fff" stroke="#17131c" stroke-width="4"/><circle cx="-14" r="18" fill="#7a3fb0"/><circle cx="-18" r="8" fill="#17131c"/>
    <circle class="hit" r="50"/>
  </g></g>
  <g id="hero" class="move">
    <rect x="-22" y="34" width="44" height="60" rx="8" fill="#17131c"/><path d="M0 48l-22-11v22zM0 48l22-11v22z" fill="#e2231a"/>
    <circle r="42" fill="#fff" stroke="#17131c" stroke-width="4"/>
    <g id="iris" class="move"><circle r="18" fill="#2f7fc1"/><circle r="8" fill="#17131c"/></g>
    <clipPath id="ball"><circle r="42"/></clipPath><g clip-path="url(#ball)"><rect id="lid" class="move" x="-44" y="-130" width="88" height="88" fill="#e8b48a" stroke="#17131c" stroke-width="4"/></g>
  </g>
  <g id="bubble" class="fade" opacity="0" pointer-events="none"><g id="bubblesize"><circle r="33" fill="#fff3d6" stroke="#17131c" stroke-width="4"/><circle cx="18" cy="40" r="7" fill="#fff3d6"/><circle cx="26" cy="55" r="4" fill="#fff3d6"/><text id="thought" y="12" text-anchor="middle" font-size="34">?</text></g></g>
  <rect id="dim" class="slow" width="640" height="480" fill="#0a0618" opacity="0" pointer-events="none"/>
  <g data-tap="lamp" role="button" tabindex="0" aria-label="Lamp">
    <path d="M215 0V62" stroke="#17131c" stroke-width="5"/><path d="M190 62H240L262 104H168Z" fill="#d1542f" stroke="#17131c" stroke-width="4"/>
    <circle id="bulb" class="slow" cx="215" cy="110" r="13" fill="#fff6c8"/><circle class="hit" cx="215" cy="88" r="50"/>
  </g>
  <g data-tap="umbrella" role="button" tabindex="0" aria-label="Umbrella">
    <g id="umbrella" class="move"><path d="M160 330v82q0 12 12 10" fill="none" stroke="#fff3d6" stroke-width="5"/><path id="brolly" d="M160 312l-13 76h26Z" fill="#2a9d8f" stroke="#17131c" stroke-width="4"/></g>
    <circle class="hit" cx="160" cy="366" r="50"/>
  </g>
  <g data-tap="rose" role="button" tabindex="0" aria-label="Rose">
    <ellipse cx="330" cy="454" rx="54" ry="14" fill="#17131c"/>
    <g id="rose" class="move"><path d="M330 418v34M330 436l14-9" stroke="#4fc07a" stroke-width="5"/><circle cx="330" cy="408" r="16" fill="#e2231a" stroke="#17131c" stroke-width="4"/><path d="M323 408q7-9 14 0q-7 8-9 0" fill="none" stroke="#ffb0a8" stroke-width="3"/></g>
    <circle class="hit" cx="330" cy="424" r="50"/>
  </g>
  <g id="wisps" class="slow" fill="#9b6bd6" pointer-events="none"><circle cx="-26" cy="4" r="30"/><circle cx="22" cy="24" r="34"/><circle cx="-12" cy="54" r="30"/><circle cx="26" cy="78" r="24"/></g>
  <g id="smoke" class="slow"><g data-tap="smoke" role="button" tabindex="0" aria-label="Smoke">
    <g id="puff" class="slow" fill="#9b6bd6"><circle cx="-24" cy="6" r="28"/><circle cx="22" cy="8" r="30"/><circle cx="0" cy="-16" r="30"/></g>
    <circle cx="-12" cy="-6" r="7" fill="#fff"/><circle cx="14" cy="-6" r="7" fill="#fff"/><circle cx="-13" cy="-5" r="3" fill="#17131c"/><circle cx="13" cy="-5" r="3" fill="#17131c"/>
    <path id="mouth" d="M-10 16q10-8 20 0" fill="none" stroke="#17131c" stroke-width="4" stroke-linecap="round"/><circle class="hit" r="50"/>
  </g></g>
  <g id="fx" pointer-events="none"></g>
`,
};

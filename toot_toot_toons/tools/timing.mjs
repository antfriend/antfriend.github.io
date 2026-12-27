// When things happen in the opening and the ending, in seconds: the drawings (bumpers.mjs) and the
// sounds (sounds.mjs) are both made to these, so a change here means running both.
export const INTRO = {
  D:10,
  arm:[.35, 1.45],              // the arm swings in
  drop:1.55,                    // the needle lands
  t:[2.15, 2.7, 3.25],          // T! T! T!  one line of the title on each
  sh:[3.75, 3.98, 4.21],        // Sh sh shhh
  wind:4.75, pop:6.05,          // the crank winds the label up, and it springs
  toots:[7.1, 7.6], toons:8.1,  // Toot! Toot! Toons!
  iris:9.55,                    // the picture closes
};
export const OUTRO = {
  D:7.6,
  says:.7, toots:1.5,           // That's all, Toots!
  fold:3.3,                     // the eye goes back into the label
  lift:4.35,                    // the arm lifts and the record runs down
  wink:6.15, shut:6.7,          // the label winks, and the picture closes
};

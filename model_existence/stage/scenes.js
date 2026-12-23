/* model_existence/stage/scenes.js — every story's scenes, by book slug.

   A book's entry: its tokens (the special items, for `c.has` and
   `c.all`), the proscenium's trim colour, and a scene function for each
   step id. A scene function takes the reader's context ({ has, all,
   held }) and returns { set, mood, cls, back, body, over }: the backcloth
   (a piece of art), the light (day, dawn, dusk, night, storm, candle,
   fog), classes on the stage, and the layers in front of the backcloth,
   under the light and over it. A book may bring its own frame (the
   essay's loom) and a `top` layer over it, and read the page's data from
   the context (`c.data`, for the step `c.stepId`). */

import { hollowFord } from "./scenes/hf.js";
import { tootle_ } from "./scenes/tt.js";
import { mapmaker } from "./scenes/ms.js";
import { weavers } from "./scenes/tw.js";
import { essay } from "./scenes/essay.js";
import { blueprint } from "./scenes/bp.js";

export const SCENES = {
  "hollow-ford": hollowFord,
  tootle: tootle_,
  mapmaker,
  weavers,
  essay,
  blueprint,
};

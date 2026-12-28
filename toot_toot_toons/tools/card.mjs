// The picture a shared link shows, art/card.jpg: the title as the opening leaves it, with somebody from
// every toon standing round it. 1200 by 630, the size the sharing sites ask for. The title is kept to the
// middle, because some of them cut the picture square.
//
//   node tools/card.mjs [browser]     Edge or Chrome, by its path; and ffmpeg, on the PATH
import fs from "node:fs"; import os from "node:os"; import path from "node:path"; import { execFileSync } from "node:child_process"; import { fileURLToPath, pathToFileURL } from "node:url";
import { eye, frame } from "../../personal_grimoire/tools/stage.mjs"; import { CAST as LOUNGE } from "../../personal_grimoire/tools/lounge_stage.mjs"; import { CAST as SHANTY } from "../../personal_grimoire/tools/shanty_stage.mjs"; import { CAST as WEAVE } from "../../personal_grimoire/tools/weave_stage.mjs"; import { drawShot, SHOTS } from "./bumpers.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url)), OUT = path.join(HERE, "..", "art", "card.jpg"), ART = path.join(HERE, "..", "..", "model_existence", "stage", "art"), W = 1200, H = 630;
const BROWSER = [process.argv[2], "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", "C:/Program Files/Google/Chrome/Application/chrome.exe", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/usr/bin/google-chrome", "/usr/bin/chromium"].find(b => b && fs.existsSync(b));
if (!BROWSER){ console.error("no browser found: node tools/card.mjs <path to Edge or Chrome>"); process.exit(1); }

const held = (svg, s) => svg.replace(/<\/svg>\s*$/, `<style>:root{--at:-${s}s;--play:paused}</style></svg>`);
const eyeball = (cast, who, pose, r = 78) => held(frame({ label:who, D:4, bars:false, draw:() => eye(who, 320, 190, r, [[0, pose]], { blinks:[] }) }, 0, cast, "tools/card.mjs"), 1);
const still = f => fs.readFileSync(path.join(ART, f), "utf8");
// [drawing, middle, feet, height], back to front, in the card's own pixels
const PLACES = [
  [eyeball(LOUNGE, "LASH", { look:[.5, -.1], lid:.2, low:.2, arms:[30, -40] }), 1085, 372, 385],
  [eyeball(LOUNGE, "VELVET", { look:[-.8, 0], lid:.4, low:.15, blush:1 }), 1100, 640, 390],
  [eyeball(SHANTY, "IRIS", { look:[.7, -.1], mood:12, lid:.12, arms:[30, -55] }), 140, 432, 480],
  [eyeball(WEAVE, "STAR", { look:[.4, .2], lid:.08, low:.5, mood:-9, blush:1 }, 56), 340, 192, 200],
  [still("tw/wren.svg"), 60, 618, 215], [still("tt/tootle.svg"), 175, 622, 205], [still("ms/isel.svg"), 285, 618, 215], [still("hf/mara.svg"), 950, 618, 215],
];

const dir = fs.mkdtempSync(path.join(os.tmpdir(), "toons-card-")), page = path.join(dir, "card.html"), png = path.join(dir, "card.png");
try {
  fs.writeFileSync(path.join(dir, "title.svg"), held(drawShot(SHOTS.find(s => s.file === "intro")), 7));
  const imgs = PLACES.map(([svg, x, feet, h], i) => { fs.writeFileSync(path.join(dir, i + ".svg"), svg); return `<img src="${i}.svg" style="left:${x}px;top:${feet - h}px;height:${h}px">`; }).join("");
  fs.writeFileSync(page, `<!doctype html><meta charset="utf-8"><style>body{margin:0;overflow:hidden;background:#17131c}img{position:absolute;transform:translateX(-50%);filter:drop-shadow(0 6px 5px #0007)}#title{inset:0;width:${W}px;height:${H}px;object-fit:cover;transform:none;filter:none}</style><img id="title" src="title.svg">${imgs}`);
  // drawn at twice the size and brought down, for clean edges
  execFileSync(BROWSER, ["--headless", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=2", "--user-data-dir=" + path.join(dir, "profile"), `--window-size=${W},${H}`, "--virtual-time-budget=5000", "--screenshot=" + png, pathToFileURL(page).href], { stdio:"ignore" });
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", png, "-vf", `scale=${W}:${H}:flags=lanczos`, "-q:v", "3", "-update", "1", "-frames:v", "1", OUT], { stdio:"inherit" });
  console.log("card.jpg  " + Math.round(fs.statSync(OUT).size / 1024) + " KB");
} finally { try { fs.rmSync(dir, { recursive:true, force:true, maxRetries:5, retryDelay:300 }); } catch (e){ /* the browser may still hold its profile */ } }

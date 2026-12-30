// The pictures of the games, art/game-<scene>.jpg: each game's own stage, as it stands before the first turn. The
// Eyequarium would only show five eggs then, so it is shown as it may look later, in a tank that one of the bots raised.
//
//   node tools/game-stills.mjs [browser] [scene]     Edge or Chrome, by its path (or "-"); and ffmpeg, on the PATH.
//                                                    With a scene, only that one
//
// With the Eyequarium's come art/eyequarium-card.jpg, the picture a shared link to its page shows, 1200 by
// 630 with the title over it, and art/eyequarium-icon.png for the home screen of a phone.
import fs from "node:fs"; import http from "node:http"; import os from "node:os"; import path from "node:path"; import { execFile, execFileSync } from "node:child_process"; import { promisify } from "node:util"; import { fileURLToPath, pathToFileURL } from "node:url";
import { GAMES, gameAt } from "../toons.js"; import { raise } from "../tests/tank-bots.mjs"; import { advance, awake, inTurn } from "../aquarium/sim.mjs"; import { wayOf } from "../aquarium/story.mjs";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", ".."), ART = path.join(ROOT, "toot_toot_toons", "art"), TYPES = { ".html":"text/html", ".css":"text/css", ".js":"text/javascript", ".mjs":"text/javascript" };
const BROWSER = [process.argv[2] === "-" ? "" : process.argv[2], "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", "C:/Program Files/Google/Chrome/Application/chrome.exe", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/usr/bin/google-chrome", "/usr/bin/chromium"].find(b => b && fs.existsSync(b));
if (!BROWSER){ console.error("no browser found: node tools/game-stills.mjs <path to Edge or Chrome>"); process.exit(1); }

// a morning in which all five are grown and awake, and nobody hides anybody
function tank(W = 730, H = 547.5, head = 55, feet = 45){
  let best = null, top = -1e9; for (let seed = 1; seed <= 24; seed++){
    const { s, done } = raise("friend", seed, { W, H }); if (!done) continue; const ways = new Set(s.eyes.map(wayOf)).size, gifts = new Set(s.eyes.flatMap(e => e.pages.map(p => p.kind))).size, end = s.t + 170;
    while (s.t < end){ advance(s, .2); const u = inTurn(s); if (u < 14 || u > 40 || !s.eyes.every(awake)) continue; let apart = 1e9, edge = 1e9; s.eyes.forEach((a, i) => { edge = Math.min(edge, a.x - 95, s.W - 95 - a.x, a.y - s.top - head, s.bed - feet - a.y); for (const b of s.eyes.slice(i + 1)) apart = Math.min(apart, Math.hypot(a.x - b.x, a.y - b.y)); });
      const score = Math.min(apart, 190) + Math.min(edge, 0) * 2 + 60 * ways + 12 * gifts; if (score > top){ top = score; best = JSON.stringify(s); } }
  }
  return best;
}

// the stage and nothing else: the page is served with this added to it
const keep = t => "<script>localStorage.setItem('eyequarium', " + JSON.stringify(t).replace(/</g, "\\u003c") + ")</script>", TITLE = `<style>body::after{content:"The Eyequarium";position:fixed;z-index:10;inset:52px 0 auto;text-align:center;font:700 128px/1 "Cooper Black","Rockwell Extra Bold",Rockwell,Georgia,serif;color:#fff3d6;-webkit-text-stroke:20px #17131c;paint-order:stroke fill;text-shadow:0 9px 0 #e2231a}</style>`;
const BARE = "<style>body{overflow:hidden}#veil,#panel,#stars,#fast{display:none!important}#house,#tank{position:fixed!important;inset:0;z-index:9;margin:0!important;border:0!important;border-radius:0!important;box-shadow:none!important}</style>", only = process.argv[3], kept = !only || only === "aquarium" ? keep(tank()) : "", title = !only || only === "aquarium" ? TITLE + keep(tank(1087, 571, 235, 60)) : "";
const server = http.createServer((q, r) => {
  const f = path.join(ROOT, decodeURIComponent(new URL(q.url, "http://x").pathname));
  if (!f.startsWith(ROOT + path.sep) || !fs.existsSync(f) || !fs.statSync(f).isFile()){ r.writeHead(404); return r.end(); }
  r.writeHead(200, { "content-type":TYPES[path.extname(f)] || "application/octet-stream" }); const bare = f.endsWith("play.html") || f.endsWith(path.join("aquarium", "index.html")); r.end(bare ? fs.readFileSync(f, "utf8").replace("</head>", BARE + (f.endsWith("play.html") ? "" : q.url.includes("card") ? title : kept) + "</head>") : fs.readFileSync(f));
});
await new Promise(r => server.listen(0, "127.0.0.1", r));
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "toons-games-"));
try {
  await Promise.all(GAMES.filter(g => !only || g.scene === only).map(async g => {
    const png = path.join(dir, g.scene + ".png"), out = path.join(ART, `game-${g.scene}.jpg`);
    await promisify(execFile)(BROWSER, ["--headless", "--disable-gpu", "--hide-scrollbars", "--user-data-dir=" + path.join(dir, g.scene), "--window-size=640,480", "--virtual-time-budget=4000", "--screenshot=" + png, `http://127.0.0.1:${server.address().port}/toot_toot_toons/${gameAt(g)}`]);
    execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", png, "-q:v", "4", "-update", "1", "-frames:v", "1", out], { stdio:"inherit" });
    console.log(path.basename(out) + "  " + Math.round(fs.statSync(out).size / 1024) + " KB");
  }));
  if (title){
    const shoot = (name, size, url) => { const png = path.join(dir, name + ".png"); return promisify(execFile)(BROWSER, ["--headless", "--disable-gpu", "--hide-scrollbars", "--user-data-dir=" + path.join(dir, name), "--window-size=" + size, "--virtual-time-budget=4000", "--screenshot=" + png, url]).then(() => png); }, make = (png, out, q = []) => { execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", png, ...q, "-update", "1", "-frames:v", "1", path.join(ART, out)], { stdio:"inherit" }); console.log(out + "  " + Math.round(fs.statSync(path.join(ART, out)).size / 1024) + " KB"); };
    make(await shoot("card", "1200,630", `http://127.0.0.1:${server.address().port}/toot_toot_toons/aquarium/index.html?card`), "eyequarium-card.jpg", ["-q:v", "3"]);
    const icon = path.join(dir, "icon.html"), svg = /rel="icon" href="data:image\/svg\+xml,([^"]+)"/.exec(fs.readFileSync(path.join(ROOT, "toot_toot_toons/aquarium/index.html"), "utf8"))[1]; fs.writeFileSync(icon, `<body style="margin:0;background:#1d3f66;overflow:hidden"><div style="width:440px;height:440px;margin:36px">${decodeURIComponent(svg)}</div>`); make(await shoot("icon", "512,512", pathToFileURL(icon).href), "eyequarium-icon.png", ["-vf", "scale=180:180:flags=lanczos"]);
  }
} finally { server.close(); try { fs.rmSync(dir, { recursive:true, force:true, maxRetries:5, retryDelay:300 }); } catch (e){ /* the browser may still hold its profile */ } }

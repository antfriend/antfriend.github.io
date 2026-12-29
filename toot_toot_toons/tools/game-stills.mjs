// The pictures of the games, art/game-<scene>.jpg: each game's own stage, as it stands before the first turn.
//
//   node tools/game-stills.mjs [browser]     Edge or Chrome, by its path; and ffmpeg, on the PATH
import fs from "node:fs"; import http from "node:http"; import os from "node:os"; import path from "node:path"; import { execFile, execFileSync } from "node:child_process"; import { promisify } from "node:util"; import { fileURLToPath } from "node:url";
import { GAMES } from "../toons.js";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", ".."), ART = path.join(ROOT, "toot_toot_toons", "art"), TYPES = { ".html":"text/html", ".js":"text/javascript", ".mjs":"text/javascript" };
const BROWSER = [process.argv[2], "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", "C:/Program Files/Google/Chrome/Application/chrome.exe", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/usr/bin/google-chrome", "/usr/bin/chromium"].find(b => b && fs.existsSync(b));
if (!BROWSER){ console.error("no browser found: node tools/game-stills.mjs <path to Edge or Chrome>"); process.exit(1); }

// the stage and nothing else: the page is served with this added to it
const BARE = "<style>body{overflow:hidden}#veil{display:none!important}#house{position:fixed;inset:0;z-index:9;border:0;border-radius:0;box-shadow:none}</style>";
const server = http.createServer((q, r) => {
  const f = path.join(ROOT, decodeURIComponent(new URL(q.url, "http://x").pathname));
  if (!f.startsWith(ROOT + path.sep) || !fs.existsSync(f) || !fs.statSync(f).isFile()){ r.writeHead(404); return r.end(); }
  r.writeHead(200, { "content-type":TYPES[path.extname(f)] || "application/octet-stream" }); r.end(f.endsWith("play.html") ? fs.readFileSync(f, "utf8").replace("</head>", BARE + "</head>") : fs.readFileSync(f));
});
await new Promise(r => server.listen(0, "127.0.0.1", r));
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "toons-games-"));
try {
  await Promise.all(GAMES.map(async g => {
    const png = path.join(dir, g.scene + ".png"), out = path.join(ART, `game-${g.scene}.jpg`);
    await promisify(execFile)(BROWSER, ["--headless", "--disable-gpu", "--hide-scrollbars", "--user-data-dir=" + path.join(dir, g.scene), "--window-size=640,480", "--virtual-time-budget=4000", "--screenshot=" + png, `http://127.0.0.1:${server.address().port}/toot_toot_toons/toon-engine/play.html?scene=${g.scene}`]);
    execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", png, "-q:v", "4", "-update", "1", "-frames:v", "1", out], { stdio:"inherit" });
    console.log(path.basename(out) + "  " + Math.round(fs.statSync(out).size / 1024) + " KB");
  }));
} finally { server.close(); try { fs.rmSync(dir, { recursive:true, force:true, maxRetries:5, retryDelay:300 }); } catch (e){ /* the browser may still hold its profile */ } }

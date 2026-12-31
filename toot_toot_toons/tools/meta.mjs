// What a shared link, a search engine and a language model are told about Toot Toot Toons, written from
// toons.js: the metadata, the plain list of toons and the games in index.html, the metadata of the Eyequarium's
// own page, and llms.txt.
//
//   node tools/meta.mjs            write them
//   node tools/meta.mjs --check    exit 1 if either differs from what this would write
import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
import { TOONS, GAMES, gameAt, gameStill, filmOf } from "../toons.js";

const HERE = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), read = f => fs.readFileSync(path.join(HERE, f), "utf8").replace(/\r\n?/g, "\n");
const SITE = "https://antfriend.github.io/", URL_ = SITE + "toot_toot_toons/", ORG = { "@id":SITE + "#org" };
const TITLE = "Toot Toot Toons: animated musical cartoons to play in your browser", SHORT = "Toot Toot Toons";
const ABOUT = "Free musical cartoons from Toot Toot Engineering: a lounge ballad, a sea shanty and a space opera acted by eyeballs, a sing-along Battle Hymn of the Republic, and four storybook tales where you can choose the way. Pick one and press play. Below them are small games: five eyeballs to raise in a clockwork aquarium, and scenes in which you point things out and the characters decide.";
const CARD = URL_ + "art/card.jpg", ALT = "Toot Toot Toons in fat cream letters round a red-eyed eyeball on orange rings, with the cast standing by: a sea captain, a crooner and a singer who are eyeballs, a star, a small robot, a mapmaker, a weaver and a census-taker.";
// The Eyequarium has a page of its own, so it has a card of its own. What five of them can become is not told here: that is for the player to find out
const TANK = { page:"aquarium/index.html", url:URL_ + "aquarium/", name:"The Eyequarium", title:"The Eyequarium: a virtual aquarium game with eyeballs", since:"2026-12-29",
  about:"Raise five eyeballs in a clockwork aquarium. What happens to them by day they dream at night, and it becomes their story. Free, in your browser.",
  card:URL_ + "art/eyequarium-card.jpg", alt:"The Eyequarium in fat cream letters over a clockwork aquarium with a brass sun, in which five eyeballs with colourful arms are swimming." };
const esc = s => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const at = t => URL_ + "?toon=" + t.slug, abs = f => new URL(f, URL_).href, home = g => abs(gameAt(g)).replace(/\/index\.html$/, "/"), mins = s => Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
const film = t => t.kind === "story" ? null : filmOf(read(t.store), t.scene, t.store, t.kind === "film");

function graph(){
  const toon = t => ({ "@type":"CreativeWork", "@id":at(t), name:t.title, url:at(t), description:t.about, abstract:t.note,
    genre:["Animation", "Musical cartoon", ...(t.kind === "story" ? ["Interactive story"] : [])], timeRequired:`PT${Math.floor(t.length / 60)}M${t.length % 60}S`,
    inLanguage:"en", isAccessibleForFree:true, creator:ORG, isPartOf:{ "@id":URL_ + "#page" },
    ...(t.kind !== "story" ? { audio:{ "@type":"AudioObject", name:t.scene, contentUrl:abs(film(t).sound), encodingFormat:"audio/mpeg" } } : { interactivityType:"mixed" }) });
  return { "@context":"https://schema.org", "@graph":[
    { "@type":"CollectionPage", "@id":URL_ + "#page", name:SHORT, headline:TITLE, url:URL_, description:ABOUT, inLanguage:"en", isAccessibleForFree:true, datePublished:"2026-12-27",
      image:{ "@type":"ImageObject", url:CARD, width:1200, height:630, caption:ALT }, isPartOf:{ "@id":SITE + "#site" }, publisher:ORG, creator:ORG, mainEntity:{ "@id":URL_ + "#toons" } },
    { "@type":"ItemList", "@id":URL_ + "#toons", name:"The toons", numberOfItems:TOONS.length, itemListElement:TOONS.map((t, i) => ({ "@type":"ListItem", position:i + 1, item:toon(t) })) },
    { "@type":"ItemList", "@id":URL_ + "#games", name:"The games", numberOfItems:GAMES.length, itemListElement:GAMES.map((g, i) => ({ "@type":"ListItem", position:i + 1, item:{ "@type":"VideoGame", "@id":home(g) + (g.page ? "#game" : ""), name:g.title, url:home(g), description:g.about, image:abs(gameStill(g)), inLanguage:"en", isAccessibleForFree:true, gamePlatform:"Web browser", creator:ORG, isPartOf:{ "@id":URL_ + "#page" } } })) },
    { "@type":"WebSite", "@id":SITE + "#site", name:"Toot Toot Engineering", url:SITE, publisher:ORG },
    { "@type":"Organization", "@id":SITE + "#org", name:"Toot Toot Engineering", url:SITE, sameAs:["https://github.com/antfriend"] },
  ] };
}
function meta(){
  const name = (k, v) => `<meta name="${k}" content="${esc(v)}">`, prop = (k, v) => `<meta property="${k}" content="${esc(v)}">`;
  return [`<title>${esc(TITLE)}</title>`, name("description", ABOUT), name("author", "Toot Toot Engineering"), name("robots", "index, follow, max-image-preview:large"), name("theme-color", "#2a0d0d"),
    `<link rel="canonical" href="${URL_}">`, `<link rel="alternate" type="text/plain" title="${SHORT}, in plain text for language models" href="llms.txt">`,
    prop("og:type", "website"), prop("og:site_name", "Toot Toot Engineering"), prop("og:locale", "en_US"), prop("og:title", SHORT), prop("og:description", ABOUT), prop("og:url", URL_),
    prop("og:image", CARD), prop("og:image:type", "image/jpeg"), prop("og:image:width", "1200"), prop("og:image:height", "630"), prop("og:image:alt", ALT),
    name("twitter:card", "summary_large_image"), name("twitter:title", SHORT), name("twitter:description", ABOUT), name("twitter:image", CARD), name("twitter:image:alt", ALT),
    `<script type="application/ld+json">\n${JSON.stringify(graph(), null, 1).replace(/</g, "\\u003c")}\n</script>`].map(l => "  " + l).join("\n");
}
const bill = () => TOONS.map(t => `\n      <li><a href="?toon=${t.slug}"><strong>${esc(t.title)}</strong></a> <span>(${mins(t.length)}) ${esc(t.about)}</span></li>`).join("") + "\n    ";
const games = () => GAMES.map(g => `\n      <li><a href="${gameAt(g)}"><img src="${gameStill(g)}" alt="" width="640" height="480" loading="lazy"><strong>${esc(g.title)}</strong> <small>${esc(g.note)}</small></a></li>`).join("") + "\n    ";

export function pageOf(html){
  const put = (h, k, s) => { const re = new RegExp(`(<!-- ${k}: [^>]*-->)[\\s\\S]*?(<!-- /${k} -->)`); if (!re.test(h)) throw new Error("index.html has no place for " + k); return h.replace(re, (_, a, b) => a + s + b); };
  return put(put(put(html, "meta", "\n" + meta() + "\n  "), "bill", bill()), "games", games());
}
export function tankPage(html){
  const T = TANK, name = (k, v) => `<meta name="${k}" content="${esc(v)}">`, prop = (k, v) => `<meta property="${k}" content="${esc(v)}">`, g = GAMES.find(g => g.page === T.page);
  const graph = { "@context":"https://schema.org", "@graph":[
    { "@type":["VideoGame", "WebApplication"], "@id":T.url + "#game", name:T.name, headline:T.title, url:T.url, description:g.about, image:{ "@type":"ImageObject", url:T.card, width:1200, height:630, caption:T.alt }, genre:["Virtual pet", "Simulation", "Life simulation"], playMode:"SinglePlayer", gamePlatform:"Web browser", applicationCategory:"GameApplication", operatingSystem:"Any", browserRequirements:"Requires JavaScript", inLanguage:"en", isAccessibleForFree:true, offers:{ "@type":"Offer", price:"0", priceCurrency:"USD" }, datePublished:T.since, author:ORG, publisher:ORG, isPartOf:{ "@id":URL_ + "#page" } },
    { "@type":"BreadcrumbList", itemListElement:[["Toot Toot Engineering", SITE], [SHORT, URL_], [T.name, T.url]].map(([name, item], i) => ({ "@type":"ListItem", position:i + 1, name, item })) },
    { "@type":"Organization", "@id":SITE + "#org", name:"Toot Toot Engineering", url:SITE, sameAs:["https://github.com/antfriend"] } ] };
  const head = [`<title>${esc(T.title)}</title>`, name("description", T.about), name("author", "Toot Toot Engineering"), name("robots", "index, follow, max-image-preview:large"), name("theme-color", "#2a0d0d"), `<link rel="canonical" href="${T.url}">`,
    prop("og:type", "website"), prop("og:site_name", SHORT), prop("og:locale", "en_US"), prop("og:title", T.title), prop("og:description", T.about), prop("og:url", T.url), prop("og:image", T.card), prop("og:image:type", "image/jpeg"), prop("og:image:width", "1200"), prop("og:image:height", "630"), prop("og:image:alt", T.alt),
    name("twitter:card", "summary_large_image"), name("twitter:title", T.title), name("twitter:description", T.about), name("twitter:image", T.card), name("twitter:image:alt", T.alt), `<script type="application/ld+json">\n${JSON.stringify(graph, null, 1).replace(/</g, "\\u003c")}\n</script>`].join("\n");
  const re = /(<!-- meta: [^>]*-->)[\s\S]*?(<!-- \/meta -->)/; if (!re.test(html)) throw new Error(T.page + " has no place for meta"); return html.replace(re, (_, a, b) => a + "\n" + head + "\n" + b);
}
export function llms(){
  const label = f => (/aria-label="([^"]*)"/.exec(read(f)) || [, ""])[1].replace(/&quot;/g, "\"").replace(/&amp;/g, "&");
  const one = t => { const f = film(t);
    return `### [${t.title}](${at(t)})\n\n${t.about}\n\n- Length: ${mins(t.length)}, and about 18 seconds more for the opening and the ending\n` + (f
      ? `- Kind: film, sung to the song ${t.scene}\n- Recording: ${abs(f.sound)}\n- Source: ${abs(t.store)}\n` + (f.shots.length ? "- Scenes:\n" + f.shots.map((s, i) => `  ${i + 1}. ${label(s.drawing)}`).join("\n") + "\n" : "")
      : `- Kind: story with music, which plays itself or lets you choose the way\n- To read it at your own pace: ${SITE}model_existence/index.html?story=${t.story}\n`); };
  return `# ${SHORT}\n\n> ${ABOUT}\n\nToot Toot Toons is a web page at ${URL_} that plays animated musical cartoons. It is free, and needs no account and no app. The cartoons are not video files: the page draws them as animated SVG, in time with the music. Every toon begins with the same opening, in which a record's label springs out as an eyeball, and closes with the same "That's all, Toots!" ending.\n\nTo link to one toon, use its own address below.\n\n## The toons\n\n${TOONS.map(one).join("\n")}\n## The games\n\nThey are all played in the browser. The Eyequarium is a tank of eyeballs to raise: what happens to each one becomes its story, and its story decides what it grows into. Each of the others is a scene from a toon. In those the player can only point at things. The character notices, and decides for itself what to try and what it has learned.\n\n${GAMES.map(g => `- [${g.title}](${home(g)}): ${g.about}`).join("\n")}\n\n## Related\n\n- [Toot Toot Engineering](${SITE}): the site this belongs to\n- [Verbalizer](${SITE}verbalizer/): the synthesizer that voices the opening and the ending\n- [Personal Grimoire](${SITE}personal_grimoire/): where the sung films are kept, as scenes in a TTDB file\n- [Source code](https://github.com/antfriend/antfriend.github.io/tree/master/toot_toot_toons)\n`;
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)){
  let stale = 0;
  for (const [f, text] of [["index.html", pageOf(read("index.html"))], [TANK.page, tankPage(read(TANK.page))], ["llms.txt", llms()]]){
    if (process.argv.includes("--check")){ if (!fs.existsSync(path.join(HERE, f)) || read(f) !== text){ stale++; console.log("stale  " + f); } }
    else { fs.writeFileSync(path.join(HERE, f), text); console.log(f); }
  }
  process.exit(stale ? 1 : 0);
}

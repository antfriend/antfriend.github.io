import { loadEngine, read } from "../harness.mjs";import fs from "node:fs";import path from "node:path";import { fileURLToPath } from "node:url";
export const PG=await loadEngine();const here=path.dirname(fileURLToPath(import.meta.url));
export const at=f=>path.join(here,f);
export const lines=f=>fs.readFileSync(at(f),"utf8").trim().split(/\r?\n/).map(l=>l.split("\t")[0]);
const SRC=read("personal_grimoire_ttdb.md").replace(/\r\n?/g,"\n");
// the store as it was before 1.8: neither the number nor the added words
export const OLD=SRC.replace("loose_min_words: 1\n","").replace(/modifier_denied: hold\n/g,"").replace(/class: (adverb|hedge) \| almost nearly hardly barely scarcely seldom rarely\n/g,"");
// `one` feeds the lines as one file
export function tell(ls,one,src=SRC){const T=PG.openStore(src);PG.startEmpty(T,1789400000);let t=1789400000;
  for(const l of one?[ls.join(" ")]:ls)PG.perceive(T,l,null,!!one,t+=60);return T;}
export const key=e=>[e.s,e.v,e.o,e.pol].join("|");

// TTG-RFC-0005 1.8, loose readings and near misses. node tools/loose/test.mjs
import { PG, tell, lines, key, OLD } from "./lib.mjs";import { read } from "../harness.mjs";
let bad=0;const ok=(id,c,m)=>{console.log((c?"  PASS  ":"  FAIL  ")+id+"  "+m);if(!c)bad++;};const T0=1789500000;
const loose=S=>[...S.trips.values()].filter(e=>e.loose).map(key),has=(S,k)=>[...S.trips.values()].some(e=>key(e)===k);
{const S=tell(["Lee stopped drinking soda two years ago."]);const r=PG.answer(S,"Tell me about Lee.",T0);
 ok("LR-1",r.notes.some(n=>n.includes("drinking")),"a reply names the saying and the words: "+r.notes.find(n=>n.includes("drinking")));
 const v=PG.answer(S,"Did Lee stop ago?",T0);ok("LR-2",v.key==="affirm","the verdict is not changed by a loose reading: "+v.key);}
{const S=tell([]);const r=PG.answer(S,"Weather drains the battery quickly soda.",T0);ok("LR-3",!r.notes.some(n=>/undefined|\{/.test(n)),"no note is printed with an empty slot");}
{const S=tell(["Pixel stopped eating cheese.","Pixel stopped cheese."]);ok("LR-4",!loose(S).length,"one saying read whole clears the belief");}
{const S=tell(["I would rather walk than drive."]);const was=loose(S).length;PG.amend(S,S.episodes[0].rec.id,1,"I would (rather) {walk} (than drive).",T0);ok("LR-5",was===1&&!loose(S).length,"the owner's own marks clear it: "+S.trips.size+" facts, "+loose(S).length+" loose");}
{const S=tell(["I would rather walk than drive."]);const a=PG.serializeStore(S.st);ok("LR-6",!/loose:/.test(a.slice(a.indexOf("@LAT90LON1"))),"nothing is written to the episode");
 const O=PG.openStore(a);ok("LR-7",loose(O).join()===loose(S).join(),"reopening the file computes the same");}
{let t=0;for(const f of ["personal_grimoire_ttdb.md","examples/clauses_ttdb.md","examples/constructions_ttdb.md","examples/dos_lenguas_ttdb.md","examples/scenes_ttdb.md","examples/slow_verb_ttdb.md","examples/trajectories_ttdb.md"])t+=PG.openStore(read(f).replace(/\r\n?/g,"\n")).looseIn.size;ok("LR-8",t===0,"the seven shipped stores: "+t+" sentences read loosely");}
{const S=PG.openStore(OLD);PG.startEmpty(S,T0);PG.perceive(S,"Lee stopped drinking soda two years ago.",null,false,T0);ok("LR-9",!S.looseIn.size&&!PG.answer(S,"Tell me about Lee.",T0).notes.some(n=>n.includes("drinking")),"a store without the number says nothing new");}
{const S=tell([]);const r=PG.ingestFile(S,"aristotle.txt",lines("aristotle.txt").join(" "),T0);ok("LR-10",/\d+ of 40/.test(r.msg),"feeding a file: "+r.msg);}
const near="almost nearly hardly barely scarcely seldom rarely".split(" ");
ok("NM-1",near.every(w=>{const S=tell([`Pixel ${w} sleeps.`]);return !S.trips.size&&S.held.length;}),"after each of the seven words, nothing is believed and the saying is held");
{const S=tell(["Pixel is almost a cat."]);const r=PG.answer(S,"Is Pixel a cat?",T0);ok("NM-2",r.key==="unknown"&&r.notes.some(n=>n.includes("almost")),`“Is Pixel a cat?” after “Pixel is almost a cat.”: ${r.verdict} ${r.notes[0]}`);}
{const all=["everyday.txt","fresh.txt","traps.tsv","heldout.txt"].flatMap(lines).filter(l=>!near.some(w=>new RegExp("\\b"+w+"\\b","i").test(l)));const f=(l,s)=>[...tell([l],0,s).trips.values()].map(key).join();const d=all.filter(l=>f(l)!==f(l,OLD));ok("NM-3",!d.length,`the other ${all.length} sentences read as before`);}
console.log(bad+" failed");process.exitCode=bad?1:0;

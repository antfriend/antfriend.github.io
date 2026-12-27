// TTG-RFC-0005 1.8 measured against labels fixed beforehand: node tools/loose/measure.mjs [--list]
import { tell, lines, key, at, OLD } from "./lib.mjs";import fs from "node:fs";
const sect=f=>{const m={};let c;for(const l of fs.readFileSync(at(f),"utf8").trim().split(/\r?\n/)){if(l[0]==="#")continue;const h=/^\[(.*)\]$/.exec(l);if(h)c=m[h[1]]=new Set();else c.add(l);}return m;};
const W=sect("wrong.txt"),R=sect("right_aristotle.txt"),sets={};
const add=(set,mk,wrong)=>{const x=sets[set]??={before:[],after:[]};for(const[k,S]of[["before",mk(OLD)],["after",mk()]])for(const e of S.trips.values()){const s=e.sources[0];x[k].push({k:key(e),bad:wrong(e),loose:!!e.loose,w:(S.looseIn.get(s.ep+"#"+s.n)||[]).join(","),text:S.said.get(s.ep).get(s.n)});}};
add("held-out",o=>tell(lines("heldout.txt"),0,o),()=>false);
add("everyday",o=>tell(lines("everyday.txt"),0,o),e=>W.everyday.has(key(e)));
add("fresh",o=>tell(lines("fresh.txt"),0,o),e=>W.fresh.has(key(e)));
for(const l of lines("traps.tsv"))add("traps",o=>tell([l],0,o),e=>W.traps.has(key(e)+" @"+l));
for(const a of ["aristotle","aristotle2"])add(a,o=>tell(lines(a+".txt"),1,o),e=>!R[a].has([e.s,e.v,e.o].join("|")));
console.log("            before: right wrong | after: right wrong | flagged: right wrong");
for(const[s,x]of Object.entries(sets)){const n=(a,f)=>a.filter(f).length,B=x.before,A=x.after;
  console.log(s.padEnd(12)+[n(B,r=>!r.bad),n(B,r=>r.bad),n(A,r=>!r.bad),n(A,r=>r.bad),n(A,r=>!r.bad&&r.loose),n(A,r=>r.bad&&r.loose)].map(v=>String(v).padStart(7)).join(""));
  if(process.argv.includes("--list")&&!s.startsWith("arist"))for(const r of A)if(r.bad||r.loose)console.log(`    ${r.bad?"WRONG":"right"} ${r.loose?"flagged":"missed "} ${r.k} [${r.w}] ${r.text}`);}

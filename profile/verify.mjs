import fs from "node:fs"; import { build } from "./chain.mjs";
const at = f => new URL(f, import.meta.url), C = JSON.parse(fs.readFileSync(at("config.json"))), saved = JSON.parse(fs.readFileSync(at("chain.json")));
let ok = true;
for (const l of ["en", "tr"]) build(C[l].chain).forEach((b, i) => { const good = saved[l][i] === b.hash; ok &&= good; console.log(good ? "OK  " : "FAIL", l, i, b.hash.slice(0, 16), b.row[1]); });
console.log(ok ? "Chain is valid" : "Chain is broken"); process.exit(ok ? 0 : 1);

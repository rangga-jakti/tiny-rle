import { readdirSync as r, readFileSync as f, writeFileSync as w } from "node:fs";
const name=r("/input")[0];
w("/output/" + name.replace(/\..*$/, ".out"),
  f("/input/" + name, "utf8").replace(/^\d+\n|(.)\1*/g,
    (run,letter)=>letter?run.length+letter:""));

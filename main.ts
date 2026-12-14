import f from'fs'
let[g]=f.globSync('/input/*');f.writeFileSync('/output/'+g.slice(7,-2)+'out',`${f.readFileSync(g)}`.replace(/^.*\n|(.)\1*/g,(m,c)=>c?m.length+c:''))

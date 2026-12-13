import f from'fs'
let p='/input/',[n]=f.readdirSync(p)
f.writeFileSync('/output/'+n,(f.readFileSync(p+n)+'').replace(/^.*\n|(.)\1*/g,(m,c)=>c?m.length+c:''))
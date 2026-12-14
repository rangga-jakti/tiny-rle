import f from'fs'
let[n]=f.globSync('/input/*')
f.writeFileSync(n.replace(/in/g,'out'),`${f.readFileSync(n)}`.replace(/\d+\n|(.)\1*/g,(m,c)=>c?m.length+c:''))

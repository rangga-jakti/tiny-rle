f=require('fs')
f.writeFileSync('/output/'+(n=f.globSync('/input/*')[0]).slice(7,-2)+'out',`${f.readFileSync(n)}`.replace(/\d+\n|(\w)\1*/g,(m,c)=>c?m.length+c:''))

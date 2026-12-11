f=require('fs')
f.mkdirSync('/output',{recursive:true})
i=f.readdirSync('/input')[0]
f.writeFileSync('/output/'+i.slice(0,-2)+'out',f.readFileSync('/input/'+i,'utf8').split('\n').slice(1,-1).map(l=>l.replace(/(.)\1*/g,(m,c)=>m.length+c)).join('\n')+'\n')

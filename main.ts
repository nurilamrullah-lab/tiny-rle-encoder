F=require('fs')
d=F.readdirSync('/input')[0]
F.writeFileSync('/output/'+d.slice(0,-2)+'out',F.readFileSync('/input/'+d,'utf8').split('\n').slice(1).map(l=>l.replace(/(.)\1*/g,(m,c)=>m.length+c)).join('\n'))
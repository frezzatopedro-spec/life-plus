// Roda todas as verificações ao mesmo tempo e resume. Sai com erro se alguma falhar.
'use strict';
const {spawn}=require('child_process'),path=require('path');
const J=[['lógica 1','logica.js','--parte','1/3'],['lógica 2','logica.js','--parte','2/3'],['lógica 3','logica.js','--parte','3/3'],['telas','telas.js'],['posição','posicao.js'],['sw.js','sw.js'],['cliques 1','cliques.js','--semente','1','--n','1200'],['cliques 2','cliques.js','--semente','2','--n','1200'],['cliques 3','cliques.js','--semente','3','--n','1200']];
Promise.all(J.map(([n,f,...a])=>new Promise(ok=>{let s='';const p=spawn(process.execPath,[path.join(__dirname,f),...a]);p.stdout.on('data',d=>s+=d);p.stderr.on('data',d=>s+=d);p.on('close',c=>ok([n,c,s]))}))).then(R=>{let m=0;for(const [n,c,s] of R){if(c)m++;console.log(`${c?'✗':'✓'} ${n}: ${s.trim().split('\n').pop()}`);if(c)console.log(s.trim().split('\n').filter(l=>!l.startsWith('✓')).slice(0,-1).slice(0,60).map(l=>'   '+l).join('\n'))}process.exit(m?1:0)});

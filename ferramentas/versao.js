// Nova versão: muda APPV no index.html (data e número do dia) e o nome do cache no sw.js (resumo do conteúdo do app).
'use strict';
const fs=require('fs'),path=require('path'),cr=require('crypto'),R=path.resolve(__dirname,'..'),I=path.join(R,'index.html'),W=path.join(R,'sw.js');
let h=fs.readFileSync(I,'utf8');const m=h.match(/const APPV='(\d{4}\.\d\d\.\d\d)-(\d+)'/);if(!m)throw Error('APPV não encontrado');
// o sw.js (ehApp) só guarda página que termina assim: sem isto, ninguém receberia a versão
if(!/(-->|<\/html>)$/.test(h.trimEnd()))throw Error('index.html não termina em "-->" ou "</html>": o sw.js o recusaria. Nada foi mudado');
const d=new Date().toLocaleDateString('sv-SE',{timeZone:'America/Sao_Paulo'}).replace(/-/g,'.'),v=d+'-'+(m[1]===d?+m[2]+1:1);
h=h.replace(m[0],`const APPV='${v}'`);fs.writeFileSync(I,h);
let s=fs.readFileSync(W,'utf8');const a=s.match(/const V='lifeplus-([0-9a-f]+)'/);if(!a)throw Error('versão do sw.js não encontrada');
const k=cr.createHash('sha1').update(h).update(s.replaceAll(a[1],'')).digest('hex').slice(0,10);fs.writeFileSync(W,s.replaceAll(a[1],k));console.log(`APPV ${v} · cache lifeplus-${k}`);

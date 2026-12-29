# põe as dicas (EXD) e os passos corrigidos no index.html
import json,re,sys
f='/home/claude/life-plus/index.html';s=open(f).read()
D=json.load(open('/home/claude/w/dicas_raw.json'));SF=json.load(open('/home/claude/w/stepfix.json'))
db=json.load(open('/home/claude/w/exdb.json'))
fr={};def_=lambda t:fr.setdefault(t.rstrip('.'),len(fr))
sets={};
for n in D:
    d,e,_=D[n];k=(tuple(def_(x) for x in d),tuple(def_(x) for x in e));sets.setdefault(k,[]).append(n)
F=list(fr)
js='// dicas de execução de cada exercício (3 dicas e 2 erros comuns): DCF = frases; DCS = [dicas, erros, exercícios]. Regras em ferramentas/animacoes/dicas\n'
js+='const DCF='+json.dumps(F,ensure_ascii=False,separators=(',',':'))+';\n'
js+='const DCS=['+',\n'.join(json.dumps([list(a),list(b),'|'.join(ns)],ensure_ascii=False,separators=(',',':')) for (a,b),ns in sets.items())+'];\n'
js+="for(const[d,e,N]of DCS)for(const n of N.split('|'))if(EX[n]){EX[n].dc=d.map(i=>DCF[i]+'.');EX[n].er=e.map(i=>DCF[i]+'.')}\n"
assert not any('|' in n for n in D)
A='/*DICAS*/';
if A in s: s=re.sub(r'/\*DICAS\*/[\s\S]*?/\*FIM DICAS\*/',lambda m:A+'\n'+js+'/*FIM DICAS*/',s)
else:
    a='// outros nomes que o pessoal usa: aparecem na tela do exercício';assert s.count(a)==1;s=s.replace(a,A+'\n'+js+'/*FIM DICAS*/\n'+a)
# passos
B='/*PASSOS*/';q=B+"\n// passos ajustados para bater com a animação e com as dicas\nconst EXS="+json.dumps({k:'|'.join(v) for k,v in SF.items()},ensure_ascii=False,separators=(',',':'))+";\nfor(const n in EXS)if(EX[n])EX[n].s=EXS[n].split('|');\n/*FIM PASSOS*/"
if B in s: s=re.sub(r'/\*PASSOS\*/[\s\S]*?/\*FIM PASSOS\*/',lambda m:q,s)
else: s=s.replace(A,q+'\n'+A,1)
open(f,'w').write(s);print(len(F),'frases',len(sets),'conjuntos',len(js)//1024,'KB',len(q)//1024,'KB')

import json,re,importlib,collections,sys
sys.path.insert(0,'.')
db=json.load(open('../exdb.json'))
mods={k:importlib.import_module(k).R for k in ['r_pernas','r_outros','r_abd','r_peito','r_ombros','r_costas','r_bracos']}
gm=collections.defaultdict(list)
order={'pernas':['r_pernas'],'gluteos':['r_pernas','r_outros'],'cardio':['r_outros'],'along':['r_outros'],'abdomen':['r_abd'],'peito':['r_peito'],'ombros':['r_ombros'],'costas':['r_costas'],'bracos':['r_bracos','r_peito']}
allm=list(mods)
# M: (regex, 'd'|'e', texto, [regex que impede (texto atual)])
M=[
('bola suíça|na bola(?! )|na bola ','d','Bola bem cheia e parada: contraia barriga e glúteo.','bola'),
('bosu','d','Comece sem peso, até pegar o equilíbrio.','bosu|equilíbrio'),
('(?i)arm blaster','d','Cotovelos encostados no arm blaster o tempo todo.','blaster'),
('numa perna|com uma perna|uma perna só|perna elevada','d','Quadril nivelado e joelho de apoio levemente dobrado.','perna|joelho|equilíbrio'),
('(?i)smith','d','Destrave antes e trave a barra ao terminar.','trave'),
('elástico','d','Escolha um elástico que deixe fazer o caminho todo.','elástico'),
('kettlebell','d','Punho reto, com o kettlebell apoiado no antebraço.','punho|alça|kettlebell'),
('barra W','d','Segure na parte inclinada da barra, com os punhos retos.','punho'),
('com corda|na corda','d','Abra as pontas da corda no fim do movimento.','corda|abr'),
('[Aa]lternad','d','Termine um lado antes de começar o outro.','cada vez|lado|outro'),
('[Uu]nilateral|com um braço|com uma mão|com um halter','d','Faça os dois lados com a mesma carga e o mesmo número de repetições.','lado|perna'),
('polia|cabo','d','Fique longe o bastante para o cabo puxar o tempo todo.','cabo|polia'),
('[Ss]entado','d','Sente reto, com os pés firmes no chão.','costas|tronco|sente'),
('com peso','d','Só coloque peso depois de dominar o movimento sem ele.','peso'),
('pegada aberta','d','Mãos mais abertas que os ombros, com os punhos retos.','mãos|punho'),
('supinad','d','Palmas viradas para você e punhos retos.','palma|punho'),
('neutra','d','Palmas uma de frente para a outra.','palma'),
]
# onde o modificador não serve
NO=[('kettlebell',r'^(Arranco|Clean|Swing|Balanço|Levantamento turco|Remada|Agach|Caminhada|Moinho|Oito|Figura|Flexão|Afundo|Levantamento|Passada|Good|Stiff|Russian)'),
    ('polia|cabo',r'Scott'),('com corda|na corda',r'(Subida|Pular|corda naval|Scott|Alongamento|Abdominal|Remada|Rosca|Puxada|Pulldown|Face|concentr)'),
    ('[Ss]entado',r'(Along|chão|máquina|alternad.*bola)'),('elástico',r'^Along'),
    ('supinad',r'(Tríceps|Mergulho)'),
    ('[Uu]nilateral|com um braço|com uma mão|com um halter',r'(Barra fixa|Flexão|Along|Pullover|com um halter$(?<!inclinado com um halter))')]
T=json.load(open('troca.json')) if len(sys.argv)<1 else {}
out={};faltam=[]
use=collections.Counter()
for n,x in db.items():
    g=x['g']; ms=order.get(g,[])+[m for m in allm if m not in order.get(g,[])]
    r=None
    for m in ms:
        for i,(rx,d,e) in enumerate(mods[m]):
            if re.search(rx,n): r=(m,i,rx,d,e);break
        if r: break
    if not r or (ms.index(r[0])>=len(order.get(g,[]))): faltam.append((g,n,r and r[2]))
    if not r: continue
    use[(r[0],r[1])]+=1
    d=list(r[3]);e=list(r[4])
    if g not in('cardio','along'):
        for rx,k,t,imp in M:
            if not re.search(rx,n): continue
            if any(a==rx and re.search(b,n) for a,b in NO): continue
            if re.search(imp,' '.join(d+e),re.I): continue
            d[2]=t;break
    out[n]=[d,e,r[0]+':'+r[2]]
from ov import OV
for k,(d,e) in OV.items():
    assert k in db,k
    out[k]=[d,e,'ov']
for n,v in out.items():
    ms='máquina' in n; bola='bola' in n.lower(); nb=not re.search('barra|Smith',n+' '+' '.join(db[n]['s'] if isinstance(db[n]['s'],list) else [db[n]['s']]))
    for L in v[:2]:
        for i,t in enumerate(L):
            if bola: t=t.replace('Tirar o quadril do banco.','Deixar o quadril cair.')
            if nb: t=t.replace('Descer a barra na direção','Descer o peso na direção')
            if ms: t=t.replace('apoiados no banco','apoiados na almofada').replace('embaixo da barra ou das pegadas','embaixo das pegadas')
            elif 'embaixo da barra ou' in t: t=t.replace(' ou das pegadas','')
            L[i]=t
print('total',len(db),'com dica',len(out));print('fora do grupo/sem regra',len(faltam))
for f in faltam: print(f)
for m,R in mods.items():
    for i,(rx,d,e) in enumerate(R):
        if not use[(m,i)]: print('sem uso',m,rx)
        assert len(d)==3 and len(e)==2,(m,rx)
json.dump(out,open('../dicas_raw.json','w'),ensure_ascii=False,indent=0)

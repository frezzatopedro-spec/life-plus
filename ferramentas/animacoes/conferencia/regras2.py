import re
src=open('regras.py').read().split("out=[]\nfor slug")[0];exec(src)
for slug,x in P.items():
    n=x['pt'];d,e,r=D[n];t=' '.join(d);s=' '.join(DB[n]['s']);p=np.array([f['p'] for f in x['F']]);g=lambda k:p[:,I[k]]
    kn={s_:ang(g('lowerleg01.'+s_)-g('upperleg01.'+s_),g('foot.'+s_)-g('lowerleg01.'+s_)) for s_ in 'LR'}
    dh=min((g('upperleg01.'+k)-g('lowerleg01.'+k))[:,1].min() for k in 'LR')
    mx=max(kn['L'].max(),kn['R'].max());o=[]
    if re.search('paralel',t+s) and re.search('coxa',t+s) and dh>.05: o.append(f'coxa não paralela {dh:.2f}')
    if re.search(r'joelhos? .{0,30}90 graus|90 graus .{0,20}joelho|perto de 90',t+s) and DB[n]['g'] in('pernas','gluteos','cardio') and not 72<mx<118: o.append(f'joelho 90? {mx:.0f}')
    if re.search('joelho de trás.{0,25}(perto|quase)',t+s):
        m=min(g('lowerleg01.L')[:,1].min(),g('lowerleg01.R')[:,1].min())
        if m>.17: o.append(f'joelho longe do chão {m:.2f}')
    if re.search('queixo passar',t+s):
        c=(g('head')[:,1]-g('wrist.L')[:,1]).max()
        if c<-.02: o.append(f'queixo não passa {c:.2f}')
    if re.search('fundo que conseguir|máximo que conseguir|profundo',t+s+n) and 'Agach' in n and dh>-.02: o.append(f'pouco fundo {dh:.2f}')
    if re.search('[Dd]esça .{0,25}peito.{0,30}(chão|apoio)',t+s) and 'Flex' in n:
        c=min(g('spine01')[:,1]-g('wrist.L')[:,1]);
        if c>.17: o.append(f'peito alto {c:.2f}')
    if re.search('lombar.{0,20}(colad|encostad|apoiad|no chão)',(t+s).lower()) and 0: pass
    if o: print(n,'|',slug,'|','; '.join(o))

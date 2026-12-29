import json,re,sys,os
import numpy as np
P={}
for a in (0,1):
    P.update(json.load(open(f'probe2_{a}.json')))
    f=f'probe2_{a}x.json'
    if os.path.exists(f): P.update(json.load(open(f)))
D=json.load(open('dicas_raw.json'));DB=json.load(open('exdb.json'));V={}
J=['root','spine05','spine03','spine01','neck01','head','upperarm01.L','upperarm01.R','lowerarm01.L','lowerarm01.R','wrist.L','wrist.R','finger3-1.L','finger3-1.R','upperleg01.L','upperleg01.R','lowerleg01.L','lowerleg01.R','foot.L','foot.R','toe3-1.L','toe3-1.R'];I={n:i for i,n in enumerate(J)}
def ang(a,b): 
    a=a/np.linalg.norm(a,axis=-1,keepdims=True);b=b/np.linalg.norm(b,axis=-1,keepdims=True);return np.degrees(np.arccos(np.clip((a*b).sum(-1),-1,1)))
out=[]
for slug,x in P.items():
    n=x['pt'];
    if n not in D: continue
    d,e,rr=D[n];t=' '.join(d);p=np.array([f['p'] for f in x['F']]);up=np.array([f['up'] for f in x['F']]);fw=np.array([f['fw'] for f in x['F']])
    g=lambda k:p[:,I[k]]
    sides=[x['only']] if x['only'] else ['L','R']
    fl={s:ang(g('lowerarm01.'+s)-g('upperarm01.'+s),g('wrist.'+s)-g('lowerarm01.'+s)) for s in 'LR'}
    kn={s:ang(g('lowerleg01.'+s)-g('upperleg01.'+s),g('foot.'+s)-g('lowerleg01.'+s)) for s in 'LR'}
    U=up[:,1];Fw=fw[:,1];Rt=np.cross(U,Fw)
    ua={s:(lambda v:np.stack([(v*Rt).sum(1),(v*U).sum(1),(v*Fw).sum(1)],1))((g('lowerarm01.'+s)-g('upperarm01.'+s))/np.linalg.norm(g('lowerarm01.'+s)-g('upperarm01.'+s),axis=1,keepdims=True)) for s in 'LR'}
    R=[]
    def chk(rx,cond,msg):
        m=re.search(rx,t)
        if m and cond(): R.append(msg())
    el=lambda f:f([fl[s] for s in sides])
    mx=max(fl[s].max() for s in sides);mn=min(fl[s].min() for s in sides);rg=max(np.ptp(fl[s]) for s in sides)
    drift=max(ang(ua[s],np.repeat(ua[s].mean(0,keepdims=True),24,0)).max() for s in sides)
    if re.search(r'([Cc]otovelos esticados|[Bb]raços (sempre )?(esticados|travados)|[Bb]raço (sempre )?(esticado|reto))',t) and mx>22 : R.append(f'braço esticado? max {mx:.0f}')
    if re.search(r'quase esticad',t) and re.search(r'[Bb]raços? quase esticad',t) and mx>42: R.append(f'quase esticado? max {mx:.0f}')
    if 'mesmo ângulo' in t and (rg>26): R.append(f'mesmo ângulo? var {rg:.0f} max {mx:.0f}')
    if re.search(r'[Cc]otovelos? (parad|colad|junto|firme|na altura)|[Cc]otovelos.{0,30}parados|[Bb]raço colado|[Bb]raços? .{0,20}parados?',t) and drift>16: R.append(f'cotovelo parado? desvio {drift:.0f}')
    tl=ang(up[:,1],np.repeat([[0,1,0]],24,0));bend=ang(up[:,0],up[:,1]);ext=np.degrees(np.arcsin(np.clip((up[:,1]*fw[:,0]).sum(1),-1,1)))
    if re.search(r'[Cc]ostas (bem )?retas|[Cc]oluna reta|[Tt]ronco (reto|ereto)|[Cc]orpo reto',t) and bend.max()>24: R.append(f'costas retas? dobra {bend.max():.0f}')
    if re.search(r'[Tt]ronco (reto e |quase |bem )?(parado|firme)|[Tt]ronco parado',t) and np.ptp(tl)>16: R.append(f'tronco parado? var {np.ptp(tl):.0f}')
    if 'Arquear a lombar' in ' '.join(e) or 'afundar' in ' '.join(e+d):
        if ext.min()<-22: R.append(f'lombar arqueada? {ext.min():.0f}')
    if '90 graus no cotovelo' in t and mx>98: R.append(f'cotovelo>90 {mx:.0f}')
    if 'altura do cotovelo' in t:
        z=min((g('upperarm01.'+s)-g('lowerarm01.'+s))[:,1].min() for s in sides)
        if z<-.03: R.append(f'ombro abaixo do cotovelo {z:.2f}')
        if z>.08: R.append(f'desce pouco {z:.2f}')
    if re.search(r'[Cc]orpo reto|quadril (não )?cair',t+' '.join(e)):
        sh=(g('upperarm01.L')+g('upperarm01.R'))/2;hp=(g('upperleg01.L')+g('upperleg01.R'))/2
        h=max(ang(hp-sh,g('foot.L')-hp).max(),0);h2=ang(hp-sh,g('foot.R')-hp).max()
        if min(h,h2)>24: R.append(f'corpo reto? quadril {min(h,h2):.0f}')
    if re.search(r'[Pp]ernas? esticad|[Jj]oelhos? (quase )?esticad',t) and min(kn['L'].max(),kn['R'].max())>30: R.append(f"perna esticada? {kn['L'].max():.0f}/{kn['R'].max():.0f}")
    if re.search(r'([Cc]otovelos?|[Mm]ãos?) .{0,20}embaixo dos? ombros?',t):
        w='lowerarm01.' if 'otovelo' in re.search(r'([Cc]otovelos?|[Mm]ãos?) .{0,20}embaixo dos? ombros?',t)[0] else 'wrist.'
        z=min(np.linalg.norm((g('upperarm01.'+s)-g(w+s))[:,[0,2]],axis=1).min() for s in 'LR')
        if z>.17: R.append(f'embaixo do ombro? {z:.2f}')
    if re.search(r'(até|na) (a )?altura dos ombros',t) and re.search('Elevação (lat|front)|Elevação em Y com h',n):
        z=max(((g('lowerarm01.'+s)-g('upperarm01.'+s))[:,1]/.27).max() for s in sides)
        if z>.3 or z<-.35: R.append(f'altura do ombro? {z:.2f}')
    if re.search(r'quase esticar|até esticar|[Ee]stique até o fim|[Ee]stique os braços|esticar o braço',t) and not re.search('perna|joelho',t) and mn>30: R.append(f'não estica {mn:.0f}')
    if re.search(r'45 graus',t) and 'cotovelo' in t.lower():
        s=sides[0];i=fl[s].argmax();a=np.degrees(np.arccos(np.clip(-ua[s][i][1],-1,1)))
        if not 28<a<72: R.append(f'45 graus? {a:.0f}')
    if re.search('[Cc]otovelos perto do corpo|cotovelo perto do corpo',t.lower() if 0 else t):
        a=max(abs(ua[s][:,0]).max() for s in sides)
        if a>.62: R.append(f'cotovelo perto? {np.degrees(np.arcsin(min(1,a))):.0f}')
    f0=x['F'][0]['fl']
    if f0 is not None:
        q=p[:,[I[k] for k in ['lowerarm01.L','lowerarm01.R','wrist.L','wrist.R','lowerleg01.L','lowerleg01.R','head','toe3-1.L','toe3-1.R','foot.L','foot.R']],1];lo=q.min(0);j=lo.argmin()
        if lo[j]<-.012: R.append(f"abaixo do chão {['cotL','cotR','punL','punR','joeL','joeR','cab','dedL','dedR','tornL','tornR'][j]} {lo[j]:.2f}")
    # joelho para dentro
    if DB[n]['g'] in('pernas','gluteos') and re.search('Agach|Afundo|Avanço|Passada|Leg',n):
        for s,sg in(('L',1),('R',-1)):
            K=g('lowerleg01.'+s);A=g('foot.'+s);T=g('toe3-1.'+s);i=kn[s].argmax();v=(T-A)[i][[0,2]];v=v/ (np.linalg.norm(v)+1e-6);w=(K-A)[i][[0,2]];off=(w[0]*v[1]-w[1]*v[0])*sg
            if kn[s].max()>50 and off<-.07: R.append(f'joelho {s} para dentro {off:.2f}')
    if R: out.append((n,slug,rr[:26],'; '.join(R)))
print(len(out))
for o in sorted(out,key=lambda o:(o[3].split('?')[0][:14],o[2])): print(' | '.join(o))

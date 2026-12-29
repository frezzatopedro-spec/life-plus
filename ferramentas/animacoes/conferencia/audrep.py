import json;A={**json.load(open('audit0.json')),**json.load(open('audit1.json'))}
print('err',[(k,v['err'][:80]) for k,v in A.items() if 'err' in v]);A={k:v for k,v in A.items() if 'err' not in v}
R=sorted([(round(max(v['R'].values()),3),k) for k,v in A.items() if v['R'] and max(v['R'].values())>.012],reverse=True);print('\nALCANCE',len(R),' '.join(f'{k}:{x}' for x,k in R))
S=[k for k,v in A.items() if v['mv']<.004 and v['ma']<.35];print('\nPARADO',len(S),' '.join(S))
J=sorted([(round(v['jp'][0],3),v['jp'][1],k) for k,v in A.items() if v['jp'][0]>.03],reverse=True);print('\nTRANCO POS',len(J),' '.join(f'{k}:{x}{a}' for x,a,k in J[:70]))
Q=sorted([(round(v['jq'][0]),v['jq'][1],k) for k,v in A.items() if v['jq'][0]>9],reverse=True);print('\nTRANCO GIRO',len(Q),' '.join(f'{k}:{x}{a}' for x,a,k in Q[:90]))
V=sorted([(max(v['red']),k) for k,v in A.items() if max(v['red'])<45]);print('\nSEM VERMELHO',len(V),' '.join(f'{k}:{x}' for x,k in V))
B=[(max(v['bd']),k) for k,v in A.items() if max(v['bd'])>1];print('\nBORDA',len(B),' '.join(f'{k}:{x}' for x,k in sorted(B,reverse=True)))

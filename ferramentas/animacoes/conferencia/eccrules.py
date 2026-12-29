import json,re
R=json.load(open('/home/claude/w/ecc_auto.json'));P=json.load(open('/home/claude/w/probe.json'))['R']
SYM=re.compile(r'alongamento|mobilidade|^rotacao|torcao|abraco|lagarta|marretada|arremesso|salto|slam|boxe|soco|gancho|jab|toque-nos|moinho|afundo-com-triceps|movimento-de-boliche|afundo-passando|agachamento-com-remada|agachamento-com-bracos-acima-e-rotacao|inclinacao-lateral-com|inclinacao-lateral-na-bola|afundo-explosivo|clean|snatch|arranco|arremesso|swing|burpee|polichinelo|corrida|escalador|prancha|isometr|planche|maltese|lever|skin-the-cat|parada-de-mao|l-sit|v-sit|russian|landmine-180|gangorra|empurra-e-puxa|bicicleta|turkish|circulos|carregamento|farmer|caminhada|passada|patinador|serra')
CF=re.compile(r'(puxada|remada|mergulho|pullover|high-row|abdominal|extensao-de-quadril|supino|crucifixo|leg-press|panturrilha|hand-grip|pinca|encolhimento|elevacao|coice|rosca|bascula|ponte|abducao|aducao|recolhimento|inclinacao)')
FORCE_CF={'crucifixo-inverso-na-polia','elevacao-posterior-sentado-na-polia','abdominal-lateral-na-polia','inclinacao-lateral-na-polia','remada-sentada-unilateral-com-rotacao-e-elastico','remada-com-elastico','abdominal-empurrando-o-elastico','extensao-de-quadril-na-maquina','abdominal-na-maquina-com-apoio-no-peito'}
out={}
for k,(t,x) in R.items():
  if P[k]['loop']:continue
  if k in FORCE_CF:m='cf'
  elif SYM.search(k):m='sym'
  elif 'maquina' in k and t=='corpo' and x<.03 and CF.search(k) and 'agachamento' not in k:m='cf'
  elif x>.004:m='cf'
  elif x<-.03:m='ef'
  elif CF.search(k):m='cf'
  else:m='sym'
  out[k]=m
json.dump(out,open('/home/claude/gen/src/ecc.json','w'),ensure_ascii=False,indent=0)
import collections;print(collections.Counter(out.values()))
print('sym:',' '.join(k for k,v in out.items() if v=='sym'))
EF={'agachamento-frontal-pegada-de-clean','rollout-em-pe-com-barra','flexao-em-parada-de-mao','flexao-na-planche','flexao-profunda-com-halteres','rotacao-ajoelhado-na-maquina'}-{'rotacao-ajoelhado-na-maquina'}
for k in EF: out[k]='ef'
for k in out:
  if re.match(r'rotacao-(externa|interna)|russian-twist-na-polia|rotacao-(em-pe|sentado|judo)-na-polia|rotacao-sentado-com-elastico|rotacao-ajoelhado-na-maquina',k): out[k]='cf'
EXP=re.compile(r'salto|clean|arranco|swing|arremesso|slam|burpee|polichinelo|marretada|boxe|explosiv|corrida|patinador|balanco-na-barra|muscle-up|escalador|impulso')
for k in out:
  if EXP.search(k) and out[k]=='sym': out[k]='exp'
json.dump(out,open('/home/claude/gen/src/ecc.json','w'),ensure_ascii=False,indent=0)
print(collections.Counter(out.values()));print([(k,P[k]['up']) for k in out if out[k]=='exp'])

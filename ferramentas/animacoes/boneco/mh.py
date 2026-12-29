# malha do MakeHuman (corpo inteiro com rosto) + pesos dos ossos usados + UV
import json,numpy as np
D='/home/claude/gen/vendor-mh/'
def load(targets=(('universal-male-young-maxmuscle-minweight',.55),('universal-male-young-maxmuscle-averageweight',.45),('male-young-maxmuscle-averageweight-idealproportions',.8))):
  V=[];VT=[];F=[];FT=[];g=None;EY=[]
  for l in open(D+'base.obj'):
    if l.startswith('v '):V.append([float(x) for x in l.split()[1:4]])
    elif l.startswith('vt '):VT.append([float(x) for x in l.split()[1:3]])
    elif l.startswith('g '):g=l.split()[1]
    elif l.startswith('f ') and (g=='body' or g in('helper-l-eye','helper-r-eye')):
      a=[x.split('/') for x in l.split()[1:]]
      (F if g=='body' else EY).append([int(x[0])-1 for x in a])
      if g=='body':FT.append([int(x[1])-1 for x in a])
  V=np.array(V)
  def tgt(V,n,w):
    for l in open(D+n+'.target'):
      if l[0] in '#\n':continue
      a=l.split();V[int(a[0])]+=w*np.array([float(x) for x in a[1:4]])
  V0=V.copy();tgt(V0,'caucasian-male-young',1);tgt(V0,'universal-male-young-maxmuscle-minweight',1);tgt(V0,'male-young-maxmuscle-averageweight-idealproportions',.8)
  tgt(V,'caucasian-male-young',1)
  for n,w in targets:tgt(V,n,w)
  return V0,V,np.array(VT),F,FT,EY

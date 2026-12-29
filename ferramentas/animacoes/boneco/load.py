import trimesh,numpy as np,pickle,os
D='/home/claude/bp3d/r/assets/BodyParts3D_data/stl/'
def parts():
  if os.path.exists('parts.pkl'):return pickle.load(open('parts.pkl','rb'))
  P={}
  for l in open('/home/claude/bp3d/parts.tsv'):
    h,n=l.rstrip('\n').split('\t');m=trimesh.load(D+h+'.stl',process=False);m.merge_vertices(digits_vertex=3)
    P[n]=(np.asarray(m.vertices,np.float32),np.asarray(m.faces,np.int32))
  pickle.dump(P,open('parts.pkl','wb'),4);return P

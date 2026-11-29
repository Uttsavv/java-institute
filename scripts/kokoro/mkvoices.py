import numpy as np, glob, os, sys
d={}
for f in glob.glob(sys.argv[1]+'/*.bin'):
    d[os.path.basename(f)[:-4]]=np.fromfile(f,dtype=np.float32).reshape(510,1,256)
np.savez(sys.argv[2],**d); print(len(d))

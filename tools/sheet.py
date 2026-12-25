# python3 sheet.py out.png colwidth maxheight file...   side-by-side contact sheet
import sys
from PIL import Image
out,w,h=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); ims=[]
for f in sys.argv[4:]:
    im=Image.open(f).convert("RGB"); r=w/im.size[0]; im=im.resize((w,int(im.size[1]*r)),Image.LANCZOS); im=im.crop((0,0,w,min(h,im.size[1]))); ims.append(im)
W=sum(i.size[0] for i in ims)+12*(len(ims)-1); H=max(i.size[1] for i in ims)
s=Image.new("RGB",(W,H),(120,120,120)); x=0
for i in ims: s.paste(i,(x,0)); x+=i.size[0]+12
s.save(out); print(s.size)

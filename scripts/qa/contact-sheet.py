import sys
from PIL import Image
out,w,cols,*fs=sys.argv[1:]; w=int(w);cols=int(cols)
ims=[Image.open(f).convert('RGB') for f in fs]; ims=[i.resize((w,round(i.height*w/i.width))) for i in ims]
rows=[ims[i:i+cols] for i in range(0,len(ims),cols)]
H=sum(max(i.height for i in r)+8 for r in rows); s=Image.new('RGB',(cols*(w+8),H),'white'); y=0
for r in rows:
    for k,i in enumerate(r): s.paste(i,(k*(w+8),y))
    y+=max(i.height for i in r)+8
s.save(out)

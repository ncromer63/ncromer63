# Fotografi 40x40 kareye cevirir -> portrait.json. Kullanim: python portrait.py foto.jpg
import sys,json
from PIL import Image,ImageOps
im=Image.open(sys.argv[1]).convert("RGB").crop((40,122,620,702))
rgb=im.resize((40,40),Image.LANCZOS); px=rgb.load()
bg=set(); st=[(x,y) for y in range(40) for x in(0,39) if y<30]+[(x,0) for x in range(40)]
def isbg(p): r,g,b=p; return r>172 and g>185 and abs(b-r)<48
while st:
    x,y=st.pop()
    if (x,y) in bg or not(0<=x<40 and 0<=y<40) or not isbg(px[x,y]): continue
    bg.add((x,y)); st+=[(x+1,y),(x-1,y),(x,y+1),(x,y-1)]
g=ImageOps.grayscale(rgb).load()
# Sac ile arka plan arasindaki karisik kenar pikselleri
for _ in range(2):
    e=[(x,y) for x in range(40) for y in range(34) if (x,y) not in bg and g[x,y]>85 and px[x,y][2]>=px[x,y][0]-4 and any((x+a,y+b) in bg for a,b in((1,0),(-1,0),(0,1),(0,-1)))]
    bg.update(e)
v=sorted(g[x,y] for x in range(40) for y in range(40) if (x,y) not in bg)
rank=lambda t:sum(1 for a in v if a<t)/len(v)
lo,hi=v[int(len(v)*.03)],v[int(len(v)*.97)]
out=[]
for y in range(40):
    row=""
    for x in range(40):
        if (x,y) in bg: row+="0"; continue
        t=max(0,min(1,(g[x,y]-lo)/(hi-lo))); t=.55*t+.45*rank(g[x,y])
        row+=str(1+min(6,int(t*7)))
    out.append(row)
json.dump(out,open("portrait.json","w"),indent=0); print("\n".join(out))

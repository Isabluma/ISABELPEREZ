# Genera assets/js/previas.js (vista previa diminuta de cada foto). Ejecutar al añadir o cambiar fotos: python3 tools/previas.py
import re,base64,io,json
from PIL import Image,ImageFilter
s=open('assets/js/main.js').read()
N=re.findall(r"^    \['\w+','([\w-]+)',\d+,",s,re.M)+[x for x in re.findall(r"'([a-z]+-\d\d-[\w-]+)'",re.search(r'const HERO = .*',s)[0])]+['table-web-escritorio','table-web-movil']
LQ={}
for n in dict.fromkeys(N):
    t=Image.open(f'assets/img/{n}-480.jpg').convert('RGB'); t.thumbnail((72,72),Image.LANCZOS); t=t.filter(ImageFilter.GaussianBlur(3)); b=io.BytesIO(); t.save(b,'WEBP',quality=55,method=6); LQ[n]=base64.b64encode(b.getvalue()).decode()
o='/* vista previa diminuta de cada foto: se ve al instante mientras llega la buena. Se genera con tools/previas.py */\nwindow.PREVIAS = '+json.dumps(LQ,indent=0)+';\n'
open('assets/js/previas.js','w').write(o); print(len(LQ),'fotos',round(len(o)/1000),'KB')

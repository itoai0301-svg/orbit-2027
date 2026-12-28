from pathlib import Path
import base64,zipfile
def read(f):return (Path('app')/f).read_text()
def uri(f,mime='image/webp'):return 'data:'+mime+';base64,'+base64.b64encode((Path('app')/f).read_bytes()).decode()
css=read('style.css').replace('sky.webp',uri('sky.webp')).replace('font.woff2',uri('font.woff2','font/woff2'))
html=read('index.html').replace('<link rel=stylesheet href="style.css">','<style>'+css+'</style>')
js='const textures='+str([uri(str(i)+'.webp') for i in range(5)])+';\n'+read('main.js').replace('${i}.webp','${textures[i]}')
for f,src in [('birthdays.js',read('birthdays.js')),('portraits.js',read('portraits.js')),('icons.js',read('icons.js')),('main.js',js)]:
 html=html.replace('<script src='+f+'></script>','<script>'+src.replace('</script','<\\/script')+'</script>')
Path('Orbit.html').write_text(html+'<!--'+read('icons-license.txt')+read('font-license.txt')+'-->')
with zipfile.ZipFile('Orbit.zip','w',zipfile.ZIP_DEFLATED) as z:
 for f in [*Path('app').iterdir(),Path('render.py'),Path('bundle.py'),Path('check.cjs'),Path('package.json'),Path('package-lock.json')]:
  if f.name not in ('Orbit.html','watch.html','temp','captions.vtt','Orbit-2027.mp4'):z.write(f)

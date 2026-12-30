import json,struct,zipfile
from pathlib import Path
p=Path('Santego3067.glb')
data=p.read_bytes()
n=struct.unpack_from('<I',data,12)[0]
j=json.loads(data[20:20+n])
buf=data[28+n:]
out=bytearray()
seen={}
# Keep full vertex positions. Limit shading normals to 1/8192 precision
# so the downloadable ZIP fits the publishing transport.
normals={j['accessors'][prim['attributes']['NORMAL']]['bufferView']
 for m in j['meshes'] for prim in m['primitives'] if 'NORMAL' in prim['attributes']}
for i,v in enumerate(j['bufferViews']):
 a=v.get('byteOffset',0)
 block=buf[a:a+v['byteLength']]
 if i in normals:
  assert 'byteStride' not in v or v['byteStride']==12
  block=b''.join(struct.pack('<f',round(value*8192)/8192) for value, in struct.iter_unpack('<f',block))
 if block not in seen:
  seen[block]=len(out)
  out.extend(block)
  out.extend(bytes(-len(out)%4))
 v['byteOffset']=seen[block]
j['buffers'][0]['byteLength']=len(out)
header=json.dumps(j,separators=(',',':')).encode()
header+=b' '*(-len(header)%4)
glb=struct.pack('<4sIII4s',b'glTF',2,28+len(header)+len(out),len(header),b'JSON')+header+struct.pack('<I4s',len(out),b'BIN\0')+out
print(len(data),len(glb))
p.write_bytes(glb)
with zipfile.ZipFile('Santego3067.zip','w',zipfile.ZIP_DEFLATED,compresslevel=9) as f:f.write(p)

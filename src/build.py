import json,pathlib,base64
p=pathlib.Path
three=p('node_modules/three')
def module(f):
 return 'data:text/javascript;base64,'+base64.b64encode(f.read_text().replace("'./three.core.js'","'core'").encode()).decode()
mods={'reflector':module(three/'examples/jsm/objects/Reflector.js'),'core':module(three/'build/three.core.js'),'three':module(three/'build/three.module.js'),'boat':module(p('boat.mjs')),'orbit':module(three/'examples/jsm/controls/OrbitControls.js'),'three/addons/geometries/RoundedBoxGeometry.js':module(three/'examples/jsm/geometries/RoundedBoxGeometry.js')}
p('../outputs/Santego3067.html').write_text(p('ui.html').read_text().replace('<!--modules-->','<!--'+(three/'LICENSE').read_text()+'--><script type=importmap>'+json.dumps(dict(imports=mods))+'</script>'))

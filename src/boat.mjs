import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
export const boat=new T.Group();boat.name='1988 Carver 3067'
const V=(...a)=>new T.Vector3(...a),P=Math.PI,S=[-1,1],W='f8f5e9',N='111e41',B='18202a',K='303944',C='bacad0',L='85aed3',G='22374c',A='759ab6',D='905631',H='bebcb1',R='ae3831',F='565965',Y='edb646',glass='355268',M={}
const glyph={A:'c315e 68',B:'0cdB7520 67',C:'2139de',D:'0cdB520',E:'20ce 68',F:'20c 68',G:'2139deb87',H:'0c 2e 68',I:'02 1d ce',J:'2bd9',K:'0c 26e',L:'0ce',M:'c072e',N:'c0e2',O:'139db51',P:'c02576',Q:'139db51 7e',R:'c02576 7e',S:'2137bdc',T:'02 1d',U:'09db2',V:'0d2',W:'0c7e2',X:'0e 2c',Y:'072 7d',Z:'02ce',0:'139db51',1:'31d ce',2:'3158ce',3:'0157bdc',4:'068 2e',5:'2067bdc',6:'1369db76',7:'02d',8:'137bd973 751',9:'b51378bd','/':'c2','.':'ad','-':'68'}
let root
// Record complete assemblies while their unnamed fasteners and fittings
// are still together. The viewer separates them after resolving saved cameras.
const layerParts=new Map()
function captureLayer(key){
 const source=root,start=source.children.length
 return ()=>{
  if(!layerParts.has(key))layerParts.set(key,[])
  layerParts.get(key).push(...source.children.slice(start))
 }
}
function group(name){root=new T.Group();root.name=name;boat.add(root)}
function add(g,c,x=0,y=0,z=0,name=''){let m=new T.Mesh(g,M[c]??=new T.MeshStandardMaterial({color:'#'+c,metalness:c==C?.57:.035,roughness:c==C?.24:c==W?.34:.57,side:T.DoubleSide,transparent:c==glass,opacity:c==glass?.51:1}));m.position.set(x,y,z);m.name=name;root.add(m);return m}
function box(x,y,z,l,h,w,c=W,r=0,n){return add(r?new RoundedBoxGeometry(l,h,w,2,r):new T.BoxGeometry(l,h,w),c,x,y,z,n)}
function rod(a,b,r=.013,c=C,r2=r){let d=V(...b).sub(V(...a)),m=add(new T.CylinderGeometry(r2,r,d.length(),20),c,...V(...a).addScaledVector(d,.5).toArray());m.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());return m}
function pipe(a,r=.013,c=C){return add(new T.TubeGeometry(new T.CatmullRomCurve3(a.map(p=>V(...p))),Math.max(16,a.length*3),r,10),c)}
function grid(rows,c){let g=new T.BufferGeometry(),idx=[],w=rows[0].length;g.setAttribute('position',new T.Float32BufferAttribute(rows.flat(2),3));for(let i=0;i<rows.length-1;i++)for(let j=0;j<w-1;j++){let k=i*w+j;idx.push(k,k+w,k+1,k+1,k+w,k+w+1)}g.setIndex(idx);g.computeVertexNormals();return add(g,c)}
const seq=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n)),mix=(a,b,t)=>a+(b-a)*t
function face(ps,c){let a=ps.map(p=>V(...p)),g=new T.BufferGeometry().setFromPoints(a);g.setIndex(a.slice(2).flatMap((_,i)=>[0,i+1,i+2]));g.computeVertexNormals();return add(g,c)}
// x from transom toward bow, y above water, positive z starboard
const stations=[[0,1.49,-.61,.91],[1,1.57,-.626,.93],[3,1.655,-.658,.97],[4.6,1.676,-.64,1],[5.6,1.65,-.593,1.02],[6.55,1.53,-.532,1.045],[7.25,1.32,-.410,1.07],[7.85,1.04,-.220,1.09],[8.32,.732,.13,1.11],[8.8,.34,.66,1.13],[9.144,0,1.14,1.14]]
const curve=new T.CatmullRomCurve3(stations.map(([x,w,k])=>V(x,w,k))),xs=[...seq(108,t=>curve.getPoint(t).x),6.164,8.98,9.04,9.08,9.11,9.13,9.14,9.143].sort((a,b)=>a-b)
// Bring the topsides in from maximum beam. Fade the adjustment before the
// pulpit and preserve the original underwater stations and rounded stem.
function sideInset(x){
 const t=Math.max(0,Math.min(1,(x-4.45)/(8.65-4.45)))
 return .061*Math.sin(Math.PI*t**1.65)**2
}
function topsides(x,w){
 const t=Math.max(0,Math.min(1,(x-5.6)/3.544))
 return w-sideInset(x)+.013*Math.exp(-(((x-6.07)/.42)**2))+.104*Math.sin(Math.PI*t)**2+.255*t**4*Math.sqrt(1-t)
}
function hull(x){let lo=0,hi=1;for(let i=0;i<20;i++){let u=(lo+hi)/2;if(curve.getPoint(u).x<x)lo=u;else hi=u}let {y:w,z:k}=curve.getPoint(hi),h=.91+.23*x/9.144,ch=Math.min(k+w*.265,k+(h-k)*.57);const beam=topsides(x,w);return [[x,k,0],[x,ch,w*.922],[x,Math.max(ch,.045),w*.947],[x,Math.max(.045,h-(.225+.119*Math.sin(1.83*x/9.144)),ch+(h-ch)*.38),beam*.987],[x,h,beam]]}
group('Hull • V bottom and transom')
// The transom falls forward below the blue stripe. Blend the aft sections
// into the original lines before the first pair of through-hulls.
// Rail datum follows the rack top with clearance for the lower rubber lip.
// Ease the offset out into the existing stem without lowering the walking decks.
const rackTop=.773,railY=rackTop+.029
const railDrop=x=>(.91-railY)*(1+Math.cos(P*T.MathUtils.clamp(x/9.144,0,1)))/2
const railAt=x=>hull(x)[4][1]-railDrop(x)
const stripeY=railY-.225
const sternRake=.205
const sternX=y=>sternRake*(.37-y)
const aftPoint=(y,z)=>[sternX(y),y,z]
for(let s of S){
 const rows=xs.map(x=>hull(x).map(([x,y,z],i)=>{
  if(i>=3)y-=railDrop(x)
  const f=Math.max(0,1-x/.4)
  const width=i===2||i===3?mix(z,1.481,f):z
  return [x+(i===4?0:sternX(y)*f),y,width*s]
 }))
 for(let i=0;i<4;i++){
  const col=[B,B,W,N][i]
  // Paint the intact skin. A horizontal chine return still has width,
  // even when both ends are at the same height above the waterline.
  const skin=grid(rows.map(row=>row.slice(i,i+2)),col)
  const {index,attributes:{normal}}=skin.geometry
  root.remove(skin)
  const vertices=rows.flatMap(row=>{
   const [x,y]=row[4]
   const bottom=.045+.32*T.MathUtils.smoothstep(x,7.1,8.585)
   const stripe=mix(y-.225-.119*Math.sin(1.83*x/9.144),.795,T.MathUtils.smoothstep(x,7.7,8.9))
   return row.slice(i,i+2).map(p=>[...p,p[1]-bottom,p[1]-stripe])
  })
  vertices.forEach((v,j)=>{
   for(const d of [3,4])if(Math.abs(v[d])<1e-9)v[d]=0
   v.push(...V().fromBufferAttribute(normal,j).toArray())
  })
  // Interpolate the original normals so a color boundary creates no crease.
  function splitPaint(poly,d){
   const low=[],high=[]
   poly.forEach((a,j)=>{
    const b=poly[(j+1)%poly.length]
    if(a[d]<=0)low.push(a)
    if(a[d]>=0)high.push(a)
    if(a[d]*b[d]<0){
     const [u,v]=a[d]<0?[a,b]:[b,a]
     const t=u[d]/(u[d]-v[d])
     const point=u.map((value,k)=>mix(value,v[k],t))
     low.push(point);high.push(point)
    }
   })
   return [low,high]
  }
  const bands=[[],[],[]]
  for(let j=0;j<index.count;j+=3){
   const triangle=[0,1,2].map(k=>vertices[index.getX(j+k)])
   const [black,upper]=splitPaint(triangle,3)
   const [cream,navy]=splitPaint(upper,4)
   for(const [k,poly] of [black,cream,navy].entries()){
    for(let t=2;t<poly.length;t++)bands[k].push(poly[0],poly[t-1],poly[t])
   }
  }
  bands.forEach((points,k)=>{
   if(!points.length)return
   const g=new T.BufferGeometry()
   g.setAttribute('position',new T.Float32BufferAttribute(points.flatMap(p=>p.slice(0,3)),3))
   g.setAttribute('normal',new T.Float32BufferAttribute(points.flatMap(p=>p.slice(5)),3))
   g.normalizeNormals()
   g.setIndex(points.map((_,j)=>j))
   add(g,[B,W,N][k]).name=(s<0?'Port':'Starboard')+['BottomPaint','CreamHull','BowStripe'][k]+i
  })
  const [a,b]=rows[0].slice(i,i+2)
  if(s===1&&i===3){
   for(const [j,k] of [[0,.686],[1.246,1.481]])face([aftPoint(stripeY,j),aftPoint(stripeY,k),[0,railY,k],[0,railY,j]],N)
  }else{
   const rim=[a,b,[b[0],b[1],0]]
   if(i)rim.push([a[0],a[1],0])
   face(rim,col).name=(s<0?'Port':'Starboard')+'Transom'+i
  }
 }
 // The painted hull stays intact inside. Split the outer half-round at
 // each hull triangle diagonal so even the two lips follow the skin.
 const bottomRows=rows.filter(a=>a[0][0]<7.95)
 for(const station of [.42,.72]){
  const profile=[]
  for(const [i,[a,b]] of bottomRows.entries()){
   const radius=.021,angle=Math.atan2(b[1]-a[1],Math.abs(b[2]))
   const section=(from,to)=>seq(10,u=>{
    const t=station-radius*Math.cos(P*u)/Math.hypot(to[1]-from[1],to[2])
    const x=mix(from[0],to[0],t),y=mix(from[1],to[1],t)
    const depth=radius*Math.sin(P*u)/Math.cos(angle)
    return [x,y-depth,to[2]*t]
   })
   if(i)profile.push(section(a,bottomRows[i-1][1]))
   profile.push(section(a,b))
  }
  const name=(s<0?'Port':'Starboard')+(station<.5?'Inner':'Outer')+'Strake'
  grid(profile,B).name=name
  face(profile[0],B).name=name+'Aft'
  face(profile.at(-1),B).name=name+'Forward'
 }
pipe(rows.map(a=>a[4]),.024,B).name=(s<0?"Port":"Starboard")+"HullRail";pipe(rows.map(a=>a[4].map((v,i)=>i==2?v+s*.019:v)),.009,C)
for(const x of [.42,.59,3.3]){
 if(s>0&&x===.59)continue // larger generator outlet
 if(s>0&&x===.42){
  // The smaller fitting in the stern photo is aft of the generator.
  // Position estimated on the raked topside at the same elevation.
  rod([.19,.19,1.391],[.19,.19,1.479],.016,C).name='AftBilgeOutlet'
  rod([.19,.19,1.479],[.19,.19,1.481],.013,B).name='AftBilgeOutletMouth'
  rod([.19,.19,1.45],[.19,.19,1.469],.032,C,.028).name='AftBilgeFlange'
  add(new T.TorusGeometry(.022,.004,10,36),C,.19,.19,1.47)
  continue
 }
 const z=hull(x)[2][2]*s
 rod([x,.19,z],[x,.19,z+.05*s],.033,C)
 rod([x,.19,z+.05*s],[x,.19,z+.054*s],.019,B)
}
}
// Swept U-bolt normal to the raked stem, with two bedding washers.
{
 const eyeX=8.585
 const seat=d=>V(...hull(eyeX+d)[0])
 const tangent=seat(.025).sub(seat(-.025)).normalize()
 const normal=V(tangent.y,-tangent.x,0)
 const point=(along,out)=>seat(0).addScaledVector(tangent,along).addScaledVector(normal,out).toArray()
 for(const d of [-.034,.034]){
  rod(point(d,-.014),point(d,.002),.019,K)
  rod(point(d,.002),point(d,.008),.018,C,.014)
 }
 pipe([point(-.034,-.022),...seq(18,t=>point(-.034*Math.cos(t*P),.041+.034*Math.sin(t*P))),point(.034,-.022)],.0075,C).name='BowEye'
}
group('Cockpit • removable sole and aft bench')
export const openings=[]
function movable(name,p,axis,amount,build){
 const i=root.children.length
 build()
 const g=new T.Group()
 g.name=name;g.position.set(...p)
 for(const m of root.children.slice(i)){m.position.sub(g.position);g.add(m)}
 root.add(g)
 openings.push({g,axis,amount})
}
// Render the outward faces of the closed extrusions once so the back
// surface doesn't double the smoke tint. All six pulls are through-bores.
const smoke=new T.MeshStandardMaterial({color:0x192a37,roughness:.18,transparent:true,opacity:.52,depthWrite:false,side:T.FrontSide})
function fingerHole(shape,u,v){
 const bore=new T.Path()
 bore.absarc(u,v,.014,0,2*P,true)
 shape.holes.push(bore)
 return shape
}
function slot(x,y,l,h){
 let a=seq(20,t=>[x+(l-h)/2+h*.5*Math.cos((t-.5)*P),y+h*.5*Math.sin((t-.5)*P)])
 return [...a,...a.map(([u,v])=>[2*x-u,2*y-v])]
}
// Hard chine mouldings. A station is an X,Y outline swept across a beam interval.
function mould(outline,z0,z1,c=W){
 let a=new T.Shape(outline.map(([x,y])=>new T.Vector2(x,y)))
 return add(new T.ExtrudeGeometry(a,{depth:z1-z0,bevelEnabled:false}),c,0,0,z0)
}
// Sole returns around the dropped locker tub.
box(.297,.615,-1.284,.594,.068,.356)
// Sole ends at the deck wall. The space behind it is open below to
// the engine room and enclosed above by the starboard handrail plinth.
const landingEnd=.22, landingHeight=1.059
const landingSole=new T.Shape([[0,.804],[landingEnd,.804],[landingEnd,.681],[.594,.681],[.594,1.462],[0,1.462]].map(p=>new T.Vector2(...p)))
slab(landingSole,.649,.068,W,0)
root.children.at(-1).name='BoardingSole'
mould([[.012,.581],[.012,.91],[.092,1.047],[landingEnd-.01,1.047],[landingEnd-.01,.581]],.792,.804).name='BoardingWall'
box(landingEnd-.005,.615,.7365,.01,.068,.111,W)
// The cushion projects over the recessed tub. The sole fills the strip
// behind the fixed engine hatch, and the pin sits just clear of the wall.
const benchFace=.521,benchInner=benchFace-.027,benchPin=benchFace+.011
box((.594+benchFace)/2,.615,-.2125,.594-benchFace,.068,1.787,W,0,'BenchSoleReturn')

// Shared plane from the aft rub rail to the bench and boarding tread.
const grabSetback=.0254 // Fore-aft inset above the transom fascia, both quarters.
const stepX=.169*(landingHeight-.912)/.462
const fasciaAngle=Math.atan2(stepX,landingHeight-railY)
const fasciaPoint=(y,z,d=0,v=0)=>[
 (y-railY)*Math.tan(fasciaAngle)-d*Math.cos(fasciaAngle)+v*Math.sin(fasciaAngle),
 y+d*Math.sin(fasciaAngle)+v*Math.cos(fasciaAngle),z]
// Forward rake from vertical, estimated from the port quarter photograph.
const doorRake=14*P/180,doorX=y=>1.735+(y-.621)*Math.tan(doorRake)
const headerShift=doorX(1.94)-1.966
const lockerStep=4*.0254, lockerFace=1.35, ledgeBack=lockerFace+lockerStep
const serviceEdge=lockerFace-lockerStep-.032, halfPanel=(serviceEdge+.004)/2
for(const s of S){
 const outer=1.4555,inner=serviceEdge+.003
 box(1.195,.615,(outer+inner)*s/2,1.203,.068,outer-inner,W,.003)
}
const cockpitPanels=[]
function servicePanel(name,a,b,z,width,pulls){
 movable(name,[a,.652,z],'rz',1.48,()=>{
  const x=(a+b)/2
  box(x,.615,z,b-a-.004,.06,width,K)
  box(x,.647,z,b-a-.01,.01,width-.01,W,0,name+'Gelcoat')
  for(const pull of pulls){
   rod([b-.092,.652,pull],[b-.092,.656,pull],.035,C).name=name+'Pull'+(pull<0?'Port':'Starboard')
   box(b-.092,.657,pull,.012,.003,.041,K)
  }
 })
 cockpitPanels.push({panel:openings.at(-1).g,a,b,z,width,pulls})
 return openings.at(-1)
}
servicePanel('AftEngine',.595,1.201,0,2*serviceEdge,[-halfPanel,halfPanel])
box(1.752,.614,0,.082,.062,2*serviceEdge,F)
servicePanel('StarboardFuel',1.207,1.709,halfPanel,serviceEdge-.004,[halfPanel])
const portCover=servicePanel('PortFuel',1.207,1.709,-halfPanel,serviceEdge-.004,[-halfPanel])
// Lift the removable panel just above the sole and draw it out from
// beneath the lowest ladder tread before tipping it up for inspection.
portCover.pose=t=>{
 const lift=Math.min(1,t/.19),slide=T.MathUtils.clamp((t-.19)/.31,0,1)
 portCover.g.position.set(1.207-.273*slide,.652+.086*lift,-halfPanel)
 portCover.g.rotation.z=portCover.amount*Math.max(0,2*t-1)
}
// Bench locker. Preserve the port fill chase and the outboard boarding passage.
mould([[stepX,.613],[stepX,landingHeight],[.086,1.059],[.086,.969],[.122,.969],[.122,.613]],-lockerFace,.681)
const floorY=.649-2*.0254, rimY=1.058
const wallY=(floorY+rimY)/2, wallH=rimY-floorY
box((benchFace+benchInner)/2,wallY,-.347,benchFace-benchInner,wallH,2.056,W,.005,'BenchFront')
// Looking aft, the two monitors sit to the left, above the battery bay.
const monitorStations=[.16,.36]
box(.111,wallY,-.2125,.022,wallH,1.787,W)
for(let z of [-1.364,-1.095])box((.122+benchInner)/2,wallY,z,benchInner-.122,wallH,.022,W,.004)
// Through opening in the starboard end of the bench tub.
{
 const end=new T.Shape([ [.122,floorY],[benchInner,floorY],[benchInner,rimY],[.122,rimY] ].map(p=>new T.Vector2(...p)))
 const hole=new T.Path()
 hole.absarc(.18,.798,.035,0,2*P,true)
 end.holes.push(hole)
 add(new T.ExtrudeGeometry(end,{depth:.022,bevelEnabled:false,curveSegments:32}),W,0,0,.659,'StarboardLockerEnd')
}
{
 const panel=new T.Shape([[.101,-.681],[benchFace,-.681],[benchFace,1.106],[.101,1.106]].map(v=>new T.Vector2(...v)))
 for(const station of monitorStations){
  const cut=new T.Path()
  cut.absarc(.201,-station,.012,0,2*P,true)
  panel.holes.push(cut)
 }
 add(new T.ExtrudeGeometry(panel,{depth:.016,bevelEnabled:false}), '777e81',0,floorY-.016,0,'LockerFloor').rotation.x=-P/2
}
box((.123+benchInner)/2,floorY+.153,-.017,benchInner-.123,.306,.021,W)
const contentStart=root.children.length
for(let z of [-.813,-.285]){
 const h=6*.0254,length=benchInner-.14,x=.134+length/2
 box(x,.67,z,length,.01,.514,W,.004)
 for(let s of S){
  box(x+(length-.01)/2*s,.665+h/2,z,.010,h,.514,W,.004)
  box(x,.665+h/2,z+.252*s,length-.02,h,.01,W,.004)
 }
}
// Two cases with separate lids, terminal boots, restraint straps and recessed handles.
const casesStart=root.children.length
for(let z of [.163,.489]){
 box(.331,.759,z,.191,.187,.294,'202830',.011,'BatteryCase'+(z<.3?'A':'B'))
 box(.331,.853,z,.201,.034,.304,'333c43',.008)
 for(let s of S){
  const v=z+s*.108,c=s<0?'b63d33':B
  rod([.277,.866,v],[.277,.886,v],.017,C)
  box(.278,.889,v,.052,.029,.041,c,.006)
  box(.278,.904,v,.023,.0015,.003,W)
  if(s<0)box(.278,.904,v,.003,.0015,.023,W)
  box(.394,.872,v,.026,.009,.056,K,.003)
  for(let x of [.234,.428])box(x,.768,z+s*.057,.008,.206,.023,B)
  box(.331,.875,z+s*.057,.201,.008,.023,B)
 }
 box(.334,.874,z,.102,.005,.071,'b5c7cc',.002)
 box(.308,.877,z,.034,.002,.067,'386075')
 for(let j=0;j<4;j++)box(.336+j*.01,.877,z,.003,.002,.05,K)
}
const batteryParts=root.children.slice(casesStart)
for(const part of root.children.slice(contentStart))part.position.y+=floorY-.665
// Full-span shelf rests on cleats at the port chase and starboard wall.
for(let z of [-1.069,.644]){
 box(.308,.876,z,.358,.029,.03,D,.002)
 for(let x of [.171,.465])rod([x,.875,z],[x,.875,z+(z<0?.017:-.017)],.004,C)
}
const hingeStations=[-1.05,-.32,.505]
const finishBenchHinges=captureLayer('Bench')
for(const [i,z] of hingeStations.entries()){
 rod([benchPin,rimY+.01,z-.064],[benchPin,rimY+.01,z+.064],.008,C).name='BenchPin'+i
 box(benchFace+.0015,rimY-.011,z,.003,.036,.104,C,.001)
 box(benchPin-.005,rimY+.005,z,.013,.004,.104,C,.001)
}
finishBenchHinges()

mould([[0,.634],[stepX,.914],[.161,.927],[.218,.661]],1.28,1.45)
// Common marine upholstery. Derive the welting and pleat surfaces from
// the same local cushion coordinates so the trim follows the rounded edges.
function bench(x,y,z,w,folding=false,single=false){
 const thread='d4cfc1',pad='f1eee5',tilt=.145,cs=Math.cos(tilt),sn=Math.sin(tilt)
 const depth=folding?.532:.49,cx=folding?.35:x,bx=x-(single?.218:.26)
 const backPoint=(v,h,d)=>[bx+cs*d-sn*h,y+.291+cs*h+sn*d,v]
 const basePoint=(v,h,d)=>[cx+h,y+d,v]
 const centers=single?[z]:S.map(s=>z+s*w*.261)
 const width=single?.269:w*.298
 function welt(points,r=.003,closed=false){
  // Piecewise linear centerline through dense samples avoids overshooting corners.
  const path=new T.CurvePath()
  const vertices=points.map(a=>V(...a))
  if(closed)vertices.push(vertices[0])
  for(let i=1;i<vertices.length;i++)if(vertices[i].distanceTo(vertices[i-1])>1e-6)
   path.add(new T.LineCurve3(vertices[i-1],vertices[i]))
  add(new T.TubeGeometry(path,Math.max(48,Math.ceil(path.getLength()/.006)),r,8,closed),thread)
 }
 function insert(center,back){
  const point=back?backPoint:basePoint,n=single?2:5
  const a=width/2,lo=back?-.089:-depth/2+.071,hi=back?.043:depth/2-.112,r=.043
  const surface=(u,t,lift=0)=>{
   const k=Math.max(0,Math.abs(u)-a+r)
   const top=hi-r+Math.sqrt(Math.max(0,r*r-k*k))
   const h=mix(lo,top,t)
   const puff=Math.pow(Math.abs(Math.sin((u+a)*P*n/width)),.42)
   const height=(back?.083:.074)+.001+.005*puff*Math.sin(P*t)**.36
   return point(center+u,h,height+lift)
  }
  grid(seq(n*16,i=>seq(16,t=>surface((i*2-1)*a,t))),pad)
  const outline=[...seq(12,t=>surface(-a,t,.001)),...seq(96,t=>surface((2*t-1)*a,1,.001)),...seq(12,t=>surface(a,1-t,.001))]
  // Roll both ends of the piping under the cushion.
  const radius=back?.077:.068,thick=back?.083:.074
  const turn=sign=>seq(16,t=>point(center+sign*a,lo-radius*Math.sin(t*P/2),thick-radius+(radius+.001)*Math.cos(t*P/2)))
  welt([...turn(-1).reverse(),...outline,...turn(1)],.0035)
  for(let i=1;i<n;i++)welt(seq(18,t=>surface(-a+width*i/n,t)),.00095)
 }
 function seat(){
  if(folding){
   const edge=benchPin-.008
   box((.1875+edge)/2,rimY+.01,z,edge-.1875,.02,w-.13,W,.005,'SeatBoard')
   for(const pos of hingeStations)box(edge-.015,rimY+.017,pos,.038,.003,.104,C,.001)
  }
  add(new RoundedBoxGeometry(depth,.148,w-.125,5,.068),W,cx,y,z,folding?"AftSeatCushion":"")
  for(const center of centers)insert(center,false)
  // Front bolster seams continue around the nose from the inset.
  for(const v of single?[z]:centers){
   const end=depth/2-.068
   welt([[cx+end-.045,y+.074,v],...seq(24,t=>basePoint(v,end+.068*Math.sin(P*t),.006+.068*Math.cos(P*t)))],.0018)
  }
 }
 if(folding)movable('AftBench',[benchPin,rimY+.01,z],'rz',-1.89,seat)
 else seat()
 add(new RoundedBoxGeometry(.166,.332,w-.085,5,.077),W,bx,y+.291,z,folding?'FixedAftBack':single?'PedestalBack':'HelmBack').rotation.z=tilt
 for(const center of centers)insert(center,true)
 if(!single)for(const v of centers)welt([backPoint(v,.043,.083),...seq(32,t=>backPoint(v,.089+.077*Math.sin(P*t),.006+.077*Math.cos(P*t))),backPoint(v,.04,-.083)],.0022)
 for(const sign of S){
  // Rounded triangular side panel with a short relieved foot.
  const shape=new T.Shape()
  shape.moveTo(-.263,.33)
  shape.quadraticCurveTo(-.262,.401,-.194,.361)
  shape.lineTo(.126,.069)
  shape.quadraticCurveTo(.164,.035,.154,-.023)
  shape.quadraticCurveTo(.15,-.065,.115,-.065)
  shape.lineTo(.081,-.065)
  if(!single){shape.lineTo(.067,-.051);shape.lineTo(.044,-.079)}
  shape.lineTo(-.133,-.079)
  shape.quadraticCurveTo(-.171,-.079,-.183,-.032)
  shape.lineTo(-.263,.33)
  const edge=z+sign*(w/2-.026),dx=x+(single?.02:0)
  const geom=new T.ExtrudeGeometry(shape,{depth:.032,bevelSize:.015,bevelThickness:.015,bevelSegments:6,curveSegments:16})
  add(geom,W,dx,y,edge-.016,(folding?'BenchSupport':single?'ChairSide':'HelmSide')+(sign<0?'Port':'Starboard'))
  for(const side of S)welt(shape.getPoints(16).map(p=>[dx+p.x,y+p.y,edge+side*.031]),.0027,true)
 }
}
// One continuous molded top over both fuel hoses. Drop the hidden
// bearing surface 1 mm where the hinged seat board rests on the tub.
const chaseEdge=-1.17, tubEdge=-1.084
box((.086+benchFace)/2,landingHeight-.01,(chaseEdge-lockerFace)/2,
 benchFace-.086,.02,lockerFace+chaseEdge,W,0,'PortFillChaseCap')
box((.086+benchInner)/2,rimY-.01,(chaseEdge+tubEdge)/2,
 benchInner-.086,.02,tubEdge-chaseEdge,W,0,'PortBenchSeatLand')
box((.122+benchInner)/2,1.048,.623,benchInner-.122,.02,.109,W,.004)
box(.136,1.048,(tubEdge+.608)/2,.102,.02,.608-tubEdge,W)
const finishBench=captureLayer('Bench')
bench(.337,rimY+.094,-.287,1.892,true)
finishBench()
// Aft-facing stern lamp, fixed to the centerline below the cushion.
{
 const at=(d,z=0)=>fasciaPoint(1.001,z,d)
 const finishSternLight=captureLayer('SternLight')
 rod(at(-.004),at(.014),.046,W).name='SternLightBase'
 rod(at(.014),at(.021),.038,C)
 rod(at(.021),at(.023),.028,K)
 const lens=add(new T.SphereGeometry(.025,32,16),'fff5d9',...at(.023),'Stern white')
 lens.rotation.z=-fasciaAngle
 lens.scale.x=.61
 for(const s of S)rod(at(.021,.033*s),at(.023,.033*s),.0025,F)
 finishSternLight()
}
// The stern return, cockpit cap and rising cabin edge share one profile.
// Short, steep heel, then a second facet into the long cabin rake.
const shoulderStations=[[1.235,1.405],[1.285,1.467],[1.341,1.535],[1.387,1.591],
 [1.441,1.657],[1.569,1.813],[1.69,1.96]]
const shoulderX=y=>shoulderStations.find(p=>p[1]===y)[0]
// Keep all three panes coplanar, including the section inside the head.
const berthWall=6.074,browStart=berthWall+.018
const taper=x=>.074*Math.min(1,Math.max(0,(x-1.038)/(browStart-1.038)))
// The step around the seat continues into the sheer below the windows.
// Match the original deck and its tangent before the aft window cleat.
const heelX=shoulderStations[0][0]
const sheer=x=>{
 const [,h,w]=hull(x)[4], t=T.MathUtils.clamp((x-stepX)/(2.59-stepX),0,1)
 return h+.27*w/1.68-(hull(stepX)[4][1]+.27*hull(stepX)[4][2]/1.68-landingHeight)*(1-t)**2
}
// Match the exterior lower deck over the entire locker opening. Blend
// into the flat landing behind the aft jamb without moving the stair.
const ledgeHeight=x=>mix(landingHeight,sheer(x),T.MathUtils.smoothstep(x,landingEnd,.54))
const lockerRun=seq(52,t=>mix(landingEnd,heelX+.04,t))
const lockerFoot=x=>1.396+.053*T.MathUtils.smoothstep(x,stepX+grabSetback,.518)
const sillWiden=x=>T.MathUtils.smoothstep(x,1.69,2.14)*(1-T.MathUtils.smoothstep(x,2.94,3.85))
const stepShoulder=x=>T.MathUtils.smoothstep(x,.32,1.69)*(1-T.MathUtils.smoothstep(x,1.74,2.14))
// Reduce the tumblehome above the rub rail under the side deck shoes.
// Fade into the original window step and bow without changing the beam.
const deckExtension=x=>.034*T.MathUtils.smoothstep(x,2.65,3.62)*(1-T.MathUtils.smoothstep(x,6.05,7.95))
const halfDeck=x=>deckExtension(x)+.020*stepShoulder(x)+.023*sillWiden(x)+hull(x)[4][2]*(1-.045/1.68)+.022*Math.max(0,(2.59-x)/(2.59-stepX))
// Rational quadratic turns between the flat end and the side.
function cornerArc(a,b,c,t){
 const u=1-t,w=Math.SQRT2*u*t
 return a.map((v,i)=>(u*u*v+w*b[i]+t*t*c[i])/(u*u+w+t*t))
}
const transomRadius=.034,grabRadius=.015,turnSteps=12
const sternTurn=seq(turnSteps,t=>t)
const fascia=grid([[-1.49,1.49].map(z=>[0,railY,z]),
 S.map(s=>[stepX,landingHeight,s*(halfDeck(stepX)-transomRadius)])],W)
fascia.name='TransomFascia'
// Narrow continuation of the side deck, widening at the transom return.
const stepLip=x=>mix(.021,.016,T.MathUtils.smoothstep(x,stepX,heelX))
const revealRise=.004
// The wall above the horizontal break sits inboard of the lower skin.
const wallStep=.008
const browSection=[[1.591,0],[1.621,0],[1.624,0],[1.6255,-.0005],
 [1.6262,-.002],[1.6262,-.006],[1.6269,-.0075],[1.6284,-wallStep],[1.657,-wallStep]]
function browStrip(bottom,top,s,wrap=0,lateral=1){
 return browSection.map(([y,d])=>{
  const t=(y-1.591)/.066
  return [mix(bottom[0],top[0],t)-wrap*d,y,mix(bottom[2],top[2],t)+s*lateral*d]
 })
}
const wallRadii=[0,.026,.033,.036,.028,.023,0]
const wallCorner=(p,i,s)=>[p[0]+(i===4?wallStep:0),p[1],p[2]-s*(wallRadii[i]+(i===4?wallStep:0))]
const cabinWidth=(x,y)=>{
 const fair=1.49+.113*(1.96-y)-taper(x)*(1-.47*Math.max(0,(y-1.657)/.303))
 // Tuck the aft corner under the wing, fading into the full window frame.
 const end=y<=1.535?2.59:2.652
 const u=T.MathUtils.clamp((end-x)/(end-heelX),0,1)
 // Let the cabin rise from the inside of the cap without a neck at the heel.
 const relief=.048*(1-T.MathUtils.smoothstep(y,1.405,1.591))
 return fair-(.053+relief)*u*(2-u)
}
const capHeight=x=>1.374+.031*(x-.169)/(heelX-.169)
// The roll above the vents and the ledge under the fill are one molding.
const capBreadth=x=>{
 const d=x-.169
 return 1.474+d*(.074-.009*d)
}
const heelPoint=[heelX,1.405,cabinWidth(heelX,1.405)]
const rising=shoulderStations.slice(1).map(([x,y])=>[x,y,cabinWidth(x,y)])
for(let s of S){
 const profile=[heelPoint,...rising]
 for(let i=1;i<profile.length;i++){
  const inner=x=>1.3786+.0374*T.MathUtils.clamp((x-heelX)/.455,0,1)
  const ends=profile.slice(i-1,i+1).map(([x,y,w])=>[[x,y,s*inner(x)],[x,y,s*w]])
  const rows=i===4?[0,.24,1].map(k=>{
   const point=(pair,j)=>pair[0].map((a,n)=>mix(a,pair[1][n]-(n===2?s*(j===4?.036:wallRadii[j]):0),k))
   return browStrip(point(ends[0],3),point(ends[1],4),s,1,0)
  }):ends.map(([inner,outer],j)=>{
   const level=i-1+j
   return [[inner[0]+(level===4?wallStep:0),inner[1],inner[2]],wallCorner(outer,level,s)]
  })
  grid(rows,W).name=(s<0?'Port':'Starboard')+'Return'+(i+3)
 }
 // The hatch faces and door jamb share a plane. Only the low bulwark
 // above the boarding tread steps outboard, leaving the shoulder flush.
 const side=s<0?'Port':'Starboard'
 const heel=heelX+.04
 const wall=new T.Shape([[stepX,.648],[stepX,landingHeight-.016],...lockerRun.map(x=>[x,ledgeHeight(x)-.016]),
   [heel,1.327],[heelX,1.405],...rising.slice(0,3),...browStrip(rising[2],rising[3],s,1,0).slice(1).map(([x,y])=>[x,y]),...rising.slice(4),[doorX(1.96)+.035,1.96],[doorX(.653)+.045,.653]].map(([x,y])=>new T.Vector2(x,y)))
 // Flare the bulwark out toward the step, keeping the deck fill inside the cap.
 const footX=stepX+grabSetback

 // The grab rail sits on a full-width transom end. Keep the inside
 // nearly plumb there and open the step gradually toward the cabin.
 const sideY=capHeight
 const sternXAt=y=>grabSetback+.169*(y-.912)/.462
 const innerAt=(x,y)=>{
  const t=T.MathUtils.clamp((x-sternXAt(y))/(heelX-sternXAt(y)),0,1)
  const base=ledgeHeight(x),h=T.MathUtils.clamp((y-base)/(sideY(x)-base),0,1)
  // Keep a flat landing at the locker. The rail backing needs extra
  // depth at the transom, then the foot of the liner moves outboard.
  const foot=lockerFoot(x)
  return mix(foot,1.382-.0114*t,h)
 }
 // Outside face turns in above the sheer ledge. The aft end follows
 // the inclined stern face, then blends into the cabin at the forward end.
 const capRow=t=>{
  const x=mix(.169,heelX,t),y=sideY(x),u=mix(stepX,heelX,t)
  const edge=sheer(u),z=halfDeck(u)
  const width=capBreadth(x)
  const lift=revealRise*T.MathUtils.smoothstep(t,0,.14)
  const radius=.014
  const p=(v,w)=>[x+grabSetback*(1-t)**2-(1-t)*(y-v)*.169/.462,v,s*w]
  return [[u,edge,s*z],[u+(1-t)*(grabSetback+lift*.169/.462),edge+lift,s*(z-stepLip(u))],
    p(y-radius,width),...seq(5,k=>p(y-radius+radius*Math.sin(k*P/2),width-radius+radius*Math.cos(k*P/2))),
    p(y,width-radius-mix(.008,capBreadth(heelX)-radius-heelPoint[2],t)),
    p(y,innerAt(x,y)+.008)]
 }
 const straight=seq(36,capRow)
 // Larger outside radius on the lower ledge, tighter above the shelf.
 // The return dies into the top roll before the non-skid begins.
 const cap=sternTurn.slice(0,-1).map(t=>straight[0].map((p,j)=>{
  const radius=j===0?transomRadius:j<10?grabRadius:0
  const q=straight[1][j]
  return radius?cornerArc([p[0],p[1],p[2]-s*radius],p,q,t):p.map((v,k)=>mix(v,q[k],t))
 })).concat(straight.slice(1))
 const station=i=>i<turnSteps?i/turnSteps/36:(i-turnSteps+1)/36
 for(const [i,j,part] of [[0,2,'Reveal'],[1,3,'Flare'],[2,10,'Roll'],[9,11,'Cap']])
  grid(cap.map(r=>r.slice(i,j)),W).name=side+'Coaming'+part
 const aftEdge=cap[0]
 const innerPoint=(x,y)=>[x,y,s*innerAt(x,y)]
 // A rolled inner lip runs continuously into the liner. Sweep the
 // same sections down to the step so no extruded triangle crosses it.
 const lip=cap.map((r,i)=>{
  const [x,y]=r.at(-1)
  const radius=.008
  return seq(6,k=>{
   const v=y-radius*(1-Math.cos(k*P/2))
   const u=x-(y-v)*.169/.462*(1-station(i))
   return [u,v,s*(innerAt(u,v)+radius*(1-Math.sin(k*P/2)))]
  })
 })
 grid(lip,W).name=side+'InnerRoll'
 const liner=lip.map((r,i)=>{
  const [x,y]=r.at(-1)
  const foot=mix(footX,heelX,station(i))
  return seq(12,k=>innerPoint(mix(foot,x,k),mix(ledgeHeight(foot),y,k)))
 })
 grid(liner,W).name=side+'CoamingLiner'
 // Trace both radii around the flat end, including the actual liner
 // boundary. A straight chord across the lip would leave a thin fin.
 // Leave a flat shelf above the inlet and fills. Its outer edge
 // meets the reveal and its inner edge meets the existing landing.
 const toe=aftEdge[1]
 grid([[aftEdge[0],[stepX,landingHeight,s*ledgeBack]],
       [toe,[footX,landingHeight,s*ledgeBack]]],W).name=side+'GrabShelf'
 const endLoop=[...aftEdge.slice(1,-1),...lip[0],...liner[0].slice(0,-1).reverse()]
 const hub=[sternXAt(1.21),1.21,s*1.426]
 grid([...endLoop,endLoop[0]].map(p=>[p,hub]),W).name=side+'GrabFace'
 const corner=liner.at(-1)
 const close=corner.map(([,y])=>{
  const u=mix(heel,heelX,Math.max(0,(y-1.327)/.078))
  return [innerPoint(u,y),[u,y,s*lockerFace]]
 })
 grid(corner.map((p,i)=>[p,close[i][0]]),W)
 grid(close,W)
 face([...close.at(-1),[heelX,1.405,s*lockerFace],...lip.at(-1)],W)
 const run=s>0?lockerRun:[stepX,...lockerRun]
 const section=run.map(x=>[x,ledgeHeight(x)])
 // Close the inboard face down to the flat fuel chase beside the bench.
 section.push(...run.slice().reverse().map(x=>[x,x<=benchFace?landingHeight-.016:ledgeHeight(x)-.016]))
 mould(section,...[s*lockerFace,s*ledgeBack].sort((a,b)=>a-b)).name=side+'LockerStep'
 for(let [x,y,l,h,label] of [[.853,.863,.621,.204,'Lower'],[1.464,1.349,.256,.137,'Upper']]){
  let cut=slot(x,y,l,h)
  wall.holes.push(new T.Path(cut.map(a=>new T.Vector2(...a))))
  let outline=slot(x,y,l+.025,h+.025).map(([a,b])=>[a,b,(1.346)*s])
  pipe([...outline,outline[0]],.009,W)
  // Carry the molded white liner from the hatch reveal to the back.
  const battery=s>0&&label==='Lower'
  const back=battery?1.461:label==='Upper'?1.425:1.457
  grid([...cut,cut[0]].map(([u,v])=>[[u,v,s*1.416],[u,v,s*back]]),W).name=side+label+'Liner'
  const ends=[s*back,s*(back+(battery?.01:.018))].sort((a,b)=>a-b)
  mould(slot(x,y,l+.035,h+.035),ends[0],ends[1],W).name=side+label+'Back'
  let hinge=y-h/2
  movable((s<0?'Port':'Starboard')+label,[x,hinge,(1.339)*s],'rx',-s*1.53,()=>{
   const shape=new T.Shape(slot(x,y,l-.004,h-.004).map(p=>new T.Vector2(...p)))
   const door=add(new T.ExtrudeGeometry(fingerHole(shape,x,y+h*.26),{depth:.01,bevelEnabled:false,curveSegments:24}),
    G,0,0,1.341*s-.005,side+label+'Acrylic')
   door.material=smoke
  })
  root.children.at(-1).userData.fingerHole=[0,h*.76,.002*s]
  for(let a of [-1,1])rod([x+a*l*.26-.023,hinge,(1.338)*s],[x+a*l*.26+.023,hinge,(1.338)*s],.01,C)
 }
 add(new T.ExtrudeGeometry(wall,{depth:.066,bevelEnabled:false}),W,0,0,s>0?lockerFace:-1.416,side+'CockpitWall')

}
// Looking into the port locker, forward is right. Receptacle style estimated.
{
 const x=1.005,y=.863
 const finishShorePower=captureLayer('ShorePower')
 box(x,y,-1.453,.092,.142,.012,K,.006,'PortLockerOutlet')
 box(x,y,-1.445,.084,.133,.008,W,.003)
 for(const a of S){
  const h=y+a*.029
  box(x,h,-1.439,.04,.05,.007,'d7d5c9',.003)
  for(const b of S)box(x+b*.007,h+.005,-1.435,.003,.012,.002,K,.001)
  rod([x,h-.011,-1.436],[x,h-.011,-1.434],.0035,K)
  rod([x,y+a*.06,-1.442],[x,y+a*.06,-1.439],.003,C)
 }
 finishShorePower()
}
// Local +Z points aft and up, normal to the sloped starboard return.
{
 const parent=root
 root=new T.Group()
 root.name='ShorePowerInlet'
 root.rotation.set(0,-P/2,-fasciaAngle,'ZYX')
 root.position.set(...fasciaPoint(landingHeight-.072,1.418))
 parent.add(root)
 const puck=(z,r,h,c)=>add(new T.CylinderGeometry(r,r,h,48),c,0,0,z).rotateX(P/2)
 box(0,0,.002,.119,.122,.006,B,.003)
 box(0,0,.007,.116,.119,.007,C,.003)
 for(const s of S)for(const t of S)rod([s*.049,t*.054,.009],[s*.049,t*.054,.012],.004,F)
 puck(.013,.052,.009,C);puck(.018,.046,.006,K);puck(.022,.04,.005,W)
 for(const a of [0,2*P/3,4*P/3]){
  box(.022*Math.sin(a),.022*Math.cos(a),.031,.012,.0025,.015,'b79b5e').rotation.z=-a
 }
 rod([-.042,.054,.023],[.042,.054,.023],.006,C)
 movable('ShorePowerCover',[0,.054,.023],'rx',-1.99,()=>{
  box(0,.048,.031,.05,.015,.017,C,.004)
  add(new T.CylinderGeometry(.053,.053,.016,48,1,true),C,0,0,.033).rotateX(P/2)
  puck(.042,.053,.003,C);puck(.044,.045,.003,'95a7b0')
  box(0,-.05,.041,.033,.012,.013,C,.004)
  for(let i=0;i<32;i++){
   const a=i*P/16
   box(.052*Math.cos(a),.052*Math.sin(a),.034,.005,.004,.015,C,.001).rotation.z=a
  }
  box(0,.022,.051,.023,.063,.009,C,.004)
  rod([0,-.004,.055],[0,-.004,.058],.005,K)
  rod([-.019,.049,.052],[.019,.049,.052],.005,C)
 })
 // The grab rail stays on the steeper upper wall.
 root=new T.Group()
 parent.add(root)
 root.name='BoardingGrabRail'
 root.rotation.set(0,-P/2,-Math.atan(.169/.462),'ZYX')
 root.position.set(grabSetback+.169*.041/.462,.953,1.4015)
 const grabX=.018
 for(const y of [.134,.323]){
  const z=.011+(y===.134?0:.024)
  box(grabX,y,.003,.045,.045,.008,C,.004)
  rod([grabX,y,.006],[grabX,y,z+.032],.011)
 }
 pipe([[0,.134,.023],[0,.144,.044],[0,.169,.049],[0,.29,.066],[0,.315,.064],[0,.323,.046]],.011).position.x=grabX
 root.translateY(.081-.014*Math.sin(Math.atan(.169/.462)))
 root=parent
}
// Wall-mounted ship's bell on the starboard cockpit return.
{
 const x=1.708,y=1.689,z=1.221,bronze='463a32',edge='695441'
 const profile=[[.002,.117],[.022,.117],[.033,.114],[.038,.11],[.04,.101],
  [.044,.081],[.051,.056],[.059,.036],[.067,.023],[.079,.009],[.081,.003],
  [.08,0],[.074,0],[.073,.005],[.06,.021],[.052,.036],[.044,.057],
  [.034,.099],[.03,.106],[.002,.109]]
 const swing=new T.Group(),tongue=new T.Group()
 swing.name='BellSwing'
 tongue.name='ClapperSwing'
 swing.position.set(x,y+.144,z)
 tongue.position.y=-.04
 root.add(swing)
 swing.add(tongue)
 const first=root.children.length
 const bell=add(new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),64),bronze,x,y,z,'CockpitBell')
 bell.material.metalness=.65
 bell.material.roughness=.39
 for(const [r,h] of [[.079,.008],[.041,.099],[.033,.114]])
  add(new T.TorusGeometry(r,.0013,8,56),edge,x,y+h,z).rotation.x=P/2
 rod([x,y+.105,z],[x,y+.144,z],.005,bronze)
 for(const h of [.12,.127])rod([x,y+h,z],[x,y+h+.004,z],.009,edge)
 for(const piece of root.children.slice(first))swing.attach(piece)
 tongue.attach(rod([x,y-.026,z],[x,y+.104,z],.005,bronze))
 tongue.attach(add(new T.SphereGeometry(.013,24,16),bronze,x,y-.029,z,'BellClapper'))
 rod([x,y+.144,z],[x,y+.152,z],.005,bronze)
 for(const [h,r] of [[.144,.011],[.16,.008]])
  add(new T.SphereGeometry(r,24,16),bronze,x,y+h,z)
 rod([x,y+.155,z],[x,y+.159,z],.009,edge)
 box(x,y+.144,(z+1.342)/2,.014,.011,1.342-z,bronze,.002,'BellArm')
 box(x,y+.088,1.343,.014,.227,.014,bronze,.003,'BellBracket')
 box(x,y+.144,1.338,.032,.019,.021,bronze,.003)
 for(const h of [.181,.055])rod([x,y+h,1.335],[x,y+h,1.332],.004,edge)
 for(const s of S){
  pipe([[x,y-.022,1.343],[x+s*.027,y-.006,1.343],[x+s*.045,y+.022,1.343]],.006,bronze)
  mould([[x+s*.032,y+.021],[x+s*.049,y+.044],[x+s*.054,y+.013],[x+s*.04,y+.004]],1.336,1.35,bronze)
 }
}
// The sloped aft wings are continuous with the bridge side returns.
group('Swim platform • stepped transom')
// Rounded stern corners and a continuous bumper swept around the landing.
const cornerPath=s=>seq(16,t=>[-.784-.112*Math.cos(t*P/2),s*(1.369+.112*Math.sin(t*P/2))])
const perimeter=[[sternX(.173),-1.481],...cornerPath(-1).reverse(),...cornerPath(1),[sternX(.173),1.481]]
// Open-ended molded channels. The 6 mm edge roll leaves 50 mm clear.
const swimRails=[-.206,.206],pinX=-.798,pinY=.194,channelY=.169
const slots=swimRails.flatMap(z=>[[-.896,z-.031],[-.565,z-.031],[-.565,z+.031],[-.896,z+.031]])
const deckEdge=perimeter.slice()
deckEdge.splice(1+cornerPath(-1).length,0,...slots)
// Open the U-shaped skirt toward the hull. Retain material locally at
// the ladder recesses, but leave the space beneath both steps open.
const recess=new T.Path()
recess.moveTo(.04,-1.416)
recess.lineTo(-.764,-1.416)
recess.quadraticCurveTo(-.846,-1.416,-.846,-1.334)
recess.lineTo(-.846,-.348)
recess.bezierCurveTo(-.846,-.298,-.529,-.313,-.529,-.253)
recess.lineTo(-.529,-.159)
recess.quadraticCurveTo(-.529,-.142,-.553,-.142)
recess.lineTo(-.822,-.142)
recess.quadraticCurveTo(-.846,-.142,-.846,-.118)
recess.lineTo(-.846,.118)
recess.quadraticCurveTo(-.846,.142,-.822,.142)
recess.lineTo(-.553,.142)
recess.quadraticCurveTo(-.529,.142,-.529,.159)
recess.lineTo(-.529,.253)
recess.bezierCurveTo(-.529,.313,-.846,.298,-.846,.348)
recess.lineTo(-.846,1.334)
recess.quadraticCurveTo(-.846,1.416,-.764,1.416)
recess.lineTo(.04,1.416)
const inner=recess.getPoints(16)
const landing=new T.Shape([...deckEdge.map(([x,z])=>new T.Vector2(x,z)),...inner.slice().reverse()])
slab(landing,.203,.112,W,.006)
const landingMesh=root.children.at(-1)
landingMesh.name='RakedLanding'
const lp=landingMesh.geometry.attributes.position
for(let i=0;i<lp.count;i++)if(lp.getX(i)>0)
 lp.setX(i,sternX(.203-lp.getZ(i))+.001)
landingMesh.geometry.computeVertexNormals()
// Terminate the deck laminate at the risers instead of spanning the cavity.
const skin=new T.Shape(inner.map(p=>new T.Vector2(Math.min(p.x,-.566),p.y)))
// Clip the two long straight side runs without moving their corner radii.
skin.lineTo(-.566,.247)
skin.lineTo(-.417,.247)
skin.lineTo(-.417,-.247)
skin.lineTo(-.566,-.247)
skin.closePath()
slab(skin,.203,.029,W,.006)
root.children.at(-1).name='PlatformUnderside'
const band=perimeter.map(([x,z],i)=>{
 const a=perimeter[Math.max(0,i-1)],b=perimeter[Math.min(i+1,perimeter.length-1)]
 const n=V(a[1]-b[1],0,b[0]-a[0]).normalize()
 const h=.149+.031*Math.max(0,x+.784)
 return [[-.003,.025],[.012,.025],[.022,.016],[.023,.007],[.023,-.007],[.022,-.016],[.012,-.025],[-.003,-.025]].map(([r,dy])=>[x+n.x*r,h+dy,z+n.z*r])
})
for(let i=0;i<7;i++)grid(band.map(row=>row.slice(i,i+2)),i===3?C:B)
// Two boarding steps with a recessed center channel and a sloping upper transom.
// Shared bore centers keep the pan and the step skin underneath aligned.
function weep(s){
 const hole=new T.Path()
 hole.absarc(-.476,s*.494,.008,0,2*P,true)
 return hole
}
// Thin skins follow the outside profile, with no transom-facing panel.
function sternSkin(profile,lo,hi){
 mould(profile,lo,hi).name='SternStep'
}
for(const s of S){
 const [lo,hi]=s<0?[-1.383,-.247]:[.247,1.383]
 sternSkin([[-.569,.207],[-.546,.489],[-.54,.502],[-.532,.49],[-.555,.207]],lo,hi)
 const tread=new T.Shape([[-.54,lo],[-.296,lo],[-.296,hi],[-.54,hi]].map(p=>new T.Vector2(...p)))
 tread.holes.push(weep(s))
 slab(tread,.502,.012,W,0)
 root.children.at(-1).name='SternStep'
 rod([-.54,.493,s*.248],[-.54,.493,s*1.341],.009,W)
 // Short cheeks close only the change in depth beside the folded ladder.
 sternSkin([[-.569,.207],[-.546,.489],[-.54,.502],[-.416,.502],[-.427,.207]],s<0?-.247:.235,s<0?-.235:.247)
}
sternSkin([[-.427,.207],[-.416,.502],[-.296,.502],[-.29,.49],[-.403,.49],[-.414,.207]],-.247,.247)
sternSkin([[-.296,.502],[-.014,railY],[.002,railY],[-.29,.49]],-1.383,.579)
box(-.422,.354,0,.022,.29,.476,W,.009).rotation.z=-.037
for(let s of S){
 box(-.437,.355,s*.239,.038,.292,.019,W,.009)
 rod([-.435,.371,.141*s],[-.49,.371,.141*s],.009,C)
 rod([-.435,.371,.141*s],[-.444,.371,.141*s],.022,C)
}
rod([-.49,.371,-.141],[-.49,.371,.141],.011,C)
// Scalloped aft face with a setback over the ladder recess.
const rack=new T.Shape()
rack.moveTo(-.037,-.584)
rack.lineTo(-.436,-.584)
rack.quadraticCurveTo(-.509,-.584,-.509,-.515)
for(let [x,z] of [[-.535,-.259],[-.48,-.241],[-.48,.241],[-.535,.259],[-.509,.515]])rack.lineTo(x,z)
rack.quadraticCurveTo(-.509,.584,-.436,.584)
rack.lineTo(-.037,.584)
rack.closePath()
for(let z of [-.417,-.139,.139,.417]){
 const x=-.339,hole=new T.Path()
 hole.absarc(x,z,.113,0,2*P,true)
 rack.holes.push(hole)
 const lip=[[.111,.728],[.111,.78],[.114,.789],[.121,.793],[.129,.79],[.134,.781],[.135,.772]]
 add(new T.LatheGeometry(lip.map(v=>new T.Vector2(...v)),48),W,x,0,z)

 for(let t of [0,2*P/3,4*P/3])rod([x+.111*Math.cos(t),.756,z+.111*Math.sin(t)],[x+.108*Math.cos(t),.756,z+.108*Math.sin(t)],.005,C)
}
// One open chamber. The existing inclined stern step forms the forward
// boundary. The short necks hang clear of the floor and one another.
{
 const parent=root
 root=new T.Group()
 root.name='FenderRack'
 parent.add(root)
 slab(rack,rackTop,.016,W,.005)
 root.children.at(-1).name='FenderRackCrown'
 const bottom=.503,floor=.518,top=rackTop-.016
 const outline=rack.getPoints(24)
 if(outline[0].equals(outline.at(-1)))outline.pop()
 // Stop the floor where it meets the incline under the openings.
 const pan=new T.Shape(outline.map(p=>new T.Vector2(Math.min(p.x,-.282),p.y)))
 for(const s of S)pan.holes.push(weep(s))
 slab(pan,floor,floor-bottom,'d6d2c5',.001)
 root.children.at(-1).name='FenderPan'
 // Continuous unpierced liner around the scallops.
 const outer=outline.map(p=>new T.Vector2(p.x-Math.max(0,-p.x-.04)*.01,p.y*(.585/.584)))
 const inset=outer.map((p,i)=>{
  const tangent=outer[Math.min(i+1,outer.length-1)].clone().sub(outer[Math.max(0,i-1)]).normalize()
  return new T.Vector2(p.x+tangent.y*.012,p.y-tangent.x*.012)
 })
 for(const [edge,color] of [[outer,W],[inset,'d6d2c5']])
  grid(edge.map(p=>[[p.x,bottom,p.y],[p.x,top,p.y]]),color)
 root=parent
}
// The snap hook hangs from the rack and catches an eye on the lower tread.
const latchY=.604,lowerTreadY=.49,treadThickness=.025
box(-.488,latchY,0,.007,.033,.048,C,.003,'RackLatchPlate')
for(const s of S)rod([-.491,latchY,s*.017],[-.494,latchY,s*.017],.003,K)
rod([-.49,latchY,0],[-.506,latchY,0],.007,C)
{
 const parent=root
 root=new T.Group()
 root.name='SwimRetainer'
 root.position.set(-.505,latchY,0)
 parent.add(root)
 const d=latchY-lowerTreadY-.0235
 rod([0,0,0],[-.009,-.028,0],.0035,C)
 rod([-.009,-.028,0],[-.019,-d+.013,0],.005,C)
 pipe([[-.019,-d+.013,0],[-.022,-d+.001,0],[-.031,-d-.006,0],
       [-.039,-d,0],[-.038,-d+.013,0]],.0028,C)
 rod([-.038,-d+.013,0],[-.017,-d+.026,0],.0016,C)
 root=parent
}
for(const z of swimRails){
 const side=z<0?'Port':'Starboard'
 // Carry each trough through the stern lip over the continuous bumper.
 mould([[-.902,.091],[-.902,.16],[-.899,.166],[-.894,channelY],[-.577,channelY],
  [-.573,.171],[-.57,.176],[-.57,.091],[-.575,.085],[-.896,.085]],z-.025,z+.025,W).name=side+'LadderChannel'
 box(pinX,.1715,z,.078,.005,.048,C,.002,side+'LadderFoot')
 for(const j of S){
  const cheek=z+j*.020
  mould([[pinX-.027,.174],[pinX-.012,.2],[pinX-.006,.206],[pinX+.006,.206],
   [pinX+.012,.2],[pinX+.027,.174]],cheek-.002,cheek+.002,C)
  const x=pinX+j*.032
  rod([x,.174,z],[x,.176,z],.005,K)
 }
 rod([pinX,pinY,z-.024],[pinX,pinY,z+.024],.007,C)
}
mould([[stepX,.63],[stepX,landingHeight],[landingEnd,landingHeight],[landingEnd,.649],[landingEnd-.01,.649],[landingEnd-.01,1.047],[stepX+.012,1.047],[stepX+.012,.63]],.681,lockerFace+lockerStep).name='BoardingLanding'
// Inset nonskid follows the L around the inside corner of the stair.
const tread=new T.Shape()
tread.moveTo(.099,.809)
tread.lineTo(landingEnd-.012,.809)
tread.lineTo(landingEnd-.012,lockerFace-.023)
tread.quadraticCurveTo(landingEnd-.012,lockerFace+.012,landingEnd+.023,lockerFace+.012)
tread.lineTo(landingEnd+.023,lockerFoot(landingEnd+.023)-.014)
tread.lineTo(.099,1.381)
tread.closePath()
slab(tread,landingHeight+.0008,.0008,'edeadd',0)
root.children.at(-1).name='BoardingTread'
rod([0,railY,-1.49],[0,railY,1.49],.024,B).name='SternRail'
rod([-.019,railY,-1.49],[-.019,railY,1.49],.009,C)
for(const s of S){
 pipe([[.045,railAt(.045),s*1.512],[.002,railY,s*1.509],[-.014,railY,s*1.504],[-.019,railY,s*1.49]],.009,C)
}

// Flat, hand-drawn vinyl. Sweep each stroke with a variable nib width and
// round its ends. Batch all the strokes in each marking into a single mesh.
function marking(name,color,project,draw){
 const vertices=[],indices=[]
 const point=(x,y)=>{vertices.push(...project(x,y));return vertices.length/3-1}
 function stroke(width,...nodes){
  const curve=new T.CatmullRomCurve3(nodes.map(([x,y,k=1])=>V(x,y,k*width/2)))
  const samples=curve.getPoints((nodes.length-1)*8)
  samples.forEach(({x,y,z:r},i)=>{
   const d=samples[Math.min(i+1,samples.length-1)].clone().sub(samples[Math.max(0,i-1)])
   const a=Math.atan2(d.y,d.x)+P/2
   const edge=t=>point(x+r*Math.cos(t),y+r*Math.sin(t))
   const j=edge(a)
   edge(a+P)
   if(i)indices.push(j-2,j-1,j,j,j-1,j+1)
  })
  for(const {x,y,z:r} of [samples[0],samples.at(-1)]){
   const j=point(x,y)
   for(let i=0;i<=16;i++){
    point(x+r*Math.cos(i*P/8),y+r*Math.sin(i*P/8))
    if(i)indices.push(j,j+i,j+i+1)
   }
  }
 }
 draw(stroke)
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
 g.setIndex(indices)
 g.computeVertexNormals()
 add(g,color,0,0,0,name)
}
marking('RumrunnerII','111421',(u,v)=>{
 const y=.246+.002*v
 return [-.5705+.023*(y-.207)/.282,y,-1.346+.00191*u+.00050*v]
},stroke=>{
 let x=0
 const pen=(w,...p)=>stroke(w*1.13,...p.map(([a,b,k])=>[x+a,b,k]))
 // Broad loop, swept leg and two individually brushed Roman numerals.
 pen(15,[8,5],[7,52],[9,90])
 pen(16,[6,86],[17,94],[39,92],[47,80],[44,62],[29,49],[9,45,.82])
 pen(14,[10,42],[25,23],[46,9,.91])
 x=69
 for(const c of 'umrunner II'){
  if(c===' '){x+=24;continue}
  if(c==='I'){pen(14,[1,6],[0,46],[2,94,1.07]);x+=26;continue}
  if(c==='u'){
   pen(11,[2,64],[0,27],[3,6],[14,12],[24,40],[26,65])
   pen(10,[26,65],[25,30],[26,5,.87]);x+=44
  }else if(c==='e'){
   pen(11,[2,32,.8],[19,37],[26,50],[21,65],[10,61],[1,40],[2,13],[13,5],[28,17,.86]);x+=46
  }else{
   pen(11,[1,5],[0,35],[1,67,.78])
   if(c==='r'){
    pen(11,[1,34,.78],[8,54],[18,65],[21,51,.88]);x+=38
   }else for(let i=0;i<(c==='m'?2:1);i++){
    pen(11,[1,31,.8],[10,56],[21,65],[25,45],[24,6])
    x+=24
    if(i===0&&c==='m')pen(10,[0,31],[0,60])
    else x+=18
   }
  }
 }
})
// Open-centre cleat. Local X follows the gunwale and Y is the mounting normal.
function mooringCleat(name,origin,run,scale=1,normal=V(0,1,0)){
 const start=root.children.length
 const u=run.normalize(),w=V().crossVectors(u,normal).normalize()
 const basis=new T.Matrix4().makeBasis(u,V().crossVectors(w,u),w)
 const q=new T.Quaternion().setFromRotationMatrix(basis)
 for(const sign of S){
  const x=sign*.052
  box(x,.003,0,.046,.009,.032,C,.004,name+'Foot')
  rod([x,.006,0],[sign*.045,.047,0],.014,C,.0105)
  for(const dx of [-.016,.016]){
   rod([x+dx,.007,0],[x+dx,.0086,0],.0036,F)
   box(x+dx,.0087,0,.005,.0006,.0008,K)
  }
 }
 const rings=[[-.127,.053,.001],[-.124,.053,.007],[-.118,.053,.009],[-.089,.051,.012],[-.057,.048,.016],[-.039,.048,.016],[0,.05,.014]]
 grid([...rings,...rings.slice(0,-1).reverse().map(([x,y,r])=>[-x,y,r])].map(([x,y,r])=>
  seq(20,t=>[x,y+r*.82*Math.cos(2*P*t),r*Math.sin(2*P*t)])),C).name=name
 for(const m of root.children.slice(start)){
  m.scale.multiplyScalar(scale)
  m.position.multiplyScalar(scale).applyQuaternion(q).add(origin)
  m.quaternion.premultiply(q)
 }
}
const sternInner=y=>1.288+.112*(y-.203)/(railY-.203)
// Narrow the outer shoulders without moving the center ladder or its hinge pins.
for(const m of root.children){
 if(!m.isMesh)continue
 m.updateMatrix()
 const inv=m.matrix.clone().invert(),pos=m.geometry.attributes.position
 for(let i=0;i<pos.count;i++){
  const p=V().fromBufferAttribute(pos,i).applyMatrix4(m.matrix)
  const aft=Math.max(0,-p.x-.065)
  if(m.name==='SternStep'&&Math.abs(p.z)>1){
   p.z=Math.sign(p.z)*(sternInner(p.y)+.001)
   p.applyMatrix4(inv)
   pos.setXYZ(i,p.x,p.y,p.z)
   continue
  }
  if(Math.abs(p.z)<.52||p.y>=railY-.025)continue
  // Leave a small transom reveal outside the molded wing and bumper.
  // Fade it out at the full-width upper rub rail.
  const inset=.035*Math.min(1,Math.max(0,(railY-p.y)/(railY-.203)))
  p.z-=Math.sign(p.z)*(inset+aft*.096)*Math.min(1,(Math.abs(p.z)-.52)/.84)
  p.applyMatrix4(inv)
  pos.setXYZ(i,p.x,p.y,p.z)
 }
 m.geometry.computeVertexNormals()
}
// A full-width tread between the starboard fender well and the cleat wing.
{
 const step=mould([[-.302,.5],[-.292,.514],[-.268,.751],[-.265,.761],[-.257,.767],
  [-.03,.767],[-.012,.784],[-.012,.765],[-.03,.755],[-.256,.755],[-.28,.51],[-.29,.49]],.577,1.39)
 // Close the exposed cheek against the rack, leaving the underside open.
 mould([[-.296,.502],[-.268,.751],[-.257,.767],[-.03,.767],[-.014,railY]],.577,.588).name='BoardingCheek'
 step.name='StarboardBoardingStep'
 const p=step.geometry.attributes.position
 for(let i=0;i<p.count;i++)if(p.getZ(i)>0)
  p.setZ(i,sternInner(p.getY(i))+.001-step.position.z)
 step.geometry.computeVertexNormals()
 const pad=new T.Shape(slot(0,0,.735,.187).map(([u,v])=>new T.Vector2(-.146+v,.976+u)))
 slab(pad,.768,.001,'eeebe0',0)
 root.children.at(-1).name='StarboardStepTread'

 // The lower socket bolts through the side of the rack. A short horizontal
 // return clears the well before the tube rises beside the boarding path.
 const x=-.389,z=.715,y=.58,foot=.137
 box(x,y,.589,.069,.056,.008,C,.004,'LadderRailSidePlate')
 box(foot,landingHeight+.004,z,.073,.008,.054,C,.004,'LadderRailFoot')
 for(const s of S)for(const t of S){
  rod([x+s*.025,y+t*.019,.593],[x+s*.025,y+t*.019,.595],.003,K)
  rod([foot+s*.026,landingHeight+.008,z+t*.017],[foot+s*.026,landingHeight+.01,z+t*.017],.003,K)
 }
 rod([x,y,.593],[x,y,.61],.018,C)
 rod([foot,landingHeight+.008,z],[foot,landingHeight+.026,z],.018,C)
 const path=new T.CurvePath()
 let last=V(x,y,.593)
 function straight(q){path.add(new T.LineCurve3(last,q));last=q}
 function bend(c,q){path.add(new T.QuadraticBezierCurve3(last,c,q));last=q}
 straight(V(x,y,z-.056))
 bend(V(x,y,z),V(x,y+.056,z))
 straight(V(x,.855,z))
 bend(V(x,.892,z),V(-.368,.926,z))
 straight(V(-.152,1.302,z))
 bend(V(-.094,1.401,z),V(-.015,1.323,z))
 straight(V(.114,1.196,z))
 bend(V(foot,1.173,z),V(foot,1.14,z))
 straight(V(foot,landingHeight+.008,z))
 add(new T.TubeGeometry(path,180,.013,20),C,0,0,0,'SwimHandrail')
 // The two eyes stay fixed while the snap and cable swing off the outer rail.
 const grab=boat.getObjectByName('BoardingGrabRail').localToWorld(V(.018,.226,.057))
 const hook=V(.069,1.24,z)
 for(const point of [hook,grab]){
  const eye=add(new T.TorusGeometry(.016,.003,8,24),C,...point.toArray())
  eye.rotation.y=P/2
  eye.name=point===grab?'BoardingLatchEye':'BoardingAnchorEye'
 }
 const cable=new T.QuadraticBezierCurve3(hook,V((hook.x+grab.x)/2,1.189,1.065),grab)
 const count=24,links=[],axis=V(0,0,1)
 movable('BoardingRope',hook.toArray(),'rx',0,()=>{
  for(let i=0;i<count;i++){
   const delta=cable.getPoint((i+1)/count).sub(cable.getPoint(i/count))
   const length=delta.length(),metal=i<2||i>=count-3
   const geo=new T.CylinderGeometry(metal?.006:.0035,metal?.006:.0035,length+.0008,10).rotateX(P/2)
   const mesh=add(geo,metal?C:'d5d5ce',0,0,0,i?'GateLink'+i:'BoardingCable')
   links.push({mesh,length,dir:delta.normalize()})
  }
 })
 const gate=openings.at(-1)
 gate.rope=true
 gate.pose=t=>{
  const p=V(0,0,0)
  // Sweep aft before dropping the free end over the nosing. Preserve
  // each segment length as the upper span bends into the hanging tail.
  for(const [i,{mesh,length,dir}] of links.entries()){
   const angle=.34+1.22/(1+Math.exp(-(i-12)*.48))
   const down=V(-Math.cos(angle),-Math.sin(angle),.095).normalize()
   const d=dir.clone().lerp(down,t)
   d.x-=.37*Math.sin(t*P)
   d.normalize()
   mesh.position.copy(p).addScaledVector(d,length/2)
   mesh.quaternion.setFromUnitVectors(axis,d)
   p.addScaledVector(d,length)
  }
 }
 gate.pose(0)
}
// One planar return from each platform corner to the rub rail.
// Only the outboard skin carries the blue stripe. No separate cap or pad.
const toeX=-.802,tipX=-.014,runX=tipX-toeX,rise=railY-.203
const wingNormal=V(-rise,runX,0).normalize()
const wingWidth=(x,y)=>1.446+.096*x+.035*(y-.203)/rise
for(const s of S){
 const side=s<0?'Port':'Starboard'
 const rim=(x,y)=>[x,y,s*wingWidth(x,y)]
 const edge=t=>rim(toeX+t*runX,.203+t*rise)
 const inboard=p=>[p[0],p[1],s*sternInner(p[1])]
 // Join the skirt to the narrow wing directly under its inner wall.
 const lip=[[-.568,1.284],[-.568,1.36],[.028,1.418],[.028,1.284]]
 slab(new T.Shape(lip.map(([x,z])=>new T.Vector2(x,s*z))),.205,.015,W,.001)
 root.children.at(-1).name=side+'WingReturn'
 // Each riser crests above the inclined wing. Close just that triangular
 // exposure on its outboard end, without backing the rest of the step.
 function cheek(profile){
  const h=([x,y])=>y-.203-(x-toeX)*rise/runX
  const rim=[]
  for(let i=0;i<profile.length;i++){
   const a=profile[i],b=profile[(i+1)%profile.length]
   if(h(a)>=0)rim.push(a)
   if(h(a)*h(b)<0)rim.push(a.map((v,k)=>v+(b[k]-v)*h(a)/(h(a)-h(b))))
  }
  face(rim.map(([x,y])=>[x,y,s*(sternInner(y)+.001)]),W).name=side+'TreadReturn'
 }
 cheek([[-.569,.207],[-.546,.489],[-.54,.502],[-.296,.502]])
 if(s>0)cheek([[-.302,.5],[-.292,.514],[-.268,.751],[-.265,.761],[-.257,.767],[-.03,.767]])
 const toe=edge(0),tip=edge(1),joint=rim(sternX(.203),.203)
 const split=edge((stripeY-.203)/rise),seam=aftPoint(stripeY,s*1.481)
 const end=[0,railY,s*1.49]
 face([toe,tip,inboard(tip),inboard(toe)],W).name=side+'SternLand'
 face([toe,joint,seam,split],W)
 face([split,seam,end,tip],N)
 face([toe,joint,seam,end,tip].map(inboard),W)
 face([joint,seam,inboard(seam),inboard(joint)],W)
 face([seam,end,inboard(end),inboard(seam)],N)
 const center=V(...edge(.77))
 center.z=(center.z+s*sternInner(center.y))/2
 mooringCleat(side+'SternCleat',center,V(runX,rise,s*(.096*runX+.035+.112)/2),1.06,wingNormal)
}
// Local returns sit against the transom only at the two shoulders.
// Fastener count, spacing and laminate thickness are visual estimates.
for(const s of S){
 const side=s<0?'Port':'Starboard'
 const y0=.11,y1=.484
 const section=y=>[sternX(y),y]
 const flange=mould([section(y0),section(y1),[sternX(y1)-.016,y1],[sternX(y0)-.016,y0]],s<0?-1.415:1.203,s<0?-1.203:1.415)
 flange.name=side+'SwimMount'
 const pos=flange.geometry.attributes.position
 for(let i=0;i<pos.count;i++){
  const y=pos.getY(i)
  if(Math.abs(pos.getZ(i)+flange.position.z)>1.3)pos.setZ(i,s*(sternInner(y)+.008)-flange.position.z)
 }
 flange.geometry.computeVertexNormals()
 for(const [i,y] of [.152,.294,.436].entries()){
  const at=d=>[sternX(y)-.016-d,y-sternRake*d,s*1.246]
  rod(at(-.016),at(.008),.006,C).name=side+'SwimBolt'+i
  rod(at(0),at(.003),.021,C).name=side+'SwimWasher'+i
  const head=add(new T.CylinderGeometry(.011,.011,.009,6),C,...at(.0075),side+'SwimHead'+i)
  head.quaternion.setFromUnitVectors(V(0,1,0),V(-1,-sternRake,0).normalize())
 }
}
group('Deck • trunk and window surrounds')
// The side bands and brow share stations. Rounded corners flatten across the nose.
const corner=v=>Math.sign(v)*Math.abs(v)**.79
const sillDepth=4*.0254
const windowAft=2.59,headWall=4.771
// One mirrored plan line, even where the port run stops at the head.
const counterEdge=.743-.031,lockerSlope=.028
const lockerLip=x=>counterEdge+(berthWall-x)*lockerSlope
const lockerTilt=.25,lockerHeight=.211,lockerHinge=1.882
const headerY=lockerHinge-lockerHeight*Math.cos(lockerTilt)-.027
const headFace=-.399,portReturn=3*.0254
const doorPort=headFace+portReturn+.014,doorStar=counterEdge-.014,doorSpan=doorStar-doorPort,doorMid=(doorPort+doorStar)/2

// Sweep the striped front parallel to the salon glass. Fade the extra
// run into the rounded shoulders, keeping the side deck seams fixed.
const windowRun=.286,windowDrop=1.591-1.37
const tierRake=windowRun/windowDrop
// Elliptic plan sections share the foredeck joint and the centreline rake.
const roofTurn=5.48,roofNose=5.85,lockerReturn=roofTurn+.11
const tierSide=h=>mix(roofTurn,browStart,h/.303)
function brow(t,h){
 let a=(t-.5)*P
 return [mix(tierSide(h),roofNose+tierRake*h,Math.cos(a)),1.96-h,cabinWidth(tierSide(h),1.96-h)*Math.sin(a)]
}
const rim=seq(80,t=>brow(t,0)),stripe=seq(80,t=>brow(t,.147)),toe=seq(80,t=>brow(t,.303))
const headLinerSurfaces=[]
const tierBand=grid(rim.map((p,i)=>[p,stripe[i]]),L)
tierBand.name='ForwardTierBand'
headLinerSurfaces.push(tierBand)
grid(rim.map(([x,y,z],i)=>[[x-.014,1.924,z*.986],[stripe[i][0]-.012,1.813,stripe[i][2]*.985],[toe[i][0]-.01,1.657,toe[i][2]*.985]]),W)
const tierBase=grid(stripe.map((p,i)=>[p,toe[i]]),W)
tierBase.name='ForwardTierBase'
headLinerSurfaces.push(tierBase)
// Miter adjacent edges in the window plane. Positive offsets enlarge the
// outline regardless of winding, including around the curved inner liner.
function trimOffset(loop,d){
 const sign=T.ShapeUtils.isClockWise(loop)?1:-1
 return loop.map((p,i)=>{
  const normal=(a,b)=>new T.Vector2(a.y-b.y,b.x-a.x).normalize().multiplyScalar(sign)
  const a=normal(loop[(i+loop.length-1)%loop.length],p),b=normal(p,loop[(i+1)%loop.length])
  const scale=d/(1+a.dot(b))
  return p.clone().addScaledVector(a.add(b),scale)
 })
}
const windowSilver='bfc2bf'
function flatTrim(loop,outer,inner,front,back,project,color,name){
 const a=trimOffset(loop,outer),b=trimOffset(loop,inner)
 const rows=a.map((p,i)=>[project(p,front),project(b[i],front),project(b[i],back),project(p,back),project(p,front)])
 rows.push(rows[0])
 // Separate the edges to keep highlights off the broad flat surfaces.
 const verts=[]
 for(let i=1;i<rows.length;i++)for(let j=0;j<4;j++){
  const r=rows[i-1],q=rows[i]
  verts.push(r[j],q[j],q[j+1],r[j],q[j+1],r[j+1])
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(verts.flat(),3))
 g.computeVertexNormals()
 return add(g,color,0,0,0,name)
}
function deckFoot(x,s){
 const [,h,b]=hull(x)[4]
 const inset=.119+.051*Math.max(0,Math.min(1,(x-6.164)/.296,(8.41-x)/.19))
 return [x,h+.27*b/1.68,s*Math.max(.001,b-inset)]
}
for(let s of S){
 // End the side deck at the raked stern and fold its outer skin up
 // to the cockpit cap. Keep the walking surface outside the locker liner.
 const rail=[heelX,...seq(64,t=>mix(heelX,windowAft,t)).slice(1,-1),2.59,...xs.filter(x=>x>2.59)].map(x=>{
  const [,y,w]=hull(x)[4],h=sheer(x)
  return [[x,railAt(x),s*w],[x,h,s*halfDeck(x)],[x,h,s*Math.max(0,x<2.3?Math.max(1.417,w-.232):w-.232)]]
 })
 const sternSkin=[0,...seq(36,t=>mix(stepX,heelX,t))].map(x=>{
  const [,y,w]=hull(x)[4]
  return [[x,railAt(x),s*w],x===0?[0,railY,s*1.49]:[x,sheer(x),s*halfDeck(x)]]
 })
 // Keep the bottom on the rub rail while the top follows the reveal.
 const reveal=boat.getObjectByName((s<0?'Port':'Starboard')+'CoamingReveal').geometry.attributes.position
 sternSkin.splice(0,3,...sternTurn.map((t,i)=>{
  const a=sternSkin[0][0],b=sternSkin[2][0]
  return [a.map((v,j)=>mix(v,b[j],t)),V().fromBufferAttribute(reveal,2*i).toArray()]
 }))
 grid(sternSkin,W).name=(s<0?'Port':'Starboard')+'CoamingBase'
 grid(rail.map(a=>a.slice(0,2)),W)
 const windowIndex=rail.findIndex(row=>row[0][0]===2.59)
 grid(rail.slice(windowIndex).map(a=>a.slice(1)),W).name=(s<0?'Port':'Starboard')+'SideDeck'
 let f=(x,y)=>[x,y,s*cabinWidth(x,y)]
 // Raked three-light surround with a clipped aft corner and slim lower sill.
 const outline=[[windowAft+.23,1.37],[windowAft,1.535],[windowAft+.062,1.591],[berthWall-windowRun,1.591],[berthWall,1.37]]
 const panels=[

  [[2.59,1.37],[browStart,1.37],[browStart,1.34]],
  [[2.59,1.37],outline[1],outline[0]],

  [[2.652,1.591],[2.652,1.657],[browStart,1.657],[browStart,1.591]],
  [outline[3],[browStart,1.591],[browStart,1.37],outline[4]],
  [[2.652,1.657],[2.652,1.813],[tierSide(.147),1.813],[browStart,1.657]],
  [[2.652,1.813],[2.652,1.96],[roofTurn,1.96],[tierSide(.147),1.813]]]

 panels.forEach((a,i)=>{
  if(i===3){
   // Continue the same section across the windows, easing out near the bow.
   grid([2.652,3.746,4.778,5.74,5.91,6.01,browStart].map(x=>
    browStrip(f(x,1.591),f(x,1.657),s,0,1-T.MathUtils.smoothstep(x,5.74,browStart))),W)
    .name=(s<0?'Port':'Starboard')+'WindowBrow'
  }else if(i===5){
   const end=tierSide(.147)
   const upper=x=>f(x,1.813)
   const lower=x=>{const p=f(x,1.657);p[2]-=s*wallStep*(1-T.MathUtils.smoothstep(x,5.74,browStart));return p}
   grid([2.652,3.746,4.778,5.74,5.91,6.01,browStart].map(x=>[lower(x),upper(mix(2.652,end,(x-2.652)/(browStart-2.652)))]),W)
  }else face(a.map(p=>f(...p)),i===panels.length-1?L:W)
 })
 const side=s<0?'Port':'Starboard'
 const pts=outline.map(([x,y])=>new T.Vector2(x,y))
 const at=(p,d)=>[p.x,p.y,s*(1.49+.113*(1.96-p.y)-taper(p.x)+d)]
 const alloy=windowSilver,seal='262c31'
 // Split the glazing at the sliding joint and the fixed bulkhead.
 const pane=(points,d)=>{
  const glass=face(points.map(([x,y])=>at(new T.Vector2(x,y),d)),G)
  glass.name='Salon glazing'
  return glass
 }
 const aftGlass=pane([...outline.slice(0,3),[3.746,1.591],[3.746,1.37]],0)
 pane([[4.778,1.37],[4.778,1.591],...outline.slice(3)],0)
 // Thin satin flanges, recessed glazing and a flat inside retaining ring.
 flatTrim(pts,.017,-.016,.006,-.001,at,alloy,side+'WindowFrame')
 flatTrim(pts,.014,-.015,-.006,-.018,at,windowSilver,side+'WindowRetainer')
 flatTrim(pts,-.014,-.021,.0035,-.013,at,seal,side+'WindowSeal')
 function plate(x,y,w,h,d,t,color,name){
  const g=new T.BoxGeometry(w,h,t),v=g.attributes.position
  for(let i=0;i<v.count;i++){
   const p=new T.Vector2(x+v.getX(i),y+v.getY(i))
   v.setXYZ(i,...at(p,d+s*v.getZ(i)))
  }
  g.computeVertexNormals()
  add(g,color,0,0,0,side+name)
 }
 // Fixed outer track. The smaller sash moves on the cabin side of it.
 plate(4.778,1.4805,.086,.188,-.005,.016,seal,'WindowGasket')
 plate(4.778,1.4805,.078,.1895,.0045,.003,alloy,'WindowMullion')
 plate(4.778,1.4805,.078,.19,-.0155,.005,windowSilver,'InnerMullion')
 plate(3.742,1.4805,.021,.189,.001,.006,alloy,'WindowMullion')
 for(const y of [1.392,1.569])plate(3.797,y,1.88,.005,-.01,.011,seal,'WindowTrack')
 const travel=-.867
 movable(side+'SalonWindow',[0,0,0],'x',travel,()=>{
  pane([[3.735,1.392],[3.735,1.569],[4.734,1.569],[4.734,1.392]],-.008)
  plate(3.742,1.4805,.021,.176,-.009,.010,alloy,'InnerMullion')
  plate(4.723,1.4805,.024,.176,-.009,.011,alloy,'WindowStile')
  plate(4.72,1.48,.016,.084,-.019,.01,seal,'WindowPull')
  plate(4.715,1.48,.009,.084,-.026,.008,alloy,'WindowGrip')
 })
 const slide=openings.at(-1)
 slide.aftGlass=aftGlass
 slide.offset=V(travel,0,s*(taper(4.723)-taper(4.723+travel)))
 slide.pose=t=>slide.g.position.copy(slide.offset).multiplyScalar(t)
 for(const x of [3.018,3.461,3.971,4.453,4.778,5.09,5.432,5.714]){
  for(const y of [1.37,1.591]){
   const p=new T.Vector2(x,y)
   rod(at(p,.0055),at(p,.0072),.0048,C).name=side+'WindowScrew'
   plate(x,y,.004,.0009,.0074,.0005,K,'FrameSlot')
  }
 }
 for(const x of [2.906,3.592,3.89,4.59,4.957,5.802])
  plate(x,1.361,.094,.0035,.00625,.0005,seal,'WindowWeep')

 const sillFoot=(x,y)=>{
  const p=f(x,y-.002)
  const inset=.009*sillWiden(x)
  p[2]-=s*inset
  return p
 }
 const shoulder=rail.slice(0,windowIndex+1).map(([,edge])=>{
  const x=edge[0]
  const ease=(a,b)=>T.MathUtils.smoothstep(x,a,b)
  // The fill sits on the full-width cap. Forward of it, reduce the
  // tread to a rolled ridge ending at the clipped point of the glass.
  const turn=ease(1.76,2.24),spread=ease(1.865,2.275)
  const tip=ease(2.48,windowAft)
  const rise=mix(capHeight(x),1.535,ease(1.96,windowAft))
  const top=f(x,rise)
  const inside=mix(heelPoint[2],1.440,ease(heelX,1.62))
  top[2]=mix(s*inside,top[2],turn)-s*.008*ease(2.08,2.24)*(1-ease(2.38,2.52))
  const foot=sillFoot(x,edge[1])
  const lower=[x,mix(edge[1]+revealRise,foot[1],spread),mix(edge[2]-s*stepLip(x),foot[2],spread)]
  const crest=Math.min(Math.abs(top[2])+.020*(1-tip),Math.abs(lower[2])-.002)
  const width=mix(capBreadth(x),crest,turn)
  const radius=mix(.014,.006,turn)*(1-tip)
  const roll=seq(5,k=>[x,rise-radius+radius*Math.sin(k*P/2),
    s*(width-radius+radius*Math.cos(k*P/2))])
  return [edge,lower,...roll,top]
 })
 for(const [i,j,id] of [[0,2,'0'],[1,3,'1'],[2,8,'Roll'],[7,9,'2']])
  grid(shoulder.map(r=>{
   if(id!=='1')return r.slice(i,j)
   // Split at the sill elevation. At the window point this vertex is
   // shared with the lower clipped surround and the longitudinal sill.
   const a=r[1],b=r[2],t=(1.37-a[1])/(b[1]-a[1])
   const sill=f(a[0],1.37),w=mix(a[2],b[2],t)
   sill[2]=mix(w,sill[2],T.MathUtils.smoothstep(a[0],2.34,windowAft))
   return [a,sill,b]
  }),W).name=side+'WindowStep'+id
 // Carry the diagonal edge into the clipped end of the glazing.
 const cheek=shoulder.map(r=>{
  const t=(r.at(-1)[0]-heelX)/(windowAft-heelX)
  // Fair the wall above the fill into the aft rake and leave the locker behind fiberglass.
  const inset=(x,y)=>{
   const p=f(x,y)
   if(y===1.96)return p
   const fade=T.MathUtils.smoothstep(x,shoulderX(y),1.69+(y-1.467)*.9)*(1-T.MathUtils.smoothstep(x,1.765,2.305))
   p[2]=mix(p[2],s*(1.439-.034*(y-1.467)),fade)
   return p
  }
  const base=r.at(-1),mid=inset(mix(shoulderX(1.467),windowAft,t),1.467)
  // Keep the cheek stations ordered as the lower ridge climbs to the point.
  const lift=T.MathUtils.smoothstep(base[0],1.96,windowAft)
  mid[1]=mix(1.467,1.535,lift)
  mid[2]=mix(mid[2],f(mid[0],mid[1])[2],lift)
  return [base,mid,
   ...shoulderStations.slice(2).map(([x,y])=>inset(mix(x,y===1.535?windowAft:2.652,t),y))]
 })
 // Curve only the wall corners, leaving the cap and roof seams fixed.
 // Interpolate the step between two concentric arcs at each elevation.
 const turns=sternTurn.slice(0,-1).map(t=>cheek[0].map((p,i)=>{
  const r=wallRadii[i],delta=i===4?wallStep:0
  const start=wallCorner(p,i,s),control=[p[0]+delta,p[1],p[2]-s*delta]
  const target=cheek[2][i]
  if(!r)return p.map((v,j)=>mix(v,target[j],t))
  return cornerArc(start,control,[target[0],target[1],target[2]-s*delta],t)
 }))
 const wall=turns.concat(cheek.slice(2).map((row,i)=>row.map((p,j)=>j===4?
  [p[0],p[1],p[2]-s*wallStep]:p)))
 for(const [a,b,material,label] of [[0,4,W,'UpperCheek'],[4,6,W,'UpperBand'],[5,7,L,'BlueReturn']])
  grid(wall.map(row=>row.slice(a,b)),material).name=side+label
 grid(wall.map(row=>browSection.map(([y,d])=>{
  const t=(y-1.591)/.066,k=-d/wallStep
  const a=row[3],b=row[4]
  // Recover the local inward direction from the two shoulder profiles.
  const u=T.MathUtils.clamp((a[0]-1.387)/(cheek[2][3][0]-1.387),0,1)
  const dz=Math.sqrt(Math.max(0,1-(1-u)**2))
  return [mix(a[0],b[0],t)+(k-t)*wallStep*(1-u),y,mix(a[2],b[2],t)-(k-t)*s*wallStep*dz]
 })),W).name=side+'UpperBevel'
 const sill=rail.slice(windowIndex).filter(row=>row[0][0]<6.164).map(([,edge])=>{
  const x=edge[0],base=sillFoot(x,edge[1])
  base[2]=s*Math.min(Math.abs(edge[2]),Math.abs(base[2]))
  return [base,f(mix(2.59,browStart,(x-2.59)/(6.164-2.59)),mix(1.37,1.34,(x-windowAft)/(6.164-windowAft)))]
 })
 grid([...sill,[deckFoot(6.164,s),f(browStart,1.34)]],W)

}
// Raised center flat with a rolled shoulder and a short ramp to the pulpit.
const foreY=x=>1.316+(8.22-x)*.143
const mirrorStation=8.146, rampStart=8.10
const deckY=x=>foreY(x)+.0508*Math.min(1,(8.22-x)/(8.22-rampStart))
const deckRake=-Math.atan(.143),hatchWidth=.556
const hatchX=mirrorStation-5*.0254-hatchWidth/2*Math.cos(deckRake)
// Estimated Bomar 995 fit. Measure the parts on the sloping deck.
const hatchCut=.501,hatchClear=.489,lidLength=.567,lidWidth=.560
const fore=[[6.164,1.657,1.493-taper(browStart)],[6.46,1.595,1.373],[6.72,1.545,1.316],[6.932,1.497,1.261],
 [7.021,1.484,1.229],[7.445,1.431,1.066],[7.821,1.382,.877],[rampStart,1.339,.708],
 [8.22,1.316,.63],[8.41,1.275,.599],[8.706,1.226,.369],[9.14,1.14,.003]]
// Pull the molded shoulder in with the rail shoes while keeping both
// the cabin joint and the pulpit landing fixed.
const shoulders=fore.map(([x,y,w],i)=>[x,y,i&&x<8.22?w-sideInset(x):w])
const sections=shoulders.map(([x,y,w],i)=>seq(80,t=>{
 const u=i===0?Math.sin((t-.5)*P):Math.sign(t-.5)*Math.abs(Math.sin((t-.5)*P))**.57,z=w*u
 if(i===0){
  const X=x+(roofNose+tierRake*.303-browStart)*Math.cos((t-.5)*P)
  return [X,mix(deckY(X),y,Math.min(1,Math.max(0,(Math.abs(z)-.4)/.25))),z]
 }
 if(x>8.22)return [x,y-.039*u*u,z]
 const j=Math.round(Math.abs(t-.5)*80)
 const d=j<=6?.4*j/6:j<=10?[.412,.426,.449,.466][j-7]:.466+(w-.466)*(j-10)/30
 const X=x+(i===1?.058*Math.sqrt(Math.max(0,1-(d/w)**2)):0)
 const rise=j<=6?1:j<=10?[.96,.76,.16,0][j-7]:0
 const drop=x===8.22?0:foreY(x)-y+.039
 return [X,foreY(X)+(deckY(X)-foreY(X))*rise-drop*(Math.max(0,d-.4)/(w-.4))**1.45,Math.sign(u)*d]
}))
headLinerSurfaces.push(grid([toe,...sections.slice(0,5)],W))
const forwardRoof=[headLinerSurfaces.at(-1),grid(sections.slice(7,10),W),grid(sections.slice(10),W)]
// Continue the chain opening through the foredeck under the pulpit.
for(const s of S){
 const cheek=(row)=>[[row[40][0],row[40][1],s*.06],...row.filter(p=>p[2]*s>.06).sort((a,b)=>s*(a[2]-b[2])).slice(-38)]
 grid([cheek(sections[9]),cheek(sections[10])],W)
}
for(const [a,b] of [[8.41,8.474],[8.594,8.706]])
 grid([a,b].map(x=>S.map(s=>[x,1.275-(x-8.41)*.049/.296,s*.06])),W)
for(const side of S){
 forwardRoof.push(grid(sections.slice(4,8).map(row=>{
  const x=row[40][0],outer=row.filter(p=>side*p[2]>.4).sort((a,b)=>side*(a[2]-b[2]))
  return [[x,deckY(x),side*.4],...outer.slice(-34)]
 }),W))
}
// Concentric profiles form a rounded molded lip, sloping reveal and a
// recessed seat. The innermost loop is open through to the berth.
function hatchLoop(half,r,dy,scale=Math.cos(deckRake)){
 const loop=[]
 for(let i=0;i<4;i++){
  const a=i*P/2,cx=Math.sign(Math.cos(a+P/4))*(half-r),cz=Math.sign(Math.sin(a+P/4))*(half-r)
  for(let j=0;j<=8;j++){
   const angle=a+j*P/16,x=hatchX+scale*(cx+r*Math.cos(angle))
   loop.push([x,deckY(x)+dy,cz+r*Math.sin(angle)])
  }
 }
 return [...loop,loop[0]]
}
// The outer patch meets the existing foredeck. The seat supports the
// flange out to its edge and stops at the rounded deck cutout.
const hatchSeat=hatchLoop(hatchCut/2,.043,-.052),flange=hatchLoop(hatchWidth/2,.057,-.052)
const hatchApron=hatchLoop(.4,0,0,1).map(([x,,z])=>{
 const station=x<hatchX?fore[4][0]:rampStart
 return [station,deckY(station),z]
})
grid([hatchApron,...[ [.348,.072,0],[.335,.068,-.005],[.307,.061,-.046],[.295,.055,-.052]].map(a=>hatchLoop(...a)),flange],W).name='BowHatchRecess'
for(let s of S){
 let edge=sections.map(r=>r[s===1?80:0])
 const line=edge.map(([x])=>deckFoot(x,s))
 // A molded shoulder and narrow crease turn down to the side deck.
 const folds=edge.map(([a,b,c],i)=>{
  const base=line[i],run=s*(base[2]-c),rise=b-base[1]
  const at=(u,v)=>[a,b-rise*v,c+s*run*u]
  return [[a,b,c],at(.08,.025),at(.49,.55),at(.58,.58),at(.64,.62),base]
 })
 for(let j=0;j<5;j++){
  const panel=grid(folds.map(r=>r.slice(j,j+2)),W)
  if(j===1)panel.name=(s<0?'Port':'Starboard')+'BowSlope'
 }
 face([edge[0],line[0],[browStart,1.34,cabinWidth(browStart,1.34)*s],[browStart,1.657,cabinWidth(browStart,1.657)*s]],W)
}
// Clear space between the tubes matches the outside of the hatch frame.
for(const s of S){
 const radius=.016,z=(hatchWidth/2+radius)*s
 // Reference each tube to the curved toe at its own lateral station.
 const angle=Math.asin(Math.abs(z)/toe.at(-1)[2])
 const aft=brow(.5+angle/P,.303)[0]+.038,forward=hatchX-.326
 const axis=x=>[x,deckY(x)+.063,z]
 rod(axis(aft),axis(forward),radius).name=s<0?'PortGrabRail':'StarboardGrabRail'
 const first=aft+.080,last=forward-.121
 for(const x of [first,(first+last)/2,last]){
  const y=deckY(x)
  // Match the raked deck without projecting any hardware into the berth.
  const shoe=new T.CylinderGeometry(.02,.025,.01,32,1,true)
  const v=shoe.attributes.position
  for(let j=0;j<v.count;j++){
   const dx=v.getX(j)
   v.setY(j,v.getY(j)<0?deckY(x+dx)-y:.01)
  }
  shoe.computeVertexNormals()
  add(shoe,K,x,y,z,'GrabRailFoot')
  add(new T.CircleGeometry(.02,32),K,x,y+.01,z).rotation.x=-P/2
  rod([x,y+.008,z],[x,y+.063,z],.011,C,.009)
 }
}
grid([hatchSeat,flange,...[[hatchWidth/2,.057,-.035],[.271,.052,-.03],
 [hatchClear/2,.037,-.03],[hatchClear/2,.037,-.076],
 [hatchCut/2,.043,-.076]].map(a=>hatchLoop(...a)),hatchSeat],C).name='BowHatchFrame'
// Interior fascia and the aft recess share the hatch's centerline.
// Use the same vertical offset from the raked deck for the entire face.
// Panel cutouts leave a continuous bearing surface under each trim flange.
const berthLampX=hatchX-.358,berthLampLength=.494,lampWidth=.152
function lampOpening(shape,x,z,l,w){
 shape.holes.push(new T.Path([[-1,-1],[-1,1],[1,1],[1,-1]].map(([a,b])=>new T.Vector2(x+a*l/2,z+b*w/2))))
}
const panelDrop=.07,berthHalfWidth=lidWidth/2,berthPanelAft=hatchX-.477,panelFore=hatchX+.296
{
 const outer=hatchLoop(hatchCut/2,.043,-panelDrop)
 const outline=new T.Shape([[berthPanelAft,-berthHalfWidth],[panelFore,-berthHalfWidth],[panelFore,berthHalfWidth],[berthPanelAft,berthHalfWidth]].map(p=>new T.Vector2(...p)))
 outline.holes.push(new T.Path(outer.slice(0,-1).map(([x,,z])=>new T.Vector2(x,z))))
 lampOpening(outline,berthLampX,0,(lampWidth-.012)*Math.cos(deckRake),berthLampLength-.012)
 const geo=new T.ShapeGeometry(outline),p=geo.attributes.position
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),z=p.getY(i)
  p.setXYZ(i,x,deckY(x)-panelDrop,z)
 }
 geo.computeVertexNormals()
 add(geo,W,0,0,0,'BerthHatchPanel')
 // The frame projects through the opening. Only the inner lip is
 // visible from below, with a dark gasket around the metal throat.
 grid([hatchLoop(.251,.043,-.076),hatchLoop(.264,.055,-.076),
  hatchLoop(.268,.059,-.073),hatchLoop(.268,.059,-panelDrop)],K).name='BerthHatchGasket'
 const aft=6.368
 const section=(x,z,drop)=>[x,deckY(x)-drop,z]
 for(const s of S){
  const z=s*berthHalfWidth
  grid([aft,berthPanelAft].map(x=>[section(x,z,.012),section(x,z,panelDrop)]),W)
  const x=(aft+berthPanelAft)/2
  box(x,deckY(x)-panelDrop,z,(berthPanelAft-aft)/Math.cos(deckRake),.019,.018,D,.004,s<0?'BerthPortTrim':'BerthStarboardTrim').rotation.z=deckRake
 }
 grid(S.map(s=>[section(berthPanelAft,s*berthHalfWidth,.012),section(berthPanelAft,s*berthHalfWidth,panelDrop)]),W)
 grid(S.map(s=>[section(aft,s*berthHalfWidth,.012),section(berthPanelAft,s*berthHalfWidth,.012)]),W).name='BerthCeilingRecess'
 // Close the headliner between the forward frame and the crown of the mirror.
 grid([S.map(s=>section(panelFore,s*berthHalfWidth,panelDrop)),
       S.map(s=>[mirrorStation,1.302,s*.191])],W).name='MirrorHeader'
}
const hingeX=hatchX-(lidLength/2+.006)*Math.cos(deckRake),hingeY=deckY(hingeX)-.014
movable('BowHatch',[hingeX,hingeY,0],'rz',1.35,()=>{
 for(const [dy,inset,c] of [[-.018,0,B],[-.01,.017,G]])
  box(hatchX,deckY(hatchX)+dy,0,lidLength-2*inset,.016,lidWidth-2*inset,c,.007).rotation.z=deckRake
})
for(const z of [-.18,.18]){
 box(hingeX,hingeY-.01,z,.041,.017,.098,K,.005).rotation.z=deckRake
 rod([hingeX,hingeY,z-.051],[hingeX,hingeY,z+.051],.009,C)
}
// Forked pulpit with a through slot between the two roller cheeks.
const nose=[[8.22,1.316,.63],[8.474,1.314,.531],[8.594,1.312,.484],[9.035,1.298,.322],[9.31,1.291,.263],[9.565,1.285,.208],[9.739,1.269,.179]]
for(const s of S){
 grid(nose.map(([x,y,w])=>[[x,y-.095,s*.06],[x,y-.095,s*w*.96],[x,y,s*w],[x,y,s*.06]]),W).name=(s<0?'Port':'Starboard')+'PulpitDeck'
 pipe(nose.map(([x,y,w])=>[x,y-.08,s*w]),.012,B)
 face([[9.739,1.269,s*.06],[9.739,1.269,s*.179],[9.739,1.174,s*.172],[9.739,1.174,s*.06]],W)
 grid(nose.slice(4).map(([x,y])=>[[x,y,s*.06],[x,y-.095,s*.06]]),W)
}
// One centerline stay from the stem to the solid landing aft of the roller slot.
{
 const [split,height]=nose[4]
 const x=split-.05
 const y=height-.095+(x-split)*(height-nose[3][1])/(split-nose[3][0])
 const foot=V(...hull(8.95)[0]),head=V(x,y,0)
 const axis=head.clone().sub(foot).normalize()
 const end=(point,d)=>point.clone().addScaledVector(axis,d).toArray()
 rod(end(foot,-.015),end(head,.005),.013,C).name='PulpitStay'
 rod(end(foot,-.055),end(foot,.012),.022,C,.017).name='StemSocket'
 rod([x,y-.008,0],[x,y+.002,0],.036,C).name='PulpitStayFlange'
}
for(const [a,b] of [[0,1],[2,4]]){
 const top=nose.slice(a,b+1).map(([x,y])=>[x,y])
 mould([...top,...top.slice().reverse().map(([x,y])=>[x,y-.095])],-.06,.06)
}
{
 const cx=8.534
 const ring=(r,y)=>seq(48,t=>[cx+r*Math.cos(2*P*t),y,r*Math.sin(2*P*t)])
 grid([ring(.054,1.177),ring(.054,1.322),ring(.093,1.322),ring(.093,1.309)],C).name='HawsePipe'
 for(const s of S)for(const t of S)rod([cx+s*.055,1.321,t*.055],[cx+s*.055,1.325,t*.055],.005,F)
 // A notched hood leaves the chain free at the forward lip.
 const hood=seq(42,t=>.39+(2*P-.78)*t).map(a=>[.079,.069].map(r=>[cx+r*Math.cos(a),1.322,r*Math.sin(a)]))
 grid(hood.map(([a,b])=>[a,[a[0],1.365,a[2]],[b[0],1.365,b[2]],b]),C)
 // Aft hinge with two fixed ears and a rotating central knuckle.
 const pin=cx-.084
 rod([pin,1.369,-.034],[pin,1.369,.034],.0035,F)
 for(const side of S){
  const z=side*.025
  box(cx-.077,1.355,z,.019,.028,.012,C,.003)
  rod([pin,1.369,z-.006],[pin,1.369,z+.006],.007,C)
 }
 movable('ChainPipeLid',[pin,1.369,0],'rz',110*P/180,()=>{
  rod([cx,1.365,0],[cx,1.373,0],.08,C,.074).name='ChromeChainCover'
  box(cx-.076,1.369,0,.018,.008,.034,C,.002)
  rod([pin,1.369,-.017],[pin,1.369,.017],.0065,C)
 })
}
mooringCleat('PulpitCleat',V(8.86,1.304,0),V(1,-.032,0),.89)
{
 const shankY=x=>1.382-.295*(x-9.12)
 const pinY=shankY(9.19)+.0395
 const metal='a8b4bb'
 // Recessed stainless guides and mounting flanges.
 for(const s of S){
  const z=s*.052
  mould([[9.315,1.29],[9.359,1.308],[9.42,1.32],[9.484,1.286],[9.69,1.269],[9.752,1.214],[9.708,1.13],[9.606,1.114],[9.315,1.209]],z-.005,z+.005,C).name='RollerGuide'
  box(9.493,1.29,s*.072,.35,.008,.043,C,.003).rotation.z=-.026
  for(const x of [9.347,9.449,9.623]){
   const y=1.294-.026*(x-9.493)
   rod([x,y-.001,s*.077],[x,y+.003,s*.077],.006,F)
  }
 }
 for(const x of [9.41,9.655]){
  const y=shankY(x)-.069
  rod([x,y,-.072],[x,y,.072],.009,C)
  for(const s of S)rod([x,y,s*.06],[x,y,s*.07],.014,C)
  const profile=[[-.046,.047],[-.038,.047],[-.018,.033],[.018,.033],[.038,.047],[.046,.047]]
  grid(profile.map(([z,r])=>seq(32,t=>[x+r*Math.cos(2*P*t),y+r*Math.sin(2*P*t),z])),F).name='BowRoller'
 }
 // Deck keeper with a captive quick-release pin, ring and lanyard.
 box(9.19,1.297,0,.051,.006,.126,C,.003)
 for(const s of S){
  box(9.19,(pinY+1.308)/2,s*.032,.042,pinY-1.282,.004,C,.002)
  rod([9.19,1.299,s*.05],[9.19,1.304,s*.05],.005,F)
 }
 rod([9.19,pinY,-.094],[9.19,pinY,.044],.005,C).name='KeeperPin'
 rod([9.19,pinY,-.095],[9.19,pinY,-.081],.009,C)
 add(new T.TorusGeometry(.015,.0015,8,28),C,9.19,pinY,-.107).rotation.y=P/2
 pipe([[9.19,pinY,-.121],[9.212,1.298,-.172],[9.136,1.298,-.217],[9.067,1.3,-.149],[9.131,1.303,-.07],[9.19,1.302,-.05]],.0013,C).name='KeeperLanyard'
 // Flat shank with a pierced eye, shackle and transverse crown stock.
 const eye=new T.Shape()
 eye.moveTo(-.018,.031);eye.lineTo(.757,.031);eye.lineTo(.757,-.031);eye.lineTo(-.018,-.031)
 eye.quadraticCurveTo(-.054,0,-.018,.031)
 const opening=new T.Path()
 opening.absarc(0,0,.016,0,2*P,true);eye.holes.push(opening)
 add(new T.ExtrudeGeometry(eye,{depth:.011,bevelSize:.0015,bevelThickness:.0015}),metal,9.12,1.382,-.0055,'DanforthShank').rotation.z=-Math.atan(.295)
 rod([9.12,1.382,-.031],[9.12,1.382,.031],.008,F)
 pipe([[9.12,1.382,-.023],[9.085,1.378,-.024],[9.063,1.367,0],[9.085,1.378,.024],[9.12,1.382,.023]],.007,C)
 rod([9.846,1.168,-.314],[9.846,1.168,.314],.012,metal).name='DanforthStock'
 for(const s of S){
  box(9.846,1.168,s*.028,.078,.079,.034,metal,.004).rotation.z=-.44
  const blade=[[9.427,.047],[9.797,.205],[9.865,.164],[9.865,.043]].map(([x,w])=>[x,1.165+.39*(x-9.846),s*w])
  const lower=blade.map(([x,y,z])=>[x,y-.008,z])
  face(blade,metal).name=s<0?'PortFluke':'StarboardFluke'
  face(lower,metal)
  grid([...blade,blade[0]].map((p,i)=>[p,lower[i%4]]),metal)
  mould([[9.43,1.002],[9.844,1.195],[9.844,1.161]],s*.046-.004,s*.046+.004,metal)
  box(9.898,1.164,s*.084,.064,.009,.158,metal,.003).rotation.z=-.49
 }
 // Alternate the link planes along the lead from the locker to the shackle.
 // One turn around both cleat legs. Lift the incoming strand over
 // the return at the aft horn, then lead the free end to the shackle.
 const route=new T.CatmullRomCurve3([
  [8.423,1.05,0],[8.525,1.13,0],[8.534,1.293,0],[8.563,1.342,0],[8.64,1.343,0],
  [8.742,1.36,-.054],[8.81,1.349,-.074],[8.907,1.319,-.072],
  [8.953,1.317,-.038],[8.955,1.317,.009],[8.924,1.318,.038],
  [8.862,1.319,.039],[8.807,1.321,.039],[8.777,1.322,.016],
  [8.777,1.322,-.016],[8.81,1.321,-.038],[8.904,1.319,-.037],
  [8.973,1.321,-.031],[9.023,1.348,-.011],[9.058,1.367,0]
 ].map(p=>V(...p)))
 route.arcLengthDivisions=800
 const n=Math.round(route.getLength()/.021)
 const link=new T.TorusGeometry(.009,.0026,8,20)
 link.scale(1.5,1,1)
 for(let i=0;i<=n;i++){
  const m=add(link,F,...route.getPointAt(i/n).toArray(),'RodeLink'+i)
  const along=route.getTangentAt(i/n)
  const across=V().crossVectors(along,V(0,1,0)).normalize()
  m.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(along,V().crossVectors(across,along),across))
  m.rotateX(i%2*P/2)
 }
}
// Five deck landings and one pulpit landing per side. Align each
// four-screw shoe with the local deck tangent and pitch.
for(const s of S){
 const side=s<0?'Port':'Starboard'
 const landing=x=>{
  if(x>8.8)return V(x,1.312-(x-8.594)*.014/.441,s*.196)
  const [,h,b]=hull(x)[4]
  return V(x,h+.27*b/1.68,s*(b-(x<6.16?.06:.078)))
 }
 const stations=[3.72,4.748,5.824,6.855,7.77,8.91]
 const feet=stations.map(landing)
 const tops=[[3.934,1.85,1.627],[4.983,1.893,1.64],[6.066,1.936,1.599],
  [7.125,1.973,1.395],[8.07,1.991,.949],[9.226,1.991,.196]].map(([x,y,z])=>V(x,y,s*z))
 const wire=[]
 for(const [i,foot] of feet.entries()){
  const id=side+'BowPost'+i,top=tops[i],x=foot.x
  const along=landing(x+.012).sub(landing(x-.012)).normalize()
  const across=V(-along.z,0,along.x).normalize()
  const up=across.clone().cross(along)
  const q=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(along,up,across))
  const local=(x,y,z)=>V(x,y,z).applyQuaternion(q).add(foot).toArray()
  const shoe=new T.Shape()
  for(const [j,[a,b]] of [[.029,.017],[-.029,.017],[-.029,-.017],[.029,-.017]].entries())
   shoe.absarc(a,b,.012,j*P/2,(j+1)*P/2)
  shoe.closePath()
  const g=new T.ExtrudeGeometry(shoe,{depth:.007,bevelThickness:.001,bevelSize:.001,bevelSegments:2,curveSegments:5})
  g.rotateX(-P/2)
  add(g,C,...local(0,-.001,0),id+'Base').quaternion.copy(q)
  for(const a of S)for(const b of S){
   const screw=local(a*.027,.008,b*.017)
   rod(local(a*.027,.006,b*.017),screw,.004,C).name=id+'Screw'
   box(...screw,.005,.0006,.001,K).quaternion.copy(q)
  }
  rod(local(0,.006,0),local(.003,.015,0),.021,C,.015)
  const end=i?top:top.clone().lerp(foot,.068)
  rod(foot.clone().lerp(top,.013).toArray(),end.toArray(),.013,C).name=id
  wire.push(foot.clone().lerp(top,.52))
 }
 const elbow=tops[0],start=elbow.clone().lerp(feet[0],.068),end=elbow.clone().lerp(tops[1],.046)
 pipe(new T.QuadraticBezierCurve3(start,elbow,end).getPoints(10).map(v=>v.toArray()))
 // Sweep inward, turn sharply forward, then round the two nose corners.
 // Include the exact post intersections as spline knots on both tubes.
 for(const lower of [false,true]){
  const points=lower?wire:tops,y=lower?wire[5].y:1.991
  const neck=lower?8.60:8.778,tip=lower?9.568:9.75
  const at=(x,z)=>V(x,y,s*z)
  const run=[...(lower?[points[0]]:[end]),...points.slice(1,5),
   at(neck-.32,.615),at(neck-.097,.342),at(neck-.017,.239),
   at(neck,.207),at(neck+.019,.196),at(neck+.096,.196),points[5],at(tip-.19,.196),
   ...seq(12,t=>at(tip-.136+.136*Math.sin(t*P/2),.06+.136*Math.cos(t*P/2))),at(tip,0)]
  const path=new T.CatmullRomCurve3(run)
  add(new T.TubeGeometry(path,(run.length-1)*8,lower?.005:.013,12),C,0,0,0,side+(lower?'BowMidRail':'BowRail'))
 }
 // Follow the changing sheer and bow tangent, clear of the rail shoes.
 for(const [station,x,inset] of [['AftWindow',2.67,.059],['Spring',4.51,.079],['Bow',7.97,.096]]){
  const deckPoint=t=>{
   const [,h,b]=hull(t)[4]
   return V(t,h+.27*b/1.68,s*(b-inset))
  }
  mooringCleat((s<0?'Port':'Starboard')+station+'Cleat',deckPoint(x),deckPoint(x+.06).sub(deckPoint(x-.06)),station==='AftWindow'?.88:1)
 }

 // Seat both louver frames on the same flared face as the vents.
 for(let i=0;i<2;i++){
  const x=.473+i*.447, start=root.children.length
  const surface=(u,y)=>{
   const [,h,w]=hull(u)[4]
   return mix(w,halfDeck(u),(y-railAt(u))/(sheer(u)-railAt(u)))
  }
  box(0,0,0,.375,.071,.008,W,.003,(s<0?'Port':'Starboard')+'LouverFrame'+i)
  box(0,0,.004,.349,.049,.003,K)
  for(let j=-1;j<=1;j++)box(0,j*.014,.008,.351,.005,.01,W,.001).rotation.x=-.36
  for(let j=-2;j<=2;j++)box(j*.058,0,.009,.006,.053,.009,W,.001)
  for(let j of S)rod([j*.181,0,.004],[j*.181,0,.006],.003,C)
  for(const m of root.children.slice(start)){
   m.updateMatrix()
   m.geometry.applyMatrix4(m.matrix)
   m.position.setScalar(0);m.rotation.set(0,0,0)
   const p=m.geometry.attributes.position
   for(let k=0;k<p.count;k++){
    const u=x+p.getX(k),y=railAt(u)+.092+p.getY(k)*.89
    p.setXYZ(k,u,y,s*(surface(u,y)+p.getZ(k)))
   }
   m.geometry.computeVertexNormals()
  }
 }
}
group('Bridge • coaming and ladder')
const ceilingAft=1.91+headerShift
const salonCeiling=box((ceilingAft+roofTurn)/2,1.968,0,roofTurn-ceilingAft,.091,2.97,W,.01,'SalonCeiling')
const ceilingVertices=salonCeiling.geometry.attributes.position
for(let i=0;i<ceilingVertices.count;i++){
 const x=salonCeiling.position.x+ceilingVertices.getX(i)
 ceilingVertices.setZ(i,ceilingVertices.getZ(i)*(cabinWidth(x,1.96)-.005)/1.485)
}
salonCeiling.geometry.computeVertexNormals()
headLinerSurfaces.push(salonCeiling)
const curvedCeiling=grid(rim.map(([x,y,z])=>[[roofTurn-.004,2.013,z*.976],[roofTurn+.914*(x-roofTurn),2.013,z*.976],[x,y,z],[x-.011,1.924,z*.987],[roofTurn-.004,1.924,z*.987]]),W)
curvedCeiling.name='CurvedCeiling'
headLinerSurfaces.push(curvedCeiling)
// Project the coaming beyond the cabin stripe with one continuous return.
// Profile distances in metres, estimated from the underside in the stern photo.
const overhang=.094
// Rounded coaming overhang follows the cabin roof from wing to wing.
const turnX=roofTurn-.083
const bridgeEdge=seq(80,t=>{
 const a=P*(t-.5)
 return [mix(turnX,roofNose+overhang,Math.cos(a)),2.018,(1.49+overhang)*Math.sin(a)]
})
const sideWidth=y=>1.584-.224*(y-2.018)/.662
// Keep the windshield tied to the console independently of the salon roof.
export const helmSetback=.1524
const helmAdvance=.37-helmSetback,screenStart=4.38+helmAdvance
const sideStations=[[1.485,2.018],[2.02,2.352],[2.75,2.68],[3.037,2.819],[3.22,2.68],[screenStart,2.68]].map(([x,y])=>[x,y,sideWidth(y)])
// The wings project aft of the blue band and turn back to the door jambs.
const wingAft=1.385,wingInner=1.292,wingRadius=.054
function sideLip(s){
 const w=1.49+overhang,r=wingRadius
 return [[1.925+headerShift,2.018,s*wingInner],
  ...seq(10,t=>[wingAft+r*(1-Math.sin(t*P/2)),2.018,s*(wingInner+r*(1-Math.cos(t*P/2)))]),
  ...seq(10,t=>[wingAft+r*(1-Math.cos(t*P/2)),2.018,s*(w-r+r*Math.sin(t*P/2))]),
  ...sideStations.slice(1,-1).map(([x])=>[x,2.018,s*w])]
}
const lip=[...sideLip(-1),...bridgeEdge,...sideLip(1).reverse()]
const profile=lip.map(([x,y,z],i)=>{
 const a=lip[Math.max(0,i-1)],b=lip[Math.min(i+1,lip.length-1)]
 const n=V(b[2]-a[2],0,a[0]-b[0]).normalize()
 return [[0,2.018],[.004,2.014],[.004,1.986],[.009,1.982],[.01,1.97],[.005,1.964],[-.008,1.96]].map(([d,h])=>[x+d*n.x,h,z+d*n.z])
})
grid(profile.map(r=>r.slice(0,3)),W).name='Flybridge rolled edge'
grid(profile.map(r=>r.slice(2,6)),B).name='Continuous bridge trim'
grid(profile.map(r=>r.slice(5)),W)
const count=sideLip(1).length
grid(bridgeEdge.map(([x,y,z],i)=>[[x,y,z],rim[i]]),W)
 function wingCap(points,label){
  const shape=new T.Shape(points.map(([x,y,z])=>new T.Vector2(x,z)))
  add(new T.ShapeGeometry(shape),W,0,points[0][1],0,label).rotation.x=P/2
 }
// Triangulate across the two different turning radii without folded strips.
wingCap([...rim,...profile.slice(count,count+rim.length).reverse().map(r=>r.at(-1))],'BridgeSoffit')
const portWingEdge=[]
for(const s of S){
 const side=s<0?'Port':'Starboard'
 const path=sideLip(s)
 const underside=s<0?profile.slice(0,count+1):profile.slice(-count-1).reverse()
 // Triangulate both faces to follow the radiused corners without folded fans.
 wingCap([...path,[turnX,2.018,s*1.584],[turnX,2.018,s*1.322],[1.925+headerShift,2.018,s*1.322]],side+'WingDeck')
 wingCap([...underside.map(r=>r.at(-1)),[roofTurn,1.96,s*cabinWidth(roofTurn,1.96)],[roofTurn,1.96,s*1.322],[1.925+headerShift,1.96,s*1.322]],side+'WingSoffit')
 grid([[1.925+headerShift,1.322],[turnX,1.322]].map(([x,w])=>[[x,1.96,w*s],[x,2.018,w*s]]),W)
 grid(underside[0].map(p=>[p,[1.925+headerShift,p[1],s*1.322]]),W)
 for(const [x,z] of [[wingAft-.01,1.368],[wingAft-.01,1.503],[1.58,wingInner-.01],[1.82,wingInner-.01],[1.61,1.594],[1.88,1.594]]){
  const dx=x<wingAft?-.002:0,dz=dx?0:z<1.4?-.002:.002
  rod([x-dx,1.976,s*(z-dz)],[x+dx,1.976,s*(z+dz)],.0037,C)
 }
 // Broad sloping end, with a narrow transverse step below the rail foot.
 const row=sideStations.map(([x,y,w],i)=>{
  const foot=x===screenStart?turnX:x
  const inside=i===0?1.309:i===1?1.365:w-.065
  return [[foot,2.018,s*1.584],[x,y,w*s],[x,y,s*inside],[foot,2.018,s*(i<2?1.309:1.322)]]
 })
 row.splice(1,0,[[1.967,2.018,s*1.584],[1.967,2.338,s*sideWidth(2.338)],[1.967,2.338,s*1.359],[1.967,2.018,s*1.309]])
 for(let i=0;i<3;i++)for(let j=1;j<row.length;j++){
  // Retain the outside and cap. The port inner skin is cut for the slider below.
  if(s<0&&i===2&&j>=3){
   if(j===3)portWingEdge.push(row[2][3],row[2][2])
   portWingEdge.push(row[j][2])
   if(j===row.length-1)portWingEdge.push(row[j][3])
   continue
  }
  const section=row.slice(j-1,j+1).map(a=>a.slice(i,i+2))
  grid(section,W).name=side+'WingFacet'+i+'_'+j
 }
 face(row.at(-1),W)
 // The photographed 30 Santego script sits below the aft rail foot.
 // Reverse the longitudinal basis on port so both badges read left to right.
 const badge=new T.PlaneGeometry(1,1)
 const {position,uv}=badge.attributes
 for(let i=0;i<4;i++){
  const y=2.069+.139*uv.getY(i)
  position.setXYZ(i,2.329+s*.34*(uv.getX(i)-.5),y,s*(sideWidth(y)+.0015))
 }
 badge.computeVertexNormals()
 add(badge,W,0,0,0,side+'30Santego')
 // Constant-radius returns, straight grip and feet normal to the raked wing.
 const h=2.292,outer=1.587,r=.045,left=2.268,right=4.294
 const normal=V(0,.224/.662,s).normalize()
 const at=(x,d)=>V(x,h,s*sideWidth(h)).addScaledVector(normal,d)
 const gap=.032,rise=(outer-sideWidth(h))/Math.abs(normal.z),stem=rise-r-gap
 const arc=P*r/2,run=right-left-2*r,total=2*(stem+arc)+run
 const railPath=new T.Curve()
 railPath.getPoint=t=>{
  const d=Math.min(t,1-t)*total,x=t<.5?left:right,sign=t<.5?1:-1
  if(d<stem)return at(x,gap+d)
  if(d>=stem+arc)return at(x+sign*(r+d-stem-arc),rise)
  const a=(d-stem)/r
  return at(x+sign*r*(1-Math.cos(a)),rise-r+r*Math.sin(a))
 }
 add(new T.TubeGeometry(railPath,480,.0127,24),C,0,0,0,side+'UpperGrabRail')
 // Free ends turn toward the cabin side without touching it.
 for(const x of [left,right]){
  rod(at(x,gap-.001).toArray(),at(x,gap+.001).toArray(),.012,C,.0127).name=side+'UpperRailTip'+(x===left?'Aft':'Forward')
 }
 for(const [i,x] of [2.56,3.28,4.006].entries()){
  const pos=(d,dx=0)=>at(x+dx,d).toArray()
  const foot=side+'UpperRailFoot'+(i+1)
  for(const [d,color] of [[.001,K],[.0045,C]]){
   const plate=add(new T.CylinderGeometry(.018,.019,.0035,48),color,...pos(d),color===C?foot:foot+'Seal')
   plate.scale.x=1.94
   plate.quaternion.setFromUnitVectors(V(0,1,0),normal)
  }
  for(const dx of [-.026,.026]){
   rod(pos(.006,dx),pos(.008,dx),.004,C,.003)
   box(...pos(.008,dx),.004,.0006,.0008,K).quaternion.setFromUnitVectors(V(0,1,0),normal)
  }
  rod(pos(.006),pos(.014),.016,C,.0135)
  rod(pos(.013),pos(rise),.0095,C)
  rod(pos(rise-.019),pos(rise-.006),.010,C,.013)
 }
}
for(const s of S){
 const h=mix(2.018,2.68,.53)
 const w=s*(sideWidth(h)+.001)
 rod([2.058,h,w],[mix(turnX,screenStart,.53),h,w],.004,K)
}
// Estimated from the starboard profile. Keep the sill and side stations
// fixed and taper the forward rake out to the two side returns.
const screenRise=.252,screenReach=.18+screenRise*Math.tan(41*P/180)
const arc=bridgeEdge.map((b,i)=>{
 const a=(i/80-.5)*P
 return [b,[screenStart+.18*Math.cos(a),2.68,1.36*Math.sin(a)],[screenStart+screenReach*Math.cos(a),2.68+screenRise,1.407*Math.sin(a)]]
})
// Ease the forebody into the glass and feather the curvature out at the sides.
function bridgeFace(i,t){
 const [a,b]=arc[i],p=V(...a).lerp(V(...b),t)
 // Broad crown across the face, with tangent returns into both sides.
 const u=Math.sin(P*(i/80-.5))
 p.x+=.105*Math.sin(P*t)*(1-u*u)
 p.z*=1-.018*Math.sin(P*t)*(1-u*u)
 return p
}
grid(arc.map((_,i)=>seq(32,t=>bridgeFace(i,t).toArray())),W).name='BridgeForebody' 
grid(arc.map(([b,p,q])=>[p,p.map((x,j)=>mix(x,q[j],.875))]),glass).name="HelmWindshield"
pipe(arc.map(a=>a[2])).name='WindscreenRail'
pipe(arc.map((_,i)=>bridgeFace(i,.53).toArray()),.005,K)
for(const i of [0,14,34,46,66,80]){
 const [,base,top]=arc[i]
 rod(base,top)
 rod(base,base.map((v,j)=>mix(v,top[j],.045)),.021,C)
}
for(let i=1;i<80;i+=2){let [x,y,z]=arc[i][1];rod([x,2.617,z],[x+.06*corner(Math.cos((i/80-.5)*P)),2.617,z*1.012],.006,C)}

for(const s of S){
 const side=s<0?'Port':'Starboard'
 // Sweep around the aft shoulder, then meet the front bow tangentially.
 const rail=[[2.036,2.358,1.458],[2.046,2.395,1.454],[2.071,2.427,1.45],
  [2.18,2.485,1.426],[2.49,2.636,1.381],[2.801,2.783,1.349],
  [3.044,2.869,1.348],[3.28,2.923,1.39],[3.65,2.932,1.405],[4.04,2.932,1.406],[screenStart,2.932,1.407]]
 pipe(rail.map(([x,y,z])=>[x,y,s*z]),.013).name=side+'HelmRail'
 for(const [i,x,y,z] of [[3,2.18,2.424,1.414],[5,2.801,2.703,1.331],[8,3.65,2.68,1.36],[9,4.04,2.68,1.36]]){
  const [a,b,w]=rail[i]
  rod([x,y-.006,s*z],[a,b,s*w],.009)
  rod([x,y-.004,s*z],[x,y+.009,s*z],.021)
 }
 grid([[3.22,2.68,1.36,3.061,2.845,1.348],[3.65,2.68,1.36,3.65,2.9,1.405],
       [4.04,2.68,1.36,4.04,2.9,1.406],[screenStart,2.68,1.36,screenStart,2.9005,1.401125]]
       .map(([x,y,w,a,b,c])=>[[x,y,w*s],[a,b,c*s]]),glass)
}
// Reference the stiles to the same glass plane as the end brackets.
// The aft tube carries the tall grab loop. The glass-side tube returns just above the landing.
// One continuous molding. The forward ladder sockets set the landing depth.
const bridgeSole=salonCeiling.position.y+.091/2,plinthTop=2.346,plinthDepth=.49,benchPort=-.602
const landingOutboard=-1.309,landingRise=plinthTop-bridgeSole
const forwardSocketX=2.248,socketRadius=.027,landingEdge=forwardSocketX+socketRadius+.05
const benchFront=ceilingAft+plinthDepth,benchStarboard=1.309
{
 // Trace a single top and bottom around the setback. Inset the profile
 // by the bevel so the finished riser retains the specified clearance.
 const lip=.012,q=new T.Shape()
 const corners=[[ceilingAft+lip,landingOutboard+lip,.017],
  [landingEdge-lip,landingOutboard+lip,.023],[landingEdge-lip,benchPort+lip,.052],
  [benchFront-lip,benchPort+lip,.037],[benchFront-lip,benchStarboard-lip,.025],
  [ceilingAft+lip,benchStarboard-lip,.025]]
 for(const [i,[x,z,r]] of corners.entries()){
  const offset=([a,b])=>[x+r*Math.sign(a-x),z+r*Math.sign(b-z)]
  const start=offset(corners[(i+corners.length-1)%corners.length])
  if(i)q.lineTo(...start)
  else q.moveTo(...start)
  q.quadraticCurveTo(x,z,...offset(corners[(i+1)%corners.length]))
 }
 q.closePath()
 const shell=new T.ExtrudeGeometry(q,{depth:landingRise-2*lip,bevelSize:lip,
  bevelThickness:lip,bevelSegments:6,curveSegments:10})
 add(shell.rotateX(P/2),W,0,plinthTop-lip,0,'HelmBenchBase')
}
const ladderY=t=>.64+1.405*t,ladderX=t=>doorX(ladderY(t))-.169
for(const z of [-1.264,-.801]){
 for(const d of [-.06,.06]){
  const top=[ladderX(1)+d,ladderY(1),z]
  const name=(z<-1?'Outer':'Inner')+(d<0?'Grab':'Short')
  rod([ladderX(.14)+d,ladderY(.14),z],top,.013).name=name+'Stile'
  const bend=d<0?[[1.878,2.298],[1.937,2.52],[2.006,2.661],[2.096,2.714],
   [2.187,2.677],[2.241,2.552],[forwardSocketX,2.425],[forwardSocketX,plinthTop+.005]]:
   [[1.983,2.297],[1.99,2.385],[2.01,2.433],[2.046,2.45],[2.083,2.433],[2.096,2.396],[2.096,plinthTop+.005]]
  pipe([top,...bend.map(([x,y])=>[x,y,z])],.013).name=name+'Return'
  const foot=bend.at(-1)[0]
  rod([foot,plinthTop,z],[foot,plinthTop+.011,z],socketRadius).name=name+'Socket'
 }
 for(const t of [.14,.875]){
  const x=ladderX(t),y=ladderY(t)
  rod([x-.06,y,z],[x+.159,y,z],.011)
  rod([x+.147,y,z],[x+.159,y,z],.032)
 }
}
const oiledTeak='754323'
for(let i=1;i<=5;i++){
 const x=ladderX(i/5),y=ladderY(i/5)
 box(x,y,-1.0325,.155,.022,.45,oiledTeak,.006,'HelmTread'+i)
 for(const z of [-1.264,-.801]){
  box(x,y-.014,z,.151,.008,.048,C,.003)
  for(const d of [-.06,.06]){
   rod([x+d-.003,y-.021,z],[x+d+.003,y+.016,z],.016)
   const screw=z+(z<-1?.029:-.029)
   rod([x+d,y+.01,screw],[x+d,y+.013,screw],.005)
  }
 }
}

group('Helm • starboard console and lounges')
// Two pedestal seats, cockpit-style arm bolsters, aft bench facing the bow.
const seatDrop=.12,dashLift=.065
const helmSeatZ=[-.663,.59],helmSeatX=3.316+helmAdvance,helmFootRadius=.139
for(const z of helmSeatZ){
 const x=helmSeatX
 rod([x,2.02,z],[x,2.045,z],helmFootRadius,C).name=(z<0?'Port':'Starboard')+'HelmSeatFoot'
 rod([x,2.045,z],[x,2.427-seatDrop,z],.049,C)
 rod([x,2.385-seatDrop,z],[x,2.43-seatDrop,z],.109,K)
 for(let i=0;i<6;i++)rod([x+.108*Math.cos(i*P/3),2.045,z+.108*Math.sin(i*P/3)],[x+.108*Math.cos(i*P/3),2.051,z+.108*Math.sin(i*P/3)],.007,K)
 box(x,2.427-seatDrop,z,.413,.033,.46,K,.015)
 bench(x,2.516-seatDrop,z,.63,false,true)
}
// The cockpit roof carries the helm sole. Keep the ladder-side edge
// fixed while extending the seat, bolsters and plinth to the wing.
{
 const port=benchPort,starboard=benchStarboard,depth=plinthDepth
 const x=ceilingAft+depth/2,z=(port+starboard)/2,width=starboard-port
 bench(x,2.411,z,width+.017)
}
grid(arc.map(([b,p])=>[[4.371+helmAdvance,2.64,p[2]],p]),W)
const consoleStart=root.children.length
// Recess the port backing with the locker, leaving the helm face fixed.
const lockerAdvance=.148
// Keep the starboard travel pocket clear under the same sill as the port locker.
const consoleBottom=2.314
box(4.281,(2.643+consoleBottom)/2,.62325,.271,2.643-consoleBottom,1.3605,W,.012)
box(4.246+lockerAdvance/2,2.35,-.6805,.341-lockerAdvance,.072,1.246,W,.002)

export const panelPrinters=[]
// One transparent print shared by both wings. Coordinates follow the
// owner's photo, retaining the joining stroke from the zero to the S.
function printSantego(canvas){
 canvas.width=1360
 canvas.height=556
 const c=canvas.getContext('2d')
 c.scale(2,2)
 c.translate(-316,-142)
 c.lineJoin='round'
 c.lineCap='round'
 const ink='#252c40'
 function stroke(width,x,y,...segments){
  c.beginPath()
  c.moveTo(x,y)
  for(const p of segments){
   if(p.length===2)c.lineTo(...p)
   else c.bezierCurveTo(...p)
  }
  c.lineWidth=width
  c.stroke()
 }
 for(const [w,color] of [[16,'#363e51'],[11,'#626b7c']]){
  c.strokeStyle=color
  stroke(w,336,293,[335,283,338,283,366,283],[386,282,384,304,372,305],[360,306],
   [374,305],[389,305,389,328,375,328],[347,329],[340,329,339,327,339,322])
  stroke(w,456,323,[453,327,423,326,416,326],[405,326,406,309,405,297],
   [403,280,410,282,436,281],[456,280,454,286,456,323])
 }
 c.strokeStyle=c.fillStyle=ink
 stroke(5,430,330,[504,329],[547,331,553,287,521,266])
 c.beginPath()
 c.moveTo(578,213)
 c.bezierCurveTo(622,234,623,145,568,165)
 c.bezierCurveTo(486,201,640,260,584,334)
 c.bezierCurveTo(548,381,447,326,490,271)
 c.bezierCurveTo(514,237,566,290,534,319)
 c.bezierCurveTo(553,279,503,255,491,288)
 c.bezierCurveTo(473,343,561,365,578,326)
 c.bezierCurveTo(610,265,478,211,552,162)
 c.bezierCurveTo(615,129,654,253,578,213)
 c.fill()
 // Tilted counters and the finer connecting upstrokes.
 function oval(x,y){
  c.save()
  c.translate(x,y);c.transform(1,0,-.4,1,0,0)
  c.beginPath()
  c.ellipse(0,0,26,40,0,0,2*P)
  c.ellipse(1,0,12,34,0,0,2*P)
  c.fill('evenodd')
  c.restore()
 }
 oval(641,304)
 stroke(11,673,269,[651,327],[644,351,660,339,666,330])
 stroke(4,654,342,[696,299],[719,257])
 stroke(12,710,271,[685,337])
 stroke(5,677,348,[707,290,735,247,745,273])
 stroke(12,741,268,[760,275,704,349,740,332])
 stroke(4,736,337,[754,331,767,302,782,272],[814,195])
 stroke(12,789,244,[766,305],[753,339,765,344,787,322])
 stroke(4,755,244,[827,240])
 stroke(5,782,328,[809,309,809,262,838,261],[869,259,844,307,810,302])
 stroke(11,830,265,[807,278,789,337,817,332])
 stroke(4,815,334,[839,337,864,298,878,275])
 oval(882,295)
 stroke(11,915,263,[879,379],[873,401,865,407,852,405])
 stroke(4,855,406,[831,407,829,382,860,363],[912,330,919,321,939,281])
 oval(954,292)
 const map=new T.CanvasTexture(canvas)
 map.name='30 Santego'
 map.colorSpace=T.SRGBColorSpace
 map.anisotropy=8
 const decal=new T.MeshStandardMaterial({map,transparent:true,depthWrite:false,roughness:.43})
 for(const side of ['Port','Starboard'])boat.getObjectByName(side+'30Santego').material=decal
}
panelPrinters.push(printSantego)
if(typeof document!=='undefined')printSantego(document.createElement('canvas'))
// Canvas legends remain embedded in the downloadable model as PNGs.
function helmPrint(mesh,w,h,paint,overlay=false){
 const print=canvas=>{
  canvas.width=w;canvas.height=h
  const c=canvas.getContext('2d')
  c.textAlign='center';c.textBaseline='middle'
  const text=(str,x,y,size,max=w,color='#e6e5de')=>{
   c.fillStyle=color;c.font='600 '+size+'px Arial, sans-serif'
   // Fit long captions uniformly so the browser never condenses the glyphs.
   const fit=Math.min(1,max/Math.max(1,c.measureText(str).width))
   c.save();c.translate(x,y);c.scale(fit,fit);c.fillText(str,0,0);c.restore()
  }
  paint(c,text)
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  mesh.material=new T.MeshStandardMaterial({map,roughness:.57,transparent:overlay,depthWrite:!overlay,side:T.DoubleSide})
 }
 panelPrinters.push(print)
 if(typeof document!=='undefined')print(document.createElement('canvas'))
}
// Preserve the baseline and centre of each marking. Measuring the rise
// perpendicular to the baseline removes shear on the compound dash angles.
function legend(name,project,paint,w=1024,h=512){
 const point=(u,v)=>V(...project(u,v))
 const centre=point(.5,.5),right=point(1,.5).sub(point(0,.5))
 const up=point(.5,0).sub(point(.5,1))
 up.sub(up.clone().projectOnVector(right))
 const width=right.length(),height=up.length()
 const g=new T.PlaneGeometry(width,height)
 const x=right.normalize(),y=up.normalize()
 g.applyMatrix4(new T.Matrix4().makeBasis(x,y,x.clone().cross(y)))
 g.translate(...centre.toArray())
 const mesh=add(g,'25262a',0,0,0,name)
 // Keep square texels. The artwork uses its original pixel coordinates,
 // while text scales equally in both directions, even on narrow labels.
 const pixels=Math.max(1,Math.round(h*width/height)),scale=pixels/w
 helmPrint(mesh,pixels,h,(c,text)=>{
  c.scale(scale,1)
  paint(c,(str,u,v,size,max=w,color)=>{
   c.save();c.translate(u,v);c.scale(1/scale,1)
   text(str,0,0,size,max*scale,color)
   c.restore()
  })
 },true)
}
function dialArt(key,c,text){
 c.fillStyle='#121920';c.fillRect(0,0,512,512)
 if(key==='HOURS'){
  c.strokeStyle='#4383ac';c.lineWidth=5;c.strokeRect(52,214,408,80)
  text('ELAPSED TIME',256,158,36);text('–  –  –  –  –  –',256,255,44);text('HOURS     ¹⁄₁₀',256,346,36)
  return
 }
 const rpm=key==='RPM',sync=key==='SYNC',trim=key==='TRIM'
 const scale={RPM:['0','10','20','30','40','50','60'],OIL:['0','40','80'],TEMP:['100','160','240'],VOLTS:['10','12','14','16'],FUEL:['E','1/2','F'],SYNC:['PORT','','STBD'],TRIM:['UP','','DN']}[key]
 const count=rpm?60:12,cy=rpm?256:299
 for(let i=0;i<=count;i++){
  const a=trim?P/2+(i/count-.5)*1.8:(i/count-.5)*(rpm?4.73:1.93)
  const major=i%(count/(scale.length-1))===0
  const place=r=>[256+Math.sin(a)*r,cy-Math.cos(a)*r]
  c.strokeStyle=major?'#e6e8e9':'#9ca5b2';c.lineWidth=major?4:2
  c.beginPath();c.moveTo(...place(204));c.lineTo(...place(major?177:191));c.stroke()
  if(major){
   text(scale[Math.round(i*(scale.length-1)/count)],...place(rpm?222:144),rpm?24:32,97)
   c.fillStyle='#288fd0';c.beginPath();c.arc(...place(rpm?157:186),7,0,2*P);c.fill()
  }
 }
 text(rpm?'RPM x 100':sync?'ENGINE':key,trim?141:256,rpm?391:359,rpm?24:40)
 if(sync)text('SYNC',256,399,37)
}
function instrument(panel,y,z,r,key,angle){
 const hole=new T.Path()
 hole.absarc(z,y,r,0,2*P,true);panel.holes.push(hole)
 // Local X increases into the dashboard. Lens and dial sit behind the rim.
 const ring=add(new T.TorusGeometry(r,.0026,10,56),'101114',0,y,z,'GaugeBezel')
 ring.rotation.y=P/2
 const sleeve=add(new T.CylinderGeometry(r,r,.014,56,1,true),'191b20',.006,y,z,'GaugeWell')
 sleeve.rotation.z=P/2
 const dial=add(new T.CircleGeometry(r,56),'17202b',.013,y,z,'Dial'+key)
 dial.rotation.y=-P/2
 helmPrint(dial,512,512,(c,text)=>dialArt(key,c,text))
 if(key!=='HOURS'){
  const cy=y-(key==='RPM'?0:.17*r)
  const at=d=>[.009,cy+Math.cos(angle)*r*d,z+Math.sin(angle)*r*d]
  rod(at(-.16),at(.79),.0016,'ece8dd',.00065)
  rod([.008,cy,z],[.011,cy,z],.003,C)
 }
 const lens=add(new T.CircleGeometry(r*.99,56),glass,.002,y,z,'GaugeLens')
 lens.rotation.y=-P/2
 lens.material=new T.MeshStandardMaterial({color:0x93adc2,roughness:.12,transparent:true,opacity:.15,depthWrite:false})
}
const dashStart=root.children.length
// One continuous three-facet dashboard, including the lower switch and wheel panels.
let shapeX=(z,y)=>4.058-.68*Math.max(0,Math.abs(z-.59)-.186)+.414*(y-2.61)
// Horizontal tread from the gauge bank to the rolled switch panel edge.
const stepY=2.498,stepDepth=.080,dashNose=.006,switchTop=stepY-dashNose
const ptD=(z,y,offset=0)=>[shapeX(z,y)+offset-(y<stepY?stepDepth:0),y,z]
function dashSection(z){
 const x=shapeX(z,stepY)-stepDepth
 const lip=seq(6,t=>[x+dashNose*(t*t-.414*(1-t)**2),stepY-dashNose*(1-t)**2,z])
 return [ptD(z,2.264),...lip,ptD(z,stepY)]
}
let cuts=[.084,.404,.776,1.096]
const dashNormals=[]
for(let i=0;i<3;i++){
 let a=cuts[i],b=cuts[i+1],z=(a+b)/2
 let panel=(l,h,m,d,c)=>face([ptD(a+m,l,d),ptD(b-m,l,d),ptD(b-m,h,d),ptD(a+m,h,d)],c)
 grid([dashSection(a),dashSection(b)],W).name='HelmStep'+i
 panel(2.71,2.723,0,0,W);panel(2.282,switchTop,.012,-.006,'22242b').name='LowerFascia'+i
 face([ptD(a+.012,switchTop,-.006),ptD(b-.012,switchTop,-.006),ptD(b-.012,switchTop),ptD(a+.012,switchTop)],'22242b')
 face([ptD(a,2.723),ptD(b,2.723),[4.397,2.647,b],[4.397,2.647,a]],W)
 face([ptD(a,2.264),ptD(b,2.264),[4.397,2.264,b],[4.397,2.264,a]],W)
 rod(ptD(a,2.723,-.012),ptD(b,2.723,-.012),.008,K)
 let slope=[.68,0,-.68][i]
 let normal=V(1,-.414,-slope).normalize(),lateral=V(slope,0,1).normalize(),vertical=lateral.clone().cross(normal)
 const outward=normal.clone().negate()
 dashNormals.push(outward)
 for(let u of [a+.018,b-.018])for(let y of [2.296,switchTop-.015,2.516,2.696]){
  const base=V(...ptD(u,y,-.005))
  rod(base.toArray(),base.addScaledVector(outward,.006).toArray(),.004,C)
 }
 let q=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(normal,vertical,lateral))
 let start=root.children.length
 const origin=V(...ptD(z,2.602,-.005))
 const corner2=(u,v)=>{
  const p=V(...ptD(u,v,-.005)).sub(origin).applyQuaternion(q.clone().invert())
  return new T.Vector2(p.z,p.y)
 }
 const plate=new T.Shape([corner2(a,stepY),corner2(b,stepY),corner2(b,2.71),corner2(a,2.71)])
 if(i===1){
  for(const d of [-.107,.107])instrument(plate,.025,d,.062,'RPM',-.77+d)
  instrument(plate,.048,0,.034,'SYNC',-.18)
  legend('CarverDash',(u,v)=>[-.0005,-.061-.023*v,(u-.5)*.132],(c,t)=>t('CARVER',384,65,123,742),768,128)
 }else{
  const names=i===0?['VOLTS','TEMP','OIL','TRIM','HOURS']:['OIL','TEMP','FUEL','HOURS','TRIM']
  const heads=i===0?['VOLTMETER','WATER TEMP','ENGINE OIL']:['ENGINE OIL','WATER TEMP','FUEL TANK']
  for(let j=0;j<5;j++){
   const u=j<3?(j-1)*.105:(j-3.5)*.113
   instrument(plate,j<3?.038:-.054,u,.036,names[j],names[j]==='TRIM'?1.9:[-.55,.08,.45,0,.4][j])
  }
  legend('GaugeTitles'+i,(u,v)=>[-.0006,.099-.014*v,(u-.5)*.315],(c,t)=>heads.forEach((s,j)=>t(s,180+j*360,25,25,319)),1080,48)
 }
 const shell=new T.ExtrudeGeometry(plate,{depth:.006,bevelEnabled:false,curveSegments:32})
 shell.rotateY(-P/2)
 add(shell,'26272c',.006,0,0,'InstrumentPanel'+i)
 for(const m of root.children.slice(start)){m.position.applyQuaternion(q).add(origin);m.quaternion.premultiply(q)}
 const hood=face([ptD(a,2.724,-.063),ptD(b,2.724,-.063),ptD(b,2.727,.035),ptD(a,2.727,.035)],glass)
 hood.material=new T.MeshStandardMaterial({color:0x493e37,opacity:.64,transparent:true,side:T.DoubleSide})
 rod(ptD(a,2.724,-.063),ptD(b,2.724,-.063),.004,'16161b')
}
// Print the switch legends in the same projected coordinates as the fittings.
// Use the local face normal for every fitting, including the angled wings.
function controlsPoint(z,y,depth){
 const normal=dashNormals[z<cuts[1]?0:z<cuts[2]?1:2]
 return V(...ptD(z,y+(switchTop-2.437)/2,-.006)).addScaledVector(normal,depth).toArray()
}
function dashLabel(name,z,y,w,h,lines,d=.0006){
 legend(name,(u,v)=>controlsPoint(z+w*(u-.5),y+h*(.5-v),d),(c,t)=>{
  lines.forEach((s,i)=>t(s,256,128*(i+.5)/lines.length,104/lines.length,490))
 },512,128)
}
function fitting(z,y,start,end,r,c){
 rod(controlsPoint(z,y,start),controlsPoint(z,y,end),r,c).name='LowerControl'
}
function toggleAt(z,y){
 fitting(z,y,0,.010,.010,C)
 fitting(z,y,.010,.012,.008,'111215')
 fitting(z,y,.012,.036,.0035,C)
}
for(const [j,name] of ['HORN','BILGE BLOWER','NAV LIGHTS','PANEL LIGHTS','CONTINUOUS','CONTINUOUS'].entries()){
 const z=.126+j*.047
 toggleAt(z,2.323)
 dashLabel('HelmSwitch'+j,z,2.348,.043,.015,name.split(' '))
 if(j===2)dashLabel('AnchorLights',z,2.298,.038,.007,['ANCHOR'])
}
for(const [z,title,left,right] of [[.188,'BATTERY TEST','BATTERY ONE','BATTERY TWO'],[.313,'FUEL LEVEL','PORT TANK','STBD TANK']]){
 toggleAt(z,2.391)
 dashLabel(title,z,2.416,.084,.01,[title])
 for(const s of S)dashLabel(title+s,z+s*.035,2.391,.043,.008,[s<0?left:right])
}
for(const z of [.306,.351])fitting(z,2.367,0,.005,.006,'328467')
dashLabel('BilgePumpLabel',.33,2.367,.026,.011,['BILGE','PUMPS'])
toggleAt(.95,2.356)
fitting(1.009,2.356,0,.022,.009,C)
dashLabel('SpotlightLabel',.95,2.327,.056,.009,['SPOTLIGHT'])
dashLabel('SpotlightOn',.95,2.377,.024,.008,['ON'])
dashLabel('SpotlightOff',.936,2.343,.018,.007,['OFF'])
dashLabel('DirectionLabel',1.009,2.38,.045,.016,['DIRECTION','CONTROL'])
dashLabel('GuestLabel',1.009,2.33,.04,.012,['GUEST'])
fitting(.86,2.374,0,.011,.032,'14151a')
dashLabel('FirePanel',.86,2.374,.048,.027,['AUTOMATIC','FIRE SYSTEM'],.0116)
fitting(.86,2.316,0,.018,.018,'b97630')
for(let s of S){
 let z=.59+s*.506
 const section=dashSection(z)
 grid(section.map(p=>[p,[4.397,p[1],z]]),W)
 face([section.at(-1),ptD(z,2.723),[4.397,2.647,z],[4.397,stepY,z]],W)

}
// Each plate and its moulded support use the same edge offsets. Move
// the high and low corners along the face rake to preserve the mounting plane.
const ignitionRise=.217,ignitionRun=.166
const ignitionEdges={rake:ignitionRun/ignitionRise,port:[.038,-.022],starboard:[-.006,.007]}
const trimEdges={rake:.235/.259,port:[.014,.009],starboard:[-.035,-.032]}
function sideFascia(name,profile,left,right,material,edges){
 const mesh=mould(profile,left,right,material)
 mesh.name=name
 const p=mesh.geometry.attributes.position
 for(let i=0;i<p.count;i++){
  const y=p.getY(i)
  if(y<2.6)continue
  const [inset,rise]=p.getZ(i)<.001?edges.port:edges.starboard
  p.setZ(i,p.getZ(i)+inset)
  // Leave the aft-facing panel's return at the windscreen sill height.
  if(y>2.69){
   p.setX(i,p.getX(i)+rise*edges.rake)
   p.setY(i,y+rise)
  }
 }
 mesh.geometry.computeVertexNormals()
}
sideFascia('IgnitionSupport',[[3.605,2.249],[3.712,2.5],[3.882,2.722],[4.417,2.636],[4.417,2.248]],-.057,.096,W,ignitionEdges)
sideFascia('IgnitionFascia',[[3.591,2.259],[3.7,2.5],[3.7+ignitionRun,2.5+ignitionRise],[3.885,2.705],[3.621,2.257]],-.044,.083,K,ignitionEdges)
for(let z of [-.013,.05]){
 const rake=.109/.241,axis=V(-1,rake,0).normalize()
 const point=(y,d)=>V(3.591+rake*(y-2.259),y,z).addScaledVector(axis,d).toArray()
 rod(point(2.353,0),point(2.353,.030),.019,C).name='IgnitionControl'
 rod(point(2.419,0),point(2.419,.023),.011,C).name='IgnitionControl'
 pipe([point(2.353,.030),[3.57,2.338,z],[3.568,2.281,z]],.003,C)
 box(3.563,2.234,z,.019,.102,.032,z<0?'e48028':W,.009)
}
legend('IgnitionWarning',(u,v)=>[3.70+ignitionRun*(.51-v*.45)-.001,2.50+ignitionRise*(.51-v*.45),-.019+.094*u],(c,t)=>{
 const lines=['WARNING','GASOLINE VAPORS CAN EXPLODE','BEFORE STARTING ENGINE','OPERATE BLOWER 4 MIN. AND CHECK','ENGINE COMPARTMENT FOR GASOLINE','VAPORS. RUN BLOWER BELOW','CRUISING SPEED.','','FOR SAFE AND PROPER OPERATION','READ YOUR OWNER’S MANUAL.']
 lines.forEach((s,i)=>t(s,256,48+i*46,i?25:42,486))
},512,512)
for(const [z,key] of [[-.013,'PORT'],[.05,'STBD']])
 legend('Ignition'+key,(u,v)=>[3.591+.452*(.133-.01*v)-.001,2.392-.01*v,z+.039*(u-.5)],(c,t)=>t(key,128,32,45),256,64)
const shifterAft=3.173
const soleY=2.018-dashLift
const trimHeight=x=>2.456+(x-3.641)/trimEdges.rake
const kneeX=3.497,kneeY=trimHeight(kneeX),shelfEnd=kneeX+.016
const trimBack=(x,y)=>[x+.012,y-.012*trimEdges.rake]
sideFascia('TrimSupport',[[shelfEnd,soleY],[shelfEnd,kneeY-.010],[3.891,2.720],
 [4.414,2.623],[4.414,2.143],[4.083,2.143],[4.083,soleY]],1.082,1.322,W,trimEdges)
sideFascia('TrimFascia',[[kneeX,kneeY],[3.876,2.715],
 trimBack(3.876,2.715),trimBack(kneeX,kneeY)],1.095,1.306,B,trimEdges)
// One stainless cup well in the aft end of the throttle shelf.
{
 const x=3.32,z=1.201
 const pitch=.09,top=u=>kneeY+pitch*(u-kneeX),rimY=top(x)
 function shelf(a,b,l,r,offset,base,color,name){
  const shape=new T.Shape([[a,l],[a,r],[b,r],[b,l]].map(v=>new T.Vector2(...v)))
  const hole=new T.Path()
  hole.absarc(x,z,.047,0,2*P,true);shape.holes.push(hole)
  const g=new T.ExtrudeGeometry(shape,{depth:1,bevelEnabled:false,curveSegments:36})
  g.rotateX(P/2)
  const p=g.attributes.position
  for(let i=0;i<p.count;i++){
   const y=top(p.getX(i))-offset
   p.setY(i,p.getY(i)<-.5?(base??y-.017):y)
  }
  g.computeVertexNormals()
  add(g,color,0,0,0,name)
 }
 shelf(shifterAft,shelfEnd,1.082,1.322,.016,soleY,W,'ShifterPedestal')
 shelf(3.188,kneeX+.002,1.095,1.306,0,null,B,'CupPanel')
 const rim=add(new T.TorusGeometry(.047,.004,12,56),C,x,rimY,z,'ShifterCupRim')
 rim.rotation.set(P/2,0,Math.atan(pitch),'ZXY')
 const well=add(new T.CylinderGeometry(.047,.042,.083,56,1,true),C,x,rimY-.0415,z,'ShifterCupWell')
 const lip=well.geometry.attributes.position
 for(let i=0;i<lip.count;i++)if(lip.getY(i)>0)lip.setY(i,lip.getY(i)+pitch*lip.getX(i))
 rod([x,rimY-.083,z],[x,rimY-.08,z],.047,K)
}
const trimPoint=(h,z,d=0)=>{
 const t=h*.94
 return [3.641+.235*t-.018*d,2.456+.259*t+.016*d,z-.0105*t]
}
for(const [j,h] of [.25,.37,.57,.69,.81].entries())for(const s of S){
 const z=1.205+s*(j<2?.023:.039)
 rod(trimPoint(h,z,-.18),trimPoint(h,z,.25),.014,'101117')
 rod(trimPoint(h,z,.25),trimPoint(h,z,.37),.011,'282b31')
}
for(const [h,title] of [[.94,'POWER TRIM'],[.88,'PORT            STBD'],[.81,'UP'],[.69,'UP / OUT'],[.57,'IN'],[.49,'TRIM TABS'],[.43,'DOWN'],[.18,'UP']]){
 legend('Trim'+title,(u,v)=>trimPoint(h+.033*(.5-v),1.205+(u-.5)*.115,.08),(c,t)=>t(title,256,32,37,492),512,64)
}
// Neutral is normal to the continuous trim plate. Rotate the controls
// and hidden linkage about the same mounting point in their own layers.
const binnacleX=3.576,binnacleZ=1.203,mountY=trimHeight(binnacleX)
const rakeQ=new T.Quaternion().setFromAxisAngle(V(0,0,1),Math.atan(1/trimEdges.rake))
const rakePoint=(point,pivot)=>point.sub(pivot).applyQuaternion(rakeQ).add(pivot)
function rakeControl(first,pivot){
 for(const part of root.children.slice(first)){
  rakePoint(part.position,pivot)
  part.quaternion.premultiply(rakeQ)
 }
}
{
 const first=root.children.length
 const x=binnacleX,z=binnacleZ,y=mountY,ink='16191d',shell='24282d',silver='999fa7'
 box(x,y+.004,z,.153,.009,.139,ink,.003,'BinnacleFlange')
 const hood=new T.Shape()
 hood.moveTo(-.074,.009)
 hood.lineTo(-.07,.048)
 hood.quadraticCurveTo(-.069,.056,-.058,.06)
 hood.lineTo(-.038,.071)
 hood.lineTo(.038,.071)
 hood.quadraticCurveTo(.062,.064,.066,.053)
 hood.lineTo(.07,.009)
 hood.closePath()
 add(new T.ExtrudeGeometry(hood,{depth:.12,bevelSegments:3,bevelThickness:.003,bevelSize:.003}),shell,x,y,z-.06,'BinnacleHood')
 legend('ShifterNeutral',(u,v)=>[x+.016-.021*v,y+.0753,z+.094*(u-.5)],(c,t)=>{
  c.fillStyle='#eeeeea';c.fillRect(0,0,512,112);t('← NEUTRAL →',256,56,63,492,'#19191a')
 },512,112)
 for(const s of S){
  const side=s<0?'Port':'Starboard',hub=y+.039,arm=z+s*.078
  const disc=(a,b,r,c)=>rod([x,hub,z+s*a],[x,hub,z+s*b],r,c)
  disc(.061,.073,.023,ink)
  disc(.069,.088,.03,shell)
  disc(.088,.09,.026,ink)
  const badge=add(new T.CircleGeometry(.017,32),C,x,hub,z+s*.0904,side+'MorseBadge')
  badge.rotation.y=s<0?P:0
  helmPrint(badge,192,192,(c,t)=>{
   c.fillStyle='#dce1e3';c.fillRect(0,0,192,192)
   c.strokeStyle='#213e85';c.lineWidth=4;c.beginPath();c.arc(96,96,87,0,2*P);c.stroke()
   t('MORSE',96,80,33,143,'#203d8f');t('INCOM',96,115,26,127,'#344879')
  })
  const len=.158
  const lever=new T.Shape()
  lever.moveTo(-.026,.012);lever.quadraticCurveTo(-.013,.033,-.012,.06)
  lever.lineTo(-.011,len);lever.lineTo(.011,len);lever.lineTo(.012,.06)
  lever.quadraticCurveTo(.013,.033,.026,.012);lever.closePath()
  add(new T.ExtrudeGeometry(lever,{depth:.014,bevelThickness:.002,bevelSize:.002,bevelSegments:2}),shell,x,hub,arm-.007,side+'ShiftLever')
  for(const [a,b] of [[.031,.034],[.037,.041],[.044,.049],[.052,.06],[.062,.076],[.078,.101],[.102,.138]]){
   box(x,hub+(a+b)/2,arm+s*.0094,.012,b-a,.0007,silver)
  }
  // Bow the grip gently between the two rounded end caps.
  const gy=hub+len,gz=z+s*.049
  const grip=add(new RoundedBoxGeometry(.034,.029,.078,5,.010),shell,x,gy,gz,side+'ShiftGrip')
  const pos=grip.geometry.attributes.position
  for(let i=0;i<pos.count;i++){
   const u=pos.getZ(i)/.039
   pos.setX(i,pos.getX(i)+.002*(1-u*u))
  }
  grip.geometry.computeVertexNormals()
  const pad=box(x-.0156,gy,gz,.003,.020,.059,'40464c',.0015,side+'GripPad')
  helmPrint(pad,256,96,c=>{
   c.fillStyle='#393f46';c.fillRect(0,0,256,96)
   let seed=57
   for(let i=0;i<256*96;i++){
    seed=(seed*16807)%2147483647
    c.fillStyle=seed%2?'#ffffff0a':'#00000020'
    c.fillRect(i%256,i>>8,1,1)
   }
  })
  for(const t of S){
   box(x-.016,gy,gz+t*.031,.003,.021,.0055,ink,.0014)
   box(x-.0169,gy,gz+t*.031,.0016,.018,.004,'32383e',.00075)
   box(x,gy,gz+t*.039,.028,.024,.002,ink,.001)
  }
 }
 rakeControl(first,V(x,y,z))
}
let nw=root.children.length
const leather='17181c',alloy='34353b'
rod([.013,0,0],[.311,0,0],.063,leather,.076)
add(new T.TorusGeometry(.186,.018,20,112),leather,0,0,0,'SteeringWheel').rotation.y=P/2
const stitches=[],triangles=[]
for(let i=0;i<196;i++){
 const a=i*P/98,j=i*4
 for(const k of [-1,1])for(const edge of [-1,1]){
  const x=-.006+k*.0015+edge*.00055,r=.186-Math.sqrt(.018**2-x*x)-.00025
  stitches.push(x,r*Math.sin(a+k*.011),r*Math.cos(a+k*.011))
 }
 triangles.push(j,j+1,j+2,j+2,j+1,j+3)
}
const seam=new T.BufferGeometry()
seam.setAttribute('position',new T.Float32BufferAttribute(stitches,3))
seam.setIndex(triangles);seam.computeVertexNormals()
add(seam,'504e4c',0,0,0,'RimStitching')
for(let i=0;i<3;i++){
 const a=i*2*P/3-P/2
 const spoke=new T.Shape([[.036,-.021],[.158,-.018],[.158,.018],[.036,.021]].map(p=>new T.Vector2(...p)))
 spoke.holes.push(new T.Path(slot(.1,0,.068,.010).map(p=>new T.Vector2(...p))))
 const g=new T.ExtrudeGeometry(spoke,{depth:.005,bevelSize:.0008,bevelThickness:.0008,bevelSegments:2})
 g.translate(0,0,-.0025);g.rotateY(-P/2);g.rotateX(-a)
 add(g,alloy,0,0,0,'SlottedSpoke')
 box(0,.16*Math.sin(a),.16*Math.cos(a),.026,.052,.048,leather,.009).rotation.x=-a
}
rod([.017,0,0],[-.01,0,0],.061,alloy)
rod([-.01,0,0],[-.024,0,0],.044,leather,.037)
rod([-.024,0,0],[-.026,0,0],.026,alloy)
add(new T.TorusGeometry(.026,.0016,8,48),leather,-.026,0,0).rotation.y=P/2
// Embossed T on the wheel centre.
const emblem=new T.Shape([[-17,12],[17,12],[17,5],[4,5],[4,-16],[-4,-16],[-4,5],[-17,5]].map(([x,y])=>new T.Vector2(x*.001,y*.001)))
const logo=new T.ExtrudeGeometry(emblem,{depth:.0015,bevelSize:.0006,bevelThickness:.0005,bevelSegments:3})
logo.rotateY(-P/2)
add(logo,'67686a',-.026,0,0,'CarverWheelT')
for(let i=0;i<8;i++){
 const y=.052*Math.sin(i*P/4),z=.052*Math.cos(i*P/4)
 rod([-.01,y,z],[-.014,y,z],.005,C,.0044)
 rod([-.014,y,z],[-.0145,y,z],.002,leather)
}
for(let m of root.children.slice(nw)){let q=new T.Quaternion().setFromAxisAngle(V(0,0,1),-.68);m.position.applyQuaternion(q).add(V(3.733,2.608,.59));m.quaternion.premultiply(q)}
box(4.144,2.723,.957,.053,.084,.154,W,.011)
box(4.113,2.73,.943,.011,.053,.107,B)
for(let y of [2.71,2.735,2.76])box(4.11,y,1.019,.014,.012,.019,K)
legend('DepthSounder',(u,v)=>[4.102,2.763-.077*v,.884+.145*u],(c,t)=>{
 t('STANDARD',206,21,27);t('DEPTH',306,227,38);t('DEPTH',448,51,20);t('ON ▲',448,128,20);t('OFF ▼',448,201,20)
},512,256)
box(4.31,2.683,.59,.247,.072,.231,W,.025)
legend('CompassCard',(u,v)=>[4.31+(1-2*v)*.061,2.73,.59+(2*u-1)*.061],(c,t)=>{
 for(let i=0;i<36;i++){
  const a=i*P/18
  t(i%9?String(i*10):'NESW'[i/9],256+201*Math.sin(a),256-201*Math.cos(a),i%9?15:32)
 }
},512,512)
rod([4.31,2.696,.59],[4.31,2.725,.59],.095,K)
add(new T.SphereGeometry(.069),glass,4.31,2.731,.59,"HelmCompass")
add(new T.SphereGeometry(.084,28,16,0,P,P*.01,P*.52),B,4.31,2.725,.59).rotation.y=P/2
for(const part of root.children.slice(dashStart))part.position.y+=dashLift
// Port glove box. The sloping front and horizontal return lift as one bent sheet.
{
 const lockerStart=root.children.length
 const top=2.659,hinge=3.937,bottom=2.456,black='303137'
 const portWall=y=>mix(-1.322,-1.295,(y-2.018)/.662)
 const outboard=portWall(top)+.128,inboard=-.233
 const z=(outboard+inboard)/2,span=inboard-outboard
 const hinges=[outboard+.137,inboard-.137]
 const slope=Math.atan2(ignitionRun,ignitionRise)
 const front=y=>3.810+(y-top)*ignitionRun/ignitionRise
 const sill=front(bottom)+.009
 const metal=new T.MeshStandardMaterial({color:'#'+black,metalness:.16,roughness:.48})
 function section(points,start,width,color,name){
  const shape=new T.Shape(points.map(([x,y])=>new T.Vector2(x,y)))
  return add(new T.ExtrudeGeometry(shape,{depth:width,bevelEnabled:false}),color,0,0,start,name)
 }
 // Leave the top and face open between the molded end cheeks.
 for(const [a,b] of [[portWall(top),outboard-.003],[z+span/2+.003,-.058]]){
  const port=a===portWall(top),cap=top-.014
  const outline=[[sill,2.387],[4.074,2.387]]
  if(port)outline.push([4.074,2.392],[sill+.019,2.392],[front(cap)+.026,cap])
  else {
   outline.push([4.074,2.55],[3.829,2.55],[3.829,cap])
   for(const u of [a,b-.009])box(3.9515,2.5975,u+.0045,.245,.095,.009,W)
  }
  outline.push([front(cap)+.009,cap],[sill,bottom])
  const cheek=section(outline,a,b-a,W,'HelmLockerCheek')
  if(port){
   const pos=cheek.geometry.attributes.position
   for(let i=0;i<pos.count;i++)if(pos.getZ(i)===0)pos.setZ(i,portWall(pos.getY(i))-a-.0003)
   cheek.geometry.computeVertexNormals()
  }
  // A through-cut in the ledge and a rolled metal rim around a tapered liner.
  const u=(a+b)/2,x=3.881
  const shelf=new T.Shape()
  shelf.moveTo(3.819,a);shelf.lineTo(4.074,a);shelf.lineTo(4.074,b);shelf.lineTo(3.819,b);shelf.closePath()
  const cut=new T.Path();cut.absarc(x,u,.046,0,2*P,true);shelf.holes.push(cut)
  const ledge=new T.ExtrudeGeometry(shelf,{depth:top-cap,bevelEnabled:false,curveSegments:32})
  ledge.rotateX(P/2)
  add(ledge,W,0,top,0,'LockerCupLedge')
  section([[front(cap)+.009,cap],[3.819,cap],[3.819,top]],a,b-a,W,'LockerRadius')
  const well=grid([[.041,-.087],[.046,.001],[.048,.004],[.052,.003],[.053,0],[.046,-.001],[.042,-.088]].map(([r,h])=>
   seq(64,t=>[x+r*Math.cos(t*2*P),top+h,u+r*Math.sin(t*2*P)])),C)
  well.name=port?'PortLockerCup':'InnerLockerCup'
  rod([x,top-.09,u],[x,top-.086,u],.042,'536068').name=well.name+'Base'
 }
 section([[sill,2.387],[sill+.004,2.379],[3.915,2.314],[4.074,2.314],[4.074,2.387]],
   portWall(2.387),-.058-portWall(2.387),W,'HelmLockerSill')
 // Raised retaining lip and recessed flange under the closed acrylic.
 box(sill+.012,2.420,z,.024,.066,span+.006,W,.004,'LockerRetainer')
 box(sill+.016,2.452,z,.03,.006,span+.006,W,.002,'LockerReturn')
 for(const side of S){
  const u=z+side*(span/2-.006)
  section([[sill+.003,bottom],[front(top)+.009,top-.009],[hinge,top-.009],[hinge,top-.023],
    [front(top)+.016,top-.023],[sill+.02,bottom]],u-.009,.018,W,'LockerReveal')
 }
 for(const u of [outboard+.04,z,inboard-.04])rod([sill-.001,2.415,u],[sill+.002,2.415,u],.0035,K)
 // Follow the curved bridge skin with a 20 mm shell allowance.
 const offset=helmAdvance+lockerAdvance,skin=boat.getObjectByName('BridgeForebody')
 const liner='dedacf',inside=z+span/2+.003
 const rows=seq(12,t=>{
  const y=mix(2.3915,2.603,t)
  return seq(32,f=>{
   const u=mix(portWall(y)+.006,inside,f)
   const ray=new T.Raycaster(V(screenStart,y,u),V(1,0,0))
   const hit=ray.intersectObject(skin,false)[0]
   return [hit.point.x-offset-.020,y,u]
  })
 })
 grid(rows,liner).name='PortHelmBacking'
 const floor=rows[0],roof=rows.at(-1)
 grid(floor.map(p=>[[sill,p[1],p[2]],p]),liner).name='HelmLockerFloor'
 grid(roof.map(p=>[[4.074,2.635,p[2]],[4.16,2.635,p[2]],[4.22,p[1],p[2]],p]),liner).name='HelmLockerCeiling'
 grid(rows.map(row=>[[Math.max(sill+.019,front(row[0][1])+.012),row[0][1],row[0][2]],row[0]]),liner).name='LockerWingLiner'
 grid(rows.map(row=>[[4.074,row[0][1],inside],row.at(-1)]),liner)
 // Close the returns alongside the dip beneath the screen mounts.
 for(const u of [roof[0][2],inside]){
  const aft=u===inside?4.074:front(2.603)+.012
  face([[aft,2.603,u],[4.22,2.603,u],[4.16,2.635,u],[u===inside?aft:front(2.635)+.012,2.635,u]],liner)
 }
 box((4.074+4.371-lockerAdvance)/2,2.6385,-.6805,4.371-lockerAdvance-4.074,.007,1.246,W)
 box((4.074+4.371-lockerAdvance)/2,2.51,-.153,4.371-lockerAdvance-4.074,.25,.19,W)
 box((hinge+4.076)/2,2.647,z,4.072-hinge,.024,span+.006,W,.003)
 for(const u of hinges){
  box(hinge+.021,top+.004,u,.04,.006,.041,black,.002)
  rod([hinge,top+.010,u-.023],[hinge,top+.010,u+.023],.005,black)
  for(const s of S)rod([hinge+.026,top+.007,u+s*.011],[hinge+.026,top+.010,u+s*.011],.003,C)
 }
 movable('PortHelmLocker',[hinge,top+.010,z],'rz',-P,()=>{
  const edge=front(top)
  // Continuous bent acrylic with concentric inner and outer radii.
  const r=.014,cx=edge+r*Math.tan((P/2-slope)/2),cy=top-r
  const bend=radius=>seq(10,t=>[cx+radius*Math.cos(mix(P-slope,P/2,t)),cy+radius*Math.sin(mix(P-slope,P/2,t))])
  const profile=[[front(bottom),bottom],...bend(r),[hinge-.002,top],[hinge-.002,top-.006],
   ...bend(r-.006).reverse(),[front(bottom)+.006/Math.cos(slope),bottom]]
  section(profile,outboard,span,black,'HelmLockerDoor').material=metal
  // Pale reverse face visible with the lid folded over the dash.
  section([[front(bottom+.006)+.0076,bottom+.006],[front(top-.012)+.0076,top-.012],
    [front(top-.012)+.0082,top-.012],[front(bottom+.006)+.0082,bottom+.006]],outboard+.007,span-.014,'b2b6b8','LockerInside')
  for(const u of hinges){
   box(hinge-.021,top+.004,u,.04,.006,.041,black,.002)
   for(const s of S)rod([hinge-.026,top+.007,u+s*.011],[hinge-.026,top+.010,u+s*.011],.003,C)
  }
  const y=bottom+.047,u=inboard-.055
  for(const [depth,h,w,color] of [[.002,.038,.064,C],[.004,.029,.055,B],[.007,.016,.039,C],[.011,.019,.009,K]]){
   box(front(y)-depth,y,u,.003,h,w,color,.001,'HelmLockerLatch').rotation.z=-slope
  }
  marking('HelmLockerBadge',C,(a,b)=>[front(y+b)-.001,y+b,u-.204+a],stroke=>{
   for(const [i,ch] of [...'CARVER'].entries())for(const path of glyph[ch].split(' ')){
    stroke(.003,...[...path].map(c=>{
     const n=parseInt(c,16)
     return [i*.021+n%3*.008,(2-Math.floor(n/3))*.004]
    }))
   }
  })
 })
 legend('Inclinometer',(u,v)=>{
  const y=2.623-.058*v
  return [front(y)+.005,y,-.204+.118*u]
 },(c,t)=>{
  c.translate(256,-112)
  c.fillStyle='#17181c';c.beginPath();c.arc(0,0,345,.26*P,.74*P);c.lineTo(-175,124);c.lineTo(175,124);c.fill()
  c.strokeStyle='#819658';c.lineWidth=22;c.beginPath();c.arc(0,0,320,.30*P,.70*P);c.stroke()
  for(let i=-9;i<=9;i++){
   c.save();c.rotate(i*.076);c.fillStyle='#eee';c.fillRect(-2,301,4,i%3?-15:-26)
   if(i%3===0)t(String(Math.abs(i*5)),0,253,29)
   c.restore()
  }
  t('Lev-O-Gage',0,166,27)
 },512,244)
 for(const part of root.children.slice(lockerStart))part.position.x+=lockerAdvance
}
const lowerHelmX=4.083
// The lower console is one recessed fascia. Its starboard half is the
// landing for the sliding acrylic panel, clear of the ignition and shifters.
{
 const front=lowerHelmX,back=4.695,base=2.0135,port=-.666
 // One inch of visible fascia above the opening. Acrylic overlaps the
 // reveal by 9.5 mm at each edge, with the lower guide fixed.
 const openingBase=2.0445,openingTop=consoleBottom-.0254
 const y=(openingBase+openingTop)/2,openingHeight=openingTop-openingBase
 const ceiling=openingTop+.0155,insideHeight=ceiling-2.0255,insideY=ceiling-insideHeight/2
 const width=1.084,height=openingHeight+.019,travel=width-.09,slideX=front+.046
 const wall=h=>mix(1.322,1.295,(h-2.018)/.662)
 // Shape X maps to starboard, extrusion runs aft.
 function panel(shape,x,depth,c,name){
  const g=new T.ExtrudeGeometry(shape,{depth,bevelEnabled:false,curveSegments:12})
  g.rotateY(-P/2)
  return add(g,c,x,0,0,name)
 }
 function outline(w,h,r){
  const path=new T.Shape(),a=w/2-r,b=h/2-r
  for(const [i,[u,v]] of [[a,b],[-a,b],[-a,-b],[a,-b]].entries())
   path.absarc(port+u,y+v,r,i*P/2,(i+1)*P/2)
  path.closePath()
  return path
 }
 // Continuous front face. The passage turns inboard behind the slider.
 const faceShape=new T.Shape([[-wall(base),base],[wall(base),base],[wall(2.143+dashLift),2.143+dashLift],
  [1.082,2.143+dashLift],[1.082,2.264+dashLift],[.096,2.264+dashLift],[.096,2.248+dashLift],[-.057,2.248+dashLift],
  [-.057,2.314],[-wall(2.314),2.314],[-wall(2.235),2.235]].map(p=>new T.Vector2(...p)))
 faceShape.holes.push(outline(width-.028,openingHeight,.038))
 panel(faceShape,front+.016,.016,W,'LowerHelmFront')
 const lining='d6d1c3',depth=back-front-.016,mid=back-depth/2
 box(mid,2.022,-.091,depth,.015,2.404,lining,.003,'HelmStorageFloor')
 box(mid,(consoleBottom+ceiling)/2,-.091,depth,consoleBottom-ceiling,2.404,lining,.002,'HelmStorageCeiling')
 box(back,insideY,-.091,.015,insideHeight,2.404,lining,.002,'HelmStorageBack')
 box(mid,insideY,1.111,depth,insideHeight,.014,lining,.002)
 box((back+front+.20)/2,insideY,-1.293,depth-.184,insideHeight,.014,lining,.002)
 for(const s of S){
  // Concealed guides inside the floor and ceiling returns.
  const railY=y+s*(height/2+.003)
  box(slideX-.004,railY,port+travel/2,.018,.004,width+travel+.014,B,.001,'HelmSliderTrack')
  for(const side of S)box(slideX-.004+side*.007,railY-s*.004,port+travel/2,.003,.009,width+travel+.014,K,.001)
 }
 movable('HelmStorage',[slideX,y,port],'z',travel,()=>{
  const cut=fingerHole(outline(width,height,.05),port-width/2+.047,y)
  panel(cut,slideX,.008,B,'SmokedPlexiglass').material=smoke
 })
 root.children.at(-1).userData.fingerHole=[-.004,0,-width/2+.047]
}
for(const part of root.children.slice(consoleStart))part.position.x+=helmAdvance

// Flush port locker: pocket the track into the inner skin and use the
// existing wing volume between the liner and the sloping outer laminate.
{
 const aft=2.693-helmSetback,end=4.156-helmSetback,x=3.062-helmSetback,y=2.2654,slideZ=-.037
 const w=.697,h=.292,travel=w-.09,low=y-h/2-.016,high=y+h/2+.016
 const join=lowerHelmX+helmAdvance,throat=join+.016,limit=join+.20
 const wall=v=>-1.322+.027*(v-2.018)/.662
 const back=v=>-sideWidth(v)+.014
 function profile(width,height,r){
  const path=new T.Path(),a=width/2-r,b=height/2-r
  for(const [i,[u,v]] of [[a,b],[-a,b],[-a,-b],[a,-b]].entries())
   path.absarc(x+u,y+v,r,i*P/2,(i+1)*P/2)
  path.closePath()
  return path
 }
 const rect=[[aft,low],[end,low],[end,high],[aft,high]]
 const xy=points=>points.map(([u,v])=>new T.Vector2(u,v))
 // Leave a throat under the dash sill into the forward compartment.
 const skin=new T.Shape(xy([...portWingEdge,[limit,2.018],[limit,2.235],[throat,2.235],[throat,2.018]]))
 skin.holes.push(new T.Path(xy(rect)))
 const geo=new T.ShapeGeometry(skin),pos=geo.attributes.position
 for(let i=0;i<pos.count;i++){
  const u=pos.getX(i),v=pos.getY(i)
  const edge=portWingEdge.find(([a,b])=>Math.hypot(a-u,b-v)<1e-5)
  pos.setZ(i,edge?edge[2]:wall(v))
 }
 geo.computeVertexNormals()
 add(geo,W,0,0,0,'PortWingInnerSkin')
 // Same rake for the recess, acrylic and hardware throughout the slide.
 const start=root.children.length
 const frame=new T.Shape(xy(rect))
 frame.holes.push(profile(w-.034,h-.03,.039))
 // The panel runs behind the fixed skin. Both sliders stop with a
 // narrow strip exposed so the pull can be used to close the door.
 add(new T.ExtrudeGeometry(frame,{depth:.012,bevelEnabled:false}),W,0,0,-.012,'PortWingFrame')
 for(const side of S){
  const guideY=y+side*(h/2+.005)
  box((aft+end)/2,guideY,-.027,end-aft,.008,.03,B,.001,'WingSliderTrack')
  for(const lip of S)box((aft+end)/2,guideY-side*.006,slideZ+.004+lip*.007,end-aft,.011,.003,K,.001)
 }
 movable('PortWingStorage',[x,y,slideZ],'x',travel,()=>{
  const shape=fingerHole(new T.Shape(profile(w,h,.05).getPoints()),x-w/2+.045,y)
  add(new T.ExtrudeGeometry(shape,{depth:.008,bevelEnabled:false,curveSegments:24}),B,0,0,slideZ,'PortWingSlider').material=smoke
 })
 root.children.at(-1).userData.fingerHole=[-w/2+.045,0,.004]
 for(const part of root.children.slice(start)){
  part.position.z+=wall(part.position.y)
  part.traverse(m=>{
   if(!m.isMesh)return
   if(m!==part)m.position.z+=wall(m.position.y)-wall(0)
   m.geometry.applyMatrix4(new T.Matrix4().makeShear(0,0,0,.027/.662,0,0))
  })
 }
 const liner='d6d1c3',base=2.03,ceiling=2.43
 function lining(a,b,top,name){
  grid([a,b].map(u=>[[u,base,back(base)],[u,top,back(top)]]),liner).name=name
 }
 lining(aft,end,ceiling,'WingLockerLiner')
 lining(end,limit,2.235,'WingLockerExtension')
 grid([aft,throat].map(u=>[[u,base,back(base)],[u,base,wall(base)]]),liner).name='WingLockerFloor'
 grid([aft,end].map(u=>[[u,ceiling,back(ceiling)],[u,ceiling,wall(ceiling)]]),liner)
 grid([end,throat].map(u=>[[u,2.235,back(2.235)],[u,2.235,wall(2.235)]]),liner)
 for(const [u,b,t] of [[aft,base,ceiling],[end,2.235,ceiling],[limit,base,2.235]])
  grid([b,t].map(v=>[[u,v,back(v)],[u,v,u===limit?-1.293:wall(v)]]),liner)
 for(const v of [base,2.235])
  grid([throat,limit].map(u=>[[u,v,back(v)],[u,v,-1.293]]),liner)
 grid([base,2.235].map(v=>[[throat,v,wall(v)],[throat,v,-1.293]]),liner)
}
// Vinyl coaming pads above the side storage. The forward bevel on the
// starboard pad ends short of the shifter pedestal and its cup shelf.
for(const side of S){
 const id=side<0?'Port':'Starboard',end=side<0?3.982:shifterAft+helmAdvance-.04
 const skin=side<0?[boat.getObjectByName('PortWingInnerSkin')]:
  [3,4,5,6].map(i=>boat.getObjectByName('StarboardWingFacet2_'+i))
 const low=side<0?2.451:2.438,high=2.628
 const outline=new T.Shape()
 outline.moveTo(2.624,low)
 outline.lineTo(end-.09,low)
 outline.quadraticCurveTo(end-.066,low,end-.06,low+.021)
 outline.lineTo(end-.003,high-.034)
 outline.quadraticCurveTo(end+.009,high,end-.029,high)
 outline.lineTo(2.815,high)
 outline.quadraticCurveTo(2.788,high,2.757,high-.013)
 outline.lineTo(2.618,2.556)
 outline.quadraticCurveTo(2.59,2.543,2.59,2.52)
 outline.lineTo(2.59,low+.032)
 outline.quadraticCurveTo(2.59,low,2.624,low)
 const vinyl=new T.ExtrudeGeometry(outline,{depth:.024,bevelSize:.012,bevelThickness:.012,bevelSegments:5,curveSegments:8})
 const faceAt=y=>1.253-.09*(y-low)
 const pos=vinyl.attributes.position
 // Fit the back of the pad to the changing slope beneath the bimini mounts.
 for(let i=0;i<pos.count;i++){
  const x=pos.getX(i),y=pos.getY(i),d=pos.getZ(i)+.012
  const hit=new T.Raycaster(V(x,y,0),V(0,0,side)).intersectObjects(skin,false)[0]
  if(!hit)throw Error(id+' pad outside coaming at '+[x,y])
  const depth=Math.abs(hit.point.z)-faceAt(y)+.003
  pos.setZ(i,faceAt(y)+(d<.012?d:mix(.012,depth,(d-.012)/.036)))
 }
 vinyl.computeVertexNormals()
 const pad=add(vinyl,'f1eee5',0,0,0,id+'HelmPad')
 pad.scale.z=side
 for(const x of [2.86,end-.18]){
  const seam=seq(12,t=>{
   const y=mix(low,high,t)
   return [x+.113*(.5-t),y,side*(faceAt(y)-.0003)]
  })
  pipe(seam,.0015,'c3bcae').name=id+'PadSeam'
 }
 for(const [x,y] of [[2.63,2.485],[end-.058,high-.028],[end-.099,low+.028]]){
  const z=faceAt(y)
  rod([x,y,side*(z+.001)],[x,y,side*(z-.003)],.009,C)
  rod([x,y,side*(z-.003)],[x,y,side*(z-.006)],.0075,'eeeadd',.006)
 }
}
// Searchlight shoe aligned with the raked bridge face.
{
 const finishSearchlight=captureLayer('Searchlight')
 const mount=bridgeFace(40,.39)
 const tangent=bridgeFace(40,.391).sub(bridgeFace(40,.389))
 const n=V(tangent.y,-tangent.x,0).normalize()
 const axis=d=>mount.clone().addScaledVector(n,d).toArray()
 for(const [a,b,r,t,c] of [[-.004,.002,.077,.077,K],[.002,.014,.077,.073,W],[.014,.028,.059,.057,W],[.028,.034,.056,.056,H],[.034,.087,.056,.049,W]])
  rod(axis(a),axis(b),r,c,t)
 for(let i=0;i<4;i++){
  const f=d=>V(...axis(d)).addScaledVector(V(-n.y,n.x,0),.066*Math.cos(i*P/2)).setZ(.066*Math.sin(i*P/2)).toArray()
  rod(f(.013),f(.016),.0038,C)
 }
 const pivot=V(...axis(.08)).add(V(0,.107,0))
 rod(axis(.08),pivot.toArray(),.049,W,.043)
 const lampStart=root.children.length
 const section=(x,w,h)=>seq(48,t=>[x,2.455+h*corner(Math.sin(2*P*t)),w*corner(Math.cos(2*P*t))])
 const loft=(a,c)=>grid(a.map(v=>section(...v)),c)
 loft([[5.193,.001,.001],[5.196,.06,.036],[5.207,.082,.055],[5.235,.094,.062],[5.36,.105,.066],[5.422,.112,.068],[5.426,.109,.065],[5.426,.099,.055]],W).name='SearchlightHousing'
 loft([[5.426,.099,.055],[5.4,.089,.049],[5.396,.086,.046]],H)
 loft([[5.396,.087,.047],[5.395,.08,.041]],B)
 loft([[5.395,.08,.041],[5.373,.071,.036],[5.354,.046,.024],[5.348,.012,.01]],C)
 rod([5.342,2.455,0],[5.376,2.455,0],.013,W)
 const lens=loft([[5.396,.081,.042],[5.402,.063,.032],[5.405,0,0]],'b7dded')
 lens.material=lens.material.clone()
 Object.assign(lens.material,{transparent:true,opacity:.32,depthWrite:false,roughness:.11})
 for(const s of S)box(5.311,2.52,s*.028,.124,.006,.009,W,.003)
 const offset=pivot.clone().sub(V(5.303,2.433,0))
 for(const m of root.children.slice(lampStart))m.position.add(offset)
 const socketStart=root.children.length
 // Antenna socket and rounded puck just aft of the lamp.
 rod([5.033,2.438,0],[5.063,2.469,0],.041,C,.029)
 rod([5.063,2.464,0],[5.063,2.594,0],.014,C)
 rod([5.063,2.578,0],[5.063,2.604,0],.015,W,.043)
 box(5.063,2.609,0,.092,.035,.092,W,.017)
 const socket=bridgeFace(40,.604)
 socket.y-=.005
 socket.sub(V(5.033,2.438,0))
 for(const m of root.children.slice(socketStart))m.position.add(socket)
 finishSearchlight()
}

group('Canvas • navy bimini')
// Four crowned bows sit under the canvas. Auxiliary legs pivot off the
// two main tubes, leaving a clear V above the windscreen on both sides.
{
 const fabric='10172c', width=1.433
 function roof(t,u){
  const z=2*u-1
  return [2.20+2.21*t+.065*(1-2*t)*z**4,3.751+.131*(1-z*z)+.091*Math.sin(P*t)-.033*Math.sin(3*P*t)**2,width*z]
 }
 const canopy=seq(60,t=>seq(40,u=>roof(t,u)))
 grid(canopy,fabric)
 for(const edge of [canopy[0],canopy.at(-1),canopy.map(a=>a[0]),canopy.map(a=>a.at(-1))]){
  const hem=edge.map(([x,y,z])=>[x,y-.078,z])
  grid(edge.map((p,i)=>[p,hem[i]]),fabric)
  pipe(hem,.005,N)
 }
 const lerp=(a,b,t)=>a.map((v,i)=>mix(v,b[i],t))
 function ferrule(a,b,t,len=.052,r=.016,color=C){
  const d=len/(2*V(...a).distanceTo(V(...b)))
  rod(lerp(a,b,t-d),lerp(a,b,t+d),r,color)
 }
 function pivotPin([x,y,z]){
  rod([x,y,z-.019],[x,y,z+.019],.013,C)
  rod([x,y,z-.021],[x,y,z+.021],.006,K)
 }
 for(let i=0;i<4;i++){
  const t=i/3,[x,y]=roof(t,1)
  const crown=seq(36,u=>{
   const [a,b,c]=roof(t,.064+.872*u)
   return [a,b-.014,c]
  })
  const shoulder=s=>[[x,y+.009,s*1.31],[x,y-.029,s*1.354],[x,y-.092,s*1.371]]
  pipe([...shoulder(-1).reverse(),...crown,...shoulder(1)],.012).name='BiminiBow'+i
 }
 for(const s of S){
  const side=s<0?'Port':'Starboard'
  function mount(x,y,z){
   box(x,y,s*z,.084,.012,.046,C,.005)
   const p=[x,y+.026,s*z]
   box(x,y+.016,s*z,.031,.025,.026,C,.005)
   pivotPin(p)
   return p
  }
  const ends=[0,1,2,3].map(i=>{
   const [x,y]=roof(i/3,1)
   return [x,y-.092,s*1.371]
  })
  // Offset the fork from its parent tube so each brace ends in an eye.
  function hinge(base,tip,t,direction,label){
   const at=lerp(base,tip,t)
   const axis=V(...tip).sub(V(...base)).normalize()
   const offset=V(-axis.y,axis.x,0).normalize()
   if(offset.dot(V(...direction).sub(V(...at)))<0)offset.negate()
   const pin=V(...at).addScaledVector(offset,.033).toArray()
   ferrule(base,tip,t,.071,.018)
   for(const k of S){
    const delta=.027/V(...tip).distanceTo(V(...base))
    ferrule(base,tip,t+k*delta,.005,.019,K)
    const shift=p=>[p[0],p[1],p[2]+k*.012]
    box(...shift(lerp(at,pin,.5)),.048,.025,.007,C,.003).rotation.z=Math.atan2(offset.y,offset.x)
    const [x,y,z]=pin
    rod([x,y,z+.016*k],[x,y,z+.023*k],.009,K)
    rod([x,y,z+.023*k],[x,y,z+.026*k],.007,C)
   }
   pivotPin(pin)
   const [x,y,z]=pin
   rod([x,y,z-.008],[x,y,z+.008],.015,K).name=side+label
   return pin
  }
  function socket(a,b){
   const length=V(...a).distanceTo(V(...b))
   ferrule(a,b,.031/length,.039,.016)
   ferrule(a,b,.052/length,.005,.016,K)
  }
  const aft=mount(2.02,2.352,1.421),fore=mount(4.334+helmAdvance,2.68,1.325)
  for(const [i,stay,base] of [[0,aft,mount(3.36,2.68,1.332)],[3,fore,mount(3.56,2.68,1.332)]]){
   const tip=ends[i],middle=ends[i===0?1:2]
   rod(base,tip,.012).name=side+'MainBowLeg'+i
   socket(base,tip)
   const joint=hinge(base,tip,.681,middle,'BowHinge'+i)
   rod(joint,middle,.011)
   socket(joint,middle)
   const elbow=[2.062,2.684,s*1.384]
   const anchor=hinge(base,tip,.925,i===0?elbow:stay,'StayHinge'+i)
   if(i===0){
    const a=V(...lerp(elbow,stay,.155)),b=V(...lerp(elbow,anchor,.055))
    const bend=new T.QuadraticBezierCurve3(a,V(...elbow),b)
    rod(stay,a.toArray(),.012).name=side+'Stay0'
    add(new T.TubeGeometry(bend,12,.012,16),C).name=side+'AftBend'
    rod(b.toArray(),anchor,.012).name=side+'UpperStay'
    socket(stay,elbow)
    socket(anchor,elbow)
   }else{
    rod(stay,anchor,.011).name=side+'Stay3'
    socket(stay,anchor)
    socket(anchor,stay)
   }
  }

 }
}
// Same section through the fixed sole and locker floor below the square aft lid.
// Keep the full lower cutout outboard of the 437.5 mm web face.
const aftHatchShift=-.113
const bilgePort=-.58+aftHatchShift,bilgeInboard=-.337+aftHatchShift
function dinetteCut(d=0){
 const a=2.11+d,b=2.344-d,c=bilgePort+d,e=bilgeInboard-d,r=.019,q=new T.Shape()
 q.moveTo(a+r,c);q.lineTo(b-r,c);q.quadraticCurveTo(b,c,b,c+r)
 q.lineTo(b,e-r);q.quadraticCurveTo(b,e,b-r,e)
 q.lineTo(a+r,e);q.quadraticCurveTo(a,e,a,e-r)
 q.lineTo(a,c+r);q.quadraticCurveTo(a,c,a+r,c)
 return q
}
group('Salon • carpet and companionway')
// The carpet follows the vessel axes across the fixed panels and lids.
// Separate meshes keep the wood underside visible when a hatch opens.
const carpetTop=.0685,pile=.009
const carpetMat=new T.MeshStandardMaterial({color:0x625e5b,roughness:1})
const boardMat=new T.MeshStandardMaterial({color:0xa67a52,roughness:.76})
// Draw tapered strands in small tufts. Wrap every stroke across tile
// boundaries and derive the lighting normals from the same raised yarns.
function carpetTextures(){
 const n=256,height=new Float32Array(n*n),tone=new Float32Array(n*n).fill(65)
 let seed=179
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const at=(x,y)=>(y&255)*n+(x&255)
 for(let k=0;k<5200;k++){
  const x=rand()*n,y=rand()*n,lean=rand()*2*P,shade=rand()*30
  for(let j=0;j<5;j++){
   const a=lean+1.7*(rand()-.5),u=Math.cos(a),v=Math.sin(a)
   const len=4+rand()*6,bend=(rand()-.5)*4,h=.55+.45*rand(),c=65+shade+rand()*37
   const ox=x+3*rand(),oy=y+3*rand()
   for(let l=0;l<=len;l+=.65){
    const t=l/len,r=1.15-.4*t,dx=ox+u*l-v*bend*t*t,dy=oy+v*l+u*bend*t*t
    for(let i=Math.floor(dx);i<=Math.ceil(dx);i++)for(let b=Math.floor(dy);b<=Math.ceil(dy);b++){
     const q=at(i,b),f=Math.max(0,1-((i-dx)**2+(b-dy)**2)/(r*r))
     if(!f)continue
     tone[q]+=(c+30*t-14-tone[q])*f
     height[q]+=(h*(.35+.65*t)-height[q])*f
    }
   }
  }
 }
 for(const normal of [false,true]){
  function paint(canvas){
   canvas.width=canvas.height=n
   const ctx=canvas.getContext('2d'),img=ctx.createImageData(n,n)
   for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const i=at(x,y)
    if(normal){
     const a=1.35*(height[at(x-1,y)]-height[at(x+1,y)])
     const b=1.35*(height[at(x,y+1)]-height[at(x,y-1)])
     const scale=127/Math.hypot(a,b,1)
     img.data.set([128+a*scale,128+b*scale,128+scale,255],4*i)
    }else{
     const c=2*Math.round(tone[i]/2)
     img.data.set([c,c-4,c-7,255],4*i)
    }
   }
   ctx.putImageData(img,0,0)
   const map=new T.CanvasTexture(canvas)
   map.name=normal?'Cabin pile normals':'Heathered cabin carpet'
   map.wrapS=map.wrapT=T.RepeatWrapping
   map.anisotropy=8
   if(normal)carpetMat.normalMap=map
   else{
    map.colorSpace=T.SRGBColorSpace
    carpetMat.map=map
    carpetMat.color.setHex(0xffffff)
   }
  }
  panelPrinters.push(paint)
  if(typeof document!=='undefined')paint(document.createElement('canvas'))
 }
}
carpetTextures()
function boardTexture(mat){
 function paint(canvas){
  const n=128
  canvas.width=canvas.height=n
  const ctx=canvas.getContext('2d'),pixels=ctx.createImageData(n,n)
  let seed=179
  const noise=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)-.5
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){
   const x=2*P*i/n,y=2*P*j/n
   let c
   const grain=14*y+1.6*Math.sin(x+.7*Math.sin(2*y))+.52*Math.cos(3*x+y)
   c=3*Math.round((7*Math.sin(grain)+4*Math.cos(3*grain)+6*Math.cos(3*y)+11*noise())/3)
   if(j>=108)c=(Math.floor((j-108)/4)%2?14:-17)+(j%4===0?-19:0)
   pixels.data.set([158+c,114+c,76+c*.8,255],4*(j*n+i))
  }
  ctx.putImageData(pixels,0,0)
  const map=new T.CanvasTexture(canvas)
  map.name='Cabin plywood'
  map.wrapS=map.wrapT=T.RepeatWrapping
  map.colorSpace=T.SRGBColorSpace
  map.anisotropy=8
  mat.map=map
  mat.color.setHex(0xffffff)
 }
 panelPrinters.push(paint)
 if(typeof document!=='undefined')paint(document.createElement('canvas'))
}
boardTexture(boardMat)
function carpetPanel(points,opening,name,base=.0455){
 const shape=points instanceof T.Shape?points:new T.Shape(points.map(([x,z])=>new T.Vector2(x,z)))
 if(opening)shape.holes.push(opening)
 function layer(y,h,wood){
  const g=new T.ExtrudeGeometry(shape,{depth:h,curveSegments:24,bevelEnabled:false})
  const {position:p,uv}=g.attributes
  for(let i=0;i<p.count;i++){
   const x=p.getX(i),z=p.getY(i),d=p.getZ(i)
   if(wood)uv.setXY(i,x/1.6,i<g.groups[0].count ? .40+.38*z/1.5:(108.5+19*d/h)/128)
   else uv.setXY(i,(x+d)/.24,(z+d)/.24)
  }
  g.rotateX(P/2)
  const mesh=add(g,wood?'a67a52':F,0,y,0,name+(wood?'Plywood':'Carpet'))
  mesh.material=wood?boardMat:carpetMat
  return mesh
 }
 layer(carpetTop-pile,carpetTop-pile-base,true)
 return layer(carpetTop,pile,false)
}
function floorRect(a,b,c,d,name,base){
 return carpetPanel([[a,c],[b,c],[b,d],[a,d]],null,name,base)
}
floorRect(1.991,6.117,.32,1.475,'StarboardSalon',.045)
const waterStart=2.49,aftSeam=-.2335
carpetPanel([[1.991,-1.475],[6.117,-1.475],[6.117,-.32],[5.003,-.32],
 [5.003,-.44],[3.967,-.44],[3.967,-.32],[waterStart,-.32],[waterStart,aftSeam],[1.991,aftSeam]],dinetteCut(),'PortSalon').name='PortSalonSole'
floorRect(1.991,waterStart,aftSeam,.32,'AftSalon',.045)
floorRect(6.021,6.117,-.32,.32,'ForwardSalon',.045)
for(let [a,b,name] of [[waterStart,3.967,'Water'],[3.967,5.003,'Sump'],[5.003,6.021,'Holding']]){
 let x=(a+b)/2
 if(name==='Sump'){
  // Photo estimate for the removable carpeted board, independent of bay size.
  const l=24*.0254,w=18*.0254,gap=.0025,top=carpetTop,depth=.023
  const cx=4.379,cz=-.165
  const rect=(dx,dz,u=cx,v=cz)=>new T.Path([[u-dx,v-dz],[u+dx,v-dz],[u+dx,v+dz],[u-dx,v+dz]].map(q=>new T.Vector2(...q)))
  const surround=new T.Shape(rect((b-a)/2,.38,x,-.06).getPoints())
  surround.holes.push(rect(l/2+gap,w/2+gap))
  const land=new T.Shape(rect(l/2+.022,w/2+.022).getPoints())
  land.holes.push(rect(l/2-.013,w/2-.013))
  function board(shape,y,h,color,title){
   const geo=new T.ExtrudeGeometry(shape,{depth:h,curveSegments:24,bevelEnabled:false})
   add(geo.rotateX(P/2),color,0,y,0,title)
  }
  carpetPanel(surround,null,'SumpSurround').name='SumpSurround'
  board(land,top-depth,.014,W,'SumpLanding')
  // Pivot at the carpet line so the lower edge swings inboard of the lip.
  movable('SumpCover',[cx,top,cz-w/2],'rx',-1.76,()=>{
   const lid=new T.Shape(rect(l/2,w/2).getPoints()),pull=new T.Path()
   pull.absarc(cx,cz+.145,.016,0,2*P,true)
   lid.holes.push(pull)
   carpetPanel(lid,null,'Sump')
  })
  continue
 }
 movable(name+'Cover',[x,.068,-.316],name==='Water'?'y':'rx',name==='Water'?.91:-1.42,()=>{
  floorRect(a+.0025,b-.0025,-.3175,.3175,name)
  rod([x,.068,.241],[x,.071,.241],.028,C)
  box(x,.071,.241,.032,.002,.009,K)
 })
}
floorRect(1.744,1.991,-1.44,1.44,'Companionway',.045)
box(1.766,.333,0,.04,.576,2.87,W)
// The open glass panel is to starboard. Use common stair edges for both returns.
const stairPort=0,stairStar=.73,stairAft=1.906
for(let i=0;i<3;i++)box(2.335-i*.221,.16+i*.092,(stairPort+stairStar)/2,.222,.184+i*.184,stairStar-stairPort,F,.012).material=carpetMat
function glazing(a,b,offset){
 return face([[.621,a],[.621,b],[1.94,b],[1.94,a]].map(([y,z])=>[doorX(y)+offset,y,z]),glass)
}
function doorBar(y,z,offset,width,rise,depth,color){
 return box(doorX(y)+offset,y,z,width,rise/Math.cos(doorRake),depth,color).rotateZ(-doorRake)
}
for(let y of [.631,1.929])box(doorX(y),y,0,.069,.046,2.84,C)
doorBar(1.262,-.072,-.016,.037,.253,.032,K)
for(let z of [-1.36,-.819,-.036,.761,1.36])doorBar(1.2805,z,0,.042,1.319,.049,C)
for(let [a,b] of [[-1.36,-.819],[-.819,-.036],[.761,1.36]])glazing(a,b,0)

for(let s of S){
// Stop the port liner inside the partition, clear of the recess backing.
const linerEnd=s<0?headWall+.05:4.97
box((1.78+linerEnd)/2,.711,s*1.454,linerEnd-1.78,1.28,.052,W,0,s<0?'PortSalonLiner':'StarboardSalonLiner')

// Aft end panels align to the furthest aft vertex of each salon light.
// Keep both runs level and end the port side at the head.
const aft=windowAft, end=s<0?headWall:berthWall
const side=s<0?'Port':'Starboard'
function lockerRun(start,finish,count,hingeY,length,back){
 // Keep the sill and lights at full length. The last door ends under
 // the curved roof, with a fixed return up to the sloping headliner.
 const upperEnd=s>0?lockerReturn:finish
 const tilt=lockerTilt,pitch=(upperEnd-start)/count
 const hingeAt=x=>lockerLip(x)-length*Math.sin(tilt)
 const sillY=hingeY-length*Math.cos(tilt)
 const center=(start+finish)/2,span=finish-start
 function shelf(y,h,front,r,name){
  const mid=front(center)
  const m=box((start+upperEnd)/2,y,s*(mid+back)/2,upperEnd-start,h,back-mid,W,r,name)
  const pos=m.geometry.attributes.position
  for(let j=0;j<pos.count;j++)if(s*pos.getZ(j)<0)
   pos.setZ(j,pos.getZ(j)+s*(front(m.position.x+pos.getX(j))-mid))
  m.geometry.computeVertexNormals()
  m.geometry.computeBoundingSphere()
 }
 shelf(hingeY+.02,.033,x=>hingeAt(x)-.014,.007,side+'LockerCrown')
 const baseShape=new T.Shape([[start,lockerLip(start)],[finish,lockerLip(finish)],[finish,back],[start,back]].map(([x,z])=>new T.Vector2(x,s*z)))
 const underside=sillY-.027
 box((start+upperEnd)/2,(hingeY+sillY)/2,(back-.007)*s,upperEnd-start,hingeY-sillY,.014,'574937')
 // Keep all three starboard fixtures under the same level sill.
 const fixtures=s>0?[1/6,.5,5/6]:[.25,.75]
 fixtures.forEach((fraction,j)=>{
  const x=start+fraction*span,z=s*(lockerLip(x)+.218)
  const id=(s<0?'Port':'Starboard')+'RGBWW'+(j+1)
  const len=Math.min(.51,span-.06)
  lampOpening(baseShape,x,z,len-.012,lampWidth-.012)
  cabinFixture(id,x,underside,z,len)
  // Low, enclosed cover over the back of the fixture inside the locker.
  const floor=underside+.026,l=len+.016,w=lampWidth+.016
  const cover=new T.Group()
  cover.name=id+'BumpOut'
  cover.position.set(x,floor,z)
  root.add(cover)
  const parent=root
  root=cover
  for(const sign of S){
   box(0,.009,sign*(w-.008)/2,l,.018,.008,W,.001)
   box(sign*(l-.008)/2,.009,0,.008,.018,w-.016,W,.001)
  }
  box(0,.022,0,l,.008,w,W,.003)
  root=parent
 })
 const baseGeo=new T.ExtrudeGeometry(baseShape,{depth:.022,bevelSegments:3,bevelSize:.002,bevelOffset:-.002,bevelThickness:.002})
 add(baseGeo,W,0,sillY-.003,0,side+'LockerBase').rotation.x=P/2
 for(let i=0;i<=count;i++){
  const edge=start+i*pitch
  const x=edge+pitch/2,hingeZ=hingeAt(edge),sillZ=lockerLip(edge)
  // One continuous space behind each bank of independently hinged doors.
  if(i===0||(i===count&&s<0)){
   const endPanel=new T.Shape([[hingeY,hingeZ+.015],[hingeY,back],[sillY,back],[sillY,sillZ+.015]].map(([y,z])=>new T.Vector2(-z*s,y)))
   add(new T.ExtrudeGeometry(endPanel,{depth:.012,bevelEnabled:false}),W,i===0?edge:edge-.012,0,0,side+'LockerEndPanel'+i).rotation.y=P/2
  }
  if(i===count)break
  rod([edge+.007,hingeY,s*hingeAt(edge+.007)],[edge+pitch-.007,hingeY,s*hingeAt(edge+pitch-.007)],.004,C)
  movable((s<0?'Port':'Starboard')+'Locker'+(i+1),[x,hingeY,s*hingeZ],'rx',s*1.88,()=>{
   const b=pitch*Math.hypot(1,lockerSlope)/2-.002,holeY=-.145
   let shape=new T.Shape()
   shape.moveTo(-b,-.004);shape.lineTo(b,-.004);shape.lineTo(b,-length+.003);shape.lineTo(-b,-length+.003);shape.closePath()
   let hole=new T.Path()
   hole.absarc(0,holeY,.016,0,2*P,false);shape.holes.push(hole)
   let panel=new T.ExtrudeGeometry(shape,{depth:.012,curveSegments:32,bevelSegments:2,bevelThickness:.0009,bevelSize:.0009})
   panel.translate(0,0,-.006)
   add(panel,W,x,hingeY,s*hingeZ,'Locker front').rotation.x=-s*tilt
   // Thin teak facing on the cabin side, pierced by the same pull.
   const band=new T.Shape()
   band.moveTo(-b,holeY-.026);band.lineTo(b,holeY-.026)
   band.lineTo(b,holeY+.026);band.lineTo(-b,holeY+.026);band.closePath()
   band.holes.push(hole)
   const strip=new T.ExtrudeGeometry(band,{depth:.002,curveSegments:32,bevelEnabled:false})
   strip.translate(0,0,-s*.0078-.001)
   add(strip,D,x,hingeY,s*hingeZ,'TeakBand').rotation.x=-s*tilt
   for(let side of [-1,1]){
    let ring=new T.TorusGeometry(.016,.0022,10,48)
    ring.translate(0,holeY,side*(side===s?.006:.0088))
    add(ring,'63351f',x,hingeY,s*hingeZ,'Finger pull').rotation.x=-s*tilt
   }
  })
  // Rotate the hinge axis with the face so the leaf stays on its pins.
  const mount=new T.Group(),leaf=openings.at(-1).g
  mount.position.set(x,0,s*hingeAt(x))
  mount.rotation.y=s*Math.atan(lockerSlope)
  root.add(mount)
  mount.add(leaf)
  leaf.position.set(0,hingeY,0)
 }
 return {underside:sillY-.027}
}
const cabinet=lockerRun(aft,end,s<0?3:4,lockerHinge,lockerHeight,1.412)
// Recessed window shelf. Clear width is measured between the lining and the inside of the lip.
const rear=1.428, lip=rear-sillDepth, start=aft, stop=s<0?4.7483:berthWall
const mid=(start+stop)/2, span=stop-start
box(mid,1.286,s*(rear+lip)/2,span,.016,rear-lip,W,.002,side+'WindowShelf')
box(mid,1.285,s*(lip-.007),span,.034,.033,A,.011,side+'SillPad')
box(mid,1.323,s*(rear+.003),span,.056,.006,'c7bba6')
box(mid,1.354,s*1.445,span,.006,.04,W)
if(s>0)box((stop+4.97)/2,1.135,1.431,stop-4.97,.432,.009,W)
// The reveal leans into the salon. Its end returns meet the cabinet corners
// while the center header leaves space for the under-cabinet light bars.
const low=1.294,high=cabinet.underside
const rakeAt=y=>mix(lip,1.261,(y-low)/(high-low))
for(const [i,x] of [start,stop-.01].entries()){
 const h=high,back=1.513-taper(x+.01)
 const profile=new T.Shape([[lip,low],[back,low],[back,h],[lockerLip(x),h],[lockerLip(x),h-.008],[rakeAt(h),h-.008]].map(([z,y])=>new T.Vector2(-s*z,y)))
 const endWall=add(new T.ExtrudeGeometry(profile,{depth:.01,bevelEnabled:false}),W,x,0,0,side+'SillEnd'+i)
 endWall.rotation.y=P/2
}
const outer=[[start+.01,low],[stop-.01,low],[stop-.01,high]]

outer.push([start+.01,high])
const surround=new T.Shape(outer.map(p=>new T.Vector2(...p)))
const cut=new T.Path()
cut.moveTo(start+.30,1.385)
cut.lineTo(stop-.087,1.385)
cut.quadraticCurveTo(stop-.038,1.385,stop-.038,1.434)
cut.lineTo(stop-.038,1.549)
cut.quadraticCurveTo(stop-.038,1.597,stop-.086,1.597)
cut.lineTo(start+.127,1.597)
cut.quadraticCurveTo(start+.035,1.597,start+.035,1.557)
cut.quadraticCurveTo(start+.035,1.539,start+.066,1.517)
cut.lineTo(start+.225,1.405)
cut.quadraticCurveTo(start+.253,1.385,start+.30,1.385)
surround.holes.push(cut)
const wallGeometry=new T.ExtrudeGeometry(surround,{depth:.01,bevelEnabled:false})
const vertices=wallGeometry.attributes.position
for(let i=0;i<vertices.count;i++)vertices.setZ(i,s*rakeAt(vertices.getY(i))-(s>0?.01:0)+vertices.getZ(i))
wallGeometry.computeVertexNormals()
add(wallGeometry,W,0,0,0,side+'SillWall')
flatTrim(cut.getPoints(12).slice(0,-1),.008,0,-.012,-.009,
 (p,d)=>[p.x,p.y,s*(rakeAt(p.y)+d)],windowSilver,side+'SillTrim')
// Suspend the slats inside the pocket, near the back lining.
const blindZ=s*(rear-.023),railY=1.65
const width=span-.042,loweredPitch=(railY-1.306-.023)/12
movable(side+'Blind',[mid,railY,blindZ],'y',0,()=>{
 for(let i=1;i<=12;i++)box(mid,railY-loweredPitch*i,blindZ,width,.0018,.025,W,0,side+'Slat'+i).rotation.x=s*.105
 box(mid,railY,blindZ,width+.012,.019,.034,C,.004,side+'Rail')
 box(mid,1.306,blindZ,width,.012,.03,H,.003,side+'Hem')
})
const blind=openings.at(-1)
blind.blind=true
blind.width=width
blind.pose=t=>{
 const pitch=mix(loweredPitch,.0048,t)
 for(let i=0;i<12;i++)blind.g.children[i].position.y=-.012-(i+1)*pitch
 blind.g.children[13].position.y=-.023-12*pitch
}
blind.pose(0)
}
// Sloped inner skin of the starboard aft pillar, from liner to headliner.
const cableCover=[[1.34,1.426],[1.39,1.416],[1.96,1.351]]
grid(cableCover.map(([y,z])=>[[1.801,y,z],[windowAft,y,z]]),W).name='StarboardCableLiner'
for(const x of [1.801,windowAft])
 grid(cableCover.map(([y,z])=>[[x,y,z],[x,y,z+.056]]),W)
group('Dinette • port')
// Sweep radiused upholstery around the plan curves. End seams follow the local normal.
// Lift-outs share one action per seat set and one per cover. Keep the
// fixed bearing ledges in place even when the entire set is removed.
function liftOut(side,name,parts,lid=false){
 const g=new T.Group()
 g.name=side+name
 root.add(g)
 g.add(...parts)
 const action={g,side,lid,axis:'y',amount:lid?.97:1.035,pose(t){
  g.position.y=t*action.amount
  // The parked set clears the low edge of the overhead lockers.
 }}
 openings.push(action)
 return action
}
function loungeStorage(paths,blue,side){
 const run=paths.flatMap((p,i)=>i?p.slice(1):p)
 const edge=d=>run.map(([x,z,n,m])=>blue?dinettePlan(x+n*d,z+m*d):new T.Vector2(x+n*d,z+m*d))
 const strip=(a,b)=>new T.Shape([...edge(a),...edge(b).reverse()])
 const panel=(name,shape,y,h,color=W)=>{
  const part=add(new T.ExtrudeGeometry(shape,{depth:h,bevelEnabled:false,curveSegments:24}),color,0,y,0,side+name)
  part.rotation.x=P/2
  return part
 }
 // Sweep both walls continuously around the returns. Only the two ends
 // receive closure panels. No crosswalls under cushion seams or deck webs.
 const inner=blue?.492:.516
 const floor=strip(0,inner)
 function flangedLid(base,key,rim,x0,x1,z0,z1,top,depth){
  // The metal section belongs to the lid. Its projecting lip bears
  // on the shallow recess in the fixed base, outside the opening.
  base.holes.push(rim(-.013))
  function band(name,outside,inside,top,h,material){
   const outline=rim(outside)
   outline.holes.push(rim(inside))
   return panel(key+name,outline,top,h,material)
  }
  const seat=band('Rebate',-.013,0,top-.0025,depth-.0025,W)
  const first=root.children.length
  band('Trim',-.012,.015,top,.0025,C)
  band('Web',.001,.003,top-.0025,.016,C)
  band('Bearing',.001,.017,top-.0185,.003,C)
  for(const u of [x0+.033,x1-.033])for(const v of [z0+.009,z1-.009]){
   rod([u,top,v],[u,top+.0003,v],.004,'74818b')
   rod([u,top+.0003,v],[u,top+.0005,v],.0033,C)
   box(u,top+.0006,v,.004,.0002,.0007,K)
  }
  const frame=new T.Group()
  frame.name=side+key+'Flange'
  frame.add(...root.children.slice(first))
  root.add(frame)
  const cover=rim(.003)
  const x=(x0+x1)/2,z=(z0+z1)/2
  fingerHole(cover,x,z)
  const lid=panel(key+'Panel',cover,top-.0025,.016)
  const a=liftOut(side,key,[lid,frame],true)
  a.rebate=seat
  a.flange=frame
  a.g.userData.fingerHole=[x,top-.0025,z]
  return a
 }
 if(blue){
  const access=flangedLid(floor,'BilgeLid',dinetteCut,2.11,2.344,bilgePort,bilgeInboard,.098,.026)
  access.inner=true
  access.amount=1.19
 }
 panel('LockerFloor',floor,.098,.026,'ab9679')
 panel('LockerOuter',strip(0,.016),.408,.31,'ded3bb')
 panel('LockerFront',strip(inner-.017,inner),.408,.31)
 for(const i of [0,run.length-1]){
  const a=edge(0)[i],b=edge(inner)[i],offset=edge(0)[i?i-1:1].clone().sub(a).setLength(.015)
  panel(i?'ForwardEnd':'AftEnd',new T.Shape([a,b,b.clone().add(offset),a.clone().add(offset)]),.408,.31)
 }
 if(!blue){
  panel('RaisedFloor',strip(.016,.282),.226,.019,'d2bd9f')
  panel('StepRiser',strip(.265,.282),.207,.109,'99815e')
 }
 const deck=strip(0,.541)
 // x and z bounds of the lids, above the same continuous void.
 const apertures=blue?[
  ['AftLid',2.078,2.376,-.613+aftHatchShift,-.289+aftHatchShift],
  ['MiddleLid',2.536,3.397,-1.175,-.922],
  ['ForwardLid',3.628,3.878,-.872,-.548]
 ]:[['MiddleLid',2.646,4.007,.965,1.229]]
 for(const [key,x0,x1,z0,z1] of apertures){
  function rim(d){
   const a=x0+d,b=x1-d,c=z0+d,e=z1-d,r=.013
   const q=new T.Shape()
   q.moveTo(a+r,c);q.lineTo(b-r,c);q.quadraticCurveTo(b,c,b,c+r)
   q.lineTo(b,e-r);q.quadraticCurveTo(b,e,b-r,e)
   q.lineTo(a+r,e);q.quadraticCurveTo(a,e,a,e-r)
   q.lineTo(a,c+r);q.quadraticCurveTo(a,c,a+r,c)
   return q
  }
  flangedLid(deck,key,rim,x0,x1,z0,z1,.4475,.0395)
 }
 panel('SeatDeck',deck,.4475,.0395)
}
function arcRun(cx,cz,r,start,end){
 return seq(24,t=>{let a=mix(start,end,t);return [cx+r*Math.cos(a),cz+r*Math.sin(a),-Math.cos(a),-Math.sin(a)]})
}
// Roll the ends of each pad separately. Measure the setback on each
// depth contour so the inside of a tight corner retains its fan shape.
function salonPad(line,y,h,depth,color,name,back,blue,flush){
 const radius=blue?(back?.019:.022):back?.034:.027
 const stations=seq(32,i=>{
  const a=2*P*i,f=v=>Math.sign(v)*Math.abs(v)**(back?.48:.37)
  const u=f(Math.cos(a)),v=f(Math.sin(a))
  const d=depth*(1+u)/2
  const path=line.map(([x,z,n,m])=>[x+n*d,z+m*d])
  let length=0
  const distances=path.map(([x,z],j)=>{
   if(j)length+=Math.hypot(x-path[j-1][0],z-path[j-1][1])
   return length
  })
  return {u,v,distances,length}
 })
 const rows=[]
 function ring(t,angle,side){
  rows.push(stations.map(({u,v,distances,length})=>{
   // Short inner seams expand in the final plan. Ease their roll-off
   // in proportion to arc length so the fitted corners stay full.
   const tight=blue&&!back&&line.length===25
   const r=Math.min(radius,length*(tight?.06:.33))
   const gap=tight?.0008:.002,start=flush?0:gap,end=gap
   const shift=side?r*Math.sin(angle):0
   const s=mix(start+r,length-end-r,t)+side*shift
   let i=1
   while(i<line.length-1 && distances[i]<s)i++
   const f=(s-distances[i-1])/(distances[i]-distances[i-1])
   const [x,z,n,m]=line[i-1].map((q,j)=>mix(q,line[i][j],f))
   const roll=side?r*(1-Math.cos(angle)):0
   const loft=Math.sin(P*s/length)
   // Narrow folds gather toward the stitched edges of each vinyl bolster.
   const phase=(s+line[0][0])*121+v*1.2+1.9*Math.sin(33*s+v)
   const fold=Math.pow(Math.max(0,Math.cos(phase)),4)
   const gather=blue&&back?(.002-.009*fold)*v*v*loft:0
   const d=depth/2+u*(depth/2-roll)+(back?loft*(.008+gather)*(1+u)/2:0)
   return [x+n*d,y+v*(h/2-roll+(back?0:.009*loft)),z+m*d]
  }))
 }
 for(let j=5;j>0;j--)ring(0,j*P/10,-1)
 const count=Math.max(line.length-1,blue&&back?Math.ceil(stations[0].length*120):18)
 for(let j=0;j<=count;j++)ring(j/count,0,0)
 for(let j=1;j<=5;j++)ring(1,j*P/10,1)
 const mesh=grid(rows,color)
 mesh.name=name
 for(const row of [rows[0],rows.at(-1)])face(row.slice(0,-1),color)
 if(!back)pipe(rows.map(row=>row[0]),.0028,blue?'6284a2':'e3ded4')
}
// One inner contour for the dinette, the ledge and the tabletop.
// A normal offset keeps the reveal even through both tangent arcs.
const frontSlope=.30,frontAngle=Math.atan(frontSlope),frontScale=Math.hypot(1,frontSlope)
const aftCentre=2.551,turnZ=-.738,turnR=.104
const frontCentre=3.632+frontSlope*turnZ-turnR*frontScale
function dinettePlan(x,z){
 const dx=x-T.MathUtils.clamp(x,2.486,3.482),dz=Math.min(0,z+.839)
 const radial=Math.hypot(dx,dz),depth=.58-radial
 // Keep the back of the upholstered run aligned with the hull liner.
 const weight=T.MathUtils.smoothstep(depth,.09,.47)
 if(!weight)return new T.Vector2(x,z)
 const r=turnR+.541-depth
 const at=(a,b)=>new T.Vector2(mix(x,a,weight),mix(z,b,weight))
 if(x<=2.486){
  if(z>=-.839)return at(aftCentre-r,-turnZ*z/.839)
  return at(aftCentre+r*dx/radial,turnZ+r*dz/radial)
 }
 if(x<=3.482)return at(mix(aftCentre,frontCentre,(x-2.486)/.996),turnZ-r)
 const last=-frontAngle
 if(z<-.839){
  const t=1+Math.atan2(dz,dx)*2/P,a=mix(-P/2,last,t)
  return at(frontCentre+r*Math.cos(a),turnZ+r*Math.sin(a))
 }
 const v=mix(turnZ-r*Math.sin(frontAngle),portEdge,(z+.839)/(portEdge+.839))
 return at(frontCentre+frontSlope*(v-turnZ)+r*frontScale,v)
}
function lounge(paths,blue){
 const side=blue?'Port':'Starboard',color=blue?A:W,pads=[]
 loungeStorage(paths,blue,side)
 for(const [index,line] of paths.entries()){
  const seatStart=root.children.length
  salonPad(line,.5125,.112,.535,color,side+'Seat'+index,false,blue,index===0)
  pads.push(...root.children.slice(seatStart))
  // Taper the forward seat and supporting plinth together. Feather the
  // change into the long port run and preserve the backrest and cabinet.
  if(blue)for(const part of root.children.slice(seatStart)){
   const pos=part.geometry.attributes.position
   for(let i=0;i<pos.count;i++){
    const x=pos.getX(i),z=pos.getZ(i)
    const q=dinettePlan(x,z)
    pos.setXYZ(i,q.x,pos.getY(i),q.y)
   }
   part.geometry.computeVertexNormals()
   part.geometry.computeBoundingSphere()
  }
  // Leave room for the ledge along the port side and around its corners.
  const back=line.map(([x,z,n,m])=>{
   const offset=blue?.089*Math.max(0,m):0
   return [x+n*offset,z+m*offset,n,m]
  })
  const pieces=blue?1:line.length===25?3:line.length===2&&Math.abs(line[0][1]-line[1][1])>.8?2:1
  for(let j=0;j<pieces;j++){
   const segment=pieces===1?back:line.length===25?back.slice(j*8,j*8+9):
    [j/2,(j+1)/2].map(t=>back[0].map((v,k)=>mix(v,back[1][k],t)))
   for(const y of blue?[.654,.848]:[.751]){
    salonPad(segment,y,blue?.192:.39,blue?.141:.158,color,side+'Back'+index+'_'+j+'_'+Math.round(y*1000),true,blue,index===0&&j===0)
   }
  }
 }
 liftOut(side,'Cushions',pads)
 // Fill the aft corner between the sloping door, hull liner and curved back.
 const sign=blue?-1:1,arc=paths[blue?1:0]
 const edge=arc.map(([x,z,n,m])=>{
  const d=blue?.088*m-.003:-.003
  return [x+n*d,z+m*d]
 })
 // Return the ledge across the straight aft dinette back as well.
 const jamb=blue?stairPort:stairStar
 if(blue)edge.unshift([stairAft-.003,jamb])
 // A stepped lining behind the cushions closes the gap to the door
 // track. The end cheek finishes flush with the stair edge.
 const limits=[jamb,sign*1.425].sort((a,b)=>a-b)
 mould([[1.854,.893],[1.899,.893],[1.899,.071],[1.88,.071],
        [1.88,.58],[1.798,.58],[1.798,.61],[1.854,.61]],...limits).name=side+'ShelfWall'
 const ends=[jamb,jamb+sign*.018].sort((a,b)=>a-b)
 mould([[1.855,.892],[1.881,.892],[1.881,.071],[1.786,.071],
        [1.786,.58],[1.855,.58]],...ends).name=side+'StairCheek'
 if(blue)edge.push([3.569,-1.334],[3.569,-1.425])
 const outline=new T.Shape([...edge,[1.854,sign*1.425],[1.854,edge[0][1]]].map(p=>new T.Vector2(...p)))
 slab(outline,.925,.033,W,.002)
 root.children.at(-1).name=side+'CornerShelf'
 pipe(edge.map(([x,z])=>[x,.914,z]),.009,'cfc6b5')
 const limit=blue?3.569:2.31
 box((1.858+limit)/2,.939,1.413*sign,limit-1.858,.029,.023,W,.006)
}
// Shared aisle edge measured outboard from the finished head partition.
const portEdge=headFace-4*.0254
const dinette=[
 [[stairAft,stairPort,1,0],[stairAft,-.839,1,0]],
 arcRun(stairAft+.58,-.839,.58,P,1.5*P),
 [[2.486,-1.419,0,1],[2.984,-1.419,0,1]],
 [[2.984,-1.419,0,1],[3.482,-1.419,0,1]],
 arcRun(3.482,-.839,.58,1.5*P,2*P),
 [[4.062,-.839,-1,0],[4.062,-.645,-1,0],[4.062,portEdge,-1,0]]
]
lounge(dinette,true)
function slab(sh,y,h,c,r=.004){
 let m=add(new T.ExtrudeGeometry(sh,{depth:h,curveSegments:24,bevelSize:r,bevelThickness:r,bevelSegments:3}),c,0,y,0)
 m.rotation.x=P/2
}
function counterTop(sh,y){slab(sh,y-.009,.029,D);slab(sh,y,.007,W,.003)}
// The pedestal feet stay on the hatch. Each intermediate tube travels
// half as far as the top, keeping all three sections engaged at both stops.
const tableAxis=-.24,tableStart=root.children.length
const tableHatch=boat.getObjectByName('WaterCover')
const tableTop=new T.Group(),middlePosts=new T.Group()
tableTop.name='DinetteTable'
middlePosts.name='TableSleeves'
const seatBaseY=.4475,drop=.815-seatBaseY
for(const x of [2.697,3.283]){
 rod([x,.068,tableAxis],[x,.078,tableAxis],.073,C).name=x<3?'TableFootAft':'TableFootForward'
 rod([x,.078,tableAxis],[x,.096,tableAxis],.047,C,.037)
 rod([x,.096,tableAxis],[x,.362,tableAxis],.034,C)
 rod([x,.35,tableAxis],[x,.362,tableAxis],.036,K)
 middlePosts.add(rod([x,.302,tableAxis],[x,.56,tableAxis],.03,C))
 middlePosts.add(rod([x,.55,tableAxis],[x,.56,tableAxis],.032,K))
 tableTop.add(rod([x,.49,tableAxis],[x,.75,tableAxis],.026,C))
 tableTop.add(rod([x,.741,tableAxis],[x,.771,tableAxis],.033,C,.071))
 for(let i=0;i<6;i++){
  const a=x+.059*Math.cos(i*P/3),b=tableAxis+.059*Math.sin(i*P/3)
  rod([a,.078,b],[a,.08,b],.003,K)
 }
}
// Photo estimate looking forward from the stairs. Keep the exposed
// aisle edge bowed, with a tighter radius at the forward tip.
const dining=new T.Shape()
const edgeR=turnR-.012, aftXTable=aftCentre-edgeR
dining.moveTo(aftXTable,turnZ)
dining.absarc(aftCentre,turnZ,edgeR,P,1.5*P,false)
dining.lineTo(frontCentre,turnZ-edgeR)
dining.absarc(frontCentre,turnZ,edgeR,-P/2,-frontAngle,false)
// Owner trace in plan. Start the sweep well inboard and flatten it aft.
const dineZ=-.343,dineX=frontCentre+frontSlope*(dineZ-turnZ)+edgeR*frontScale
dining.lineTo(dineX,dineZ)
// Both aisle rounds meet the bowed edge on its tangent. The aft corner
// is broader than the forward one in the view from the companionway.
const aftRound=.123,foreRound=.065,aftZ=-.163
const a0=P/2-.74,a1=P/2+.068
const fx=dineX-foreRound*Math.cos(frontAngle),fz=dineZ+foreRound*Math.sin(frontAngle)
dining.absarc(fx,fz,foreRound,-frontAngle,a0,false)
const p0=dining.currentPoint.clone(),p1=new T.Vector2(aftXTable+aftRound+aftRound*Math.cos(a1),aftZ+aftRound*Math.sin(a1))
dining.bezierCurveTo(p0.x-.29,p0.y+.29/Math.tan(a0),p1.x+.39,p1.y-.39/Math.tan(a1),p1.x,p1.y)
dining.absarc(aftXTable+aftRound,aftZ,aftRound,a1,P,false)
dining.closePath()
counterTop(dining,.812)
const [trim,laminate]=root.children.slice(-2)
trim.name='DinetteTeakEdge'
laminate.name='DinetteLaminate'
tableTop.add(trim,laminate)
root.add(tableTop,middlePosts)
for(const mesh of root.children.slice(tableStart)){
 mesh.position.sub(tableHatch.position)
 tableHatch.add(mesh)
}
const tableAction={g:tableTop,axis:'y',amount:-drop,table:true,pose(t){
 tableTop.position.y=-.068-drop*t
 middlePosts.position.y=-.068-drop*t/2
}}
openings.push(tableAction)
// The fixed wooden ledge carries the lowered tabletop on three sides.
{
 const line=dinette.flatMap((run,i)=>i?run.slice(1):run)
 const offset=d=>line.map(([x,z,n,m],i)=>{
  const v=i===0?-.105:i===line.length-1?portEdge-.014:z+m*d
  return dinettePlan(x+n*d,v)
 })
 const lip=new T.Shape([...offset(.469),...offset(.569).reverse()])
 const bearingY=seatBaseY-.045
 slab(lip,bearingY-.002,.032,D,.002)
 root.children.at(-1).name='DinetteSupportLip'
}
// Port cabinet fills the wedge behind the dinette. The aft edge
// tracks the backrest, then turns into the aisle-facing appliance panel.
// Clear width between finished jambs. The overlay stays aisle-side of both jambs.
const pantryX=4.4275,openingWidth=.39,overlay=.015,slideWidth=openingWidth-.02
const jamb=openingWidth/2+.0015
function portCabinet(e,recess=false){
 const sh=new T.Shape()
 sh.moveTo(3.573-e,-1.414)
 const edge=portEdge-.029+e
 sh.lineTo(4.747,-1.414);sh.lineTo(4.747,edge-.043)
 sh.quadraticCurveTo(4.747,edge,4.704,edge)
 if(recess){
  sh.lineTo(pantryX+jamb,edge);sh.lineTo(pantryX+jamb,-1.236)
  sh.lineTo(pantryX-jamb,-1.236);sh.lineTo(pantryX-jamb,edge)
 }
 sh.lineTo(4.145-e,edge)
 sh.quadraticCurveTo(4.104-e,edge,4.097-e,edge-.042)
 sh.lineTo(4.075-e,-.661)
 sh.lineTo(4.075-e,-.839)
 sh.bezierCurveTo(4.075-e,-1.106,3.876-e,-1.381,3.573-e,-1.414)
 return sh
}
// Carcass and fixed header surround a clear bay for the sliding pantry.
slab(portCabinet(0,true),.954,.879,W,.0015)
box(pantryX,.893,-.884,2*jamb,.124,.707,W,.002)
box(pantryX,.095,-.884,2*jamb,.04,.707,W,.002)
slab(portCabinet(.025),.993,.032,'b77542',.004)
const worktop=root.children.at(-1)
worktop.name='PortShelfTop'
worktop.material=worktop.material.clone()
worktop.material.roughness=.32
// Grain follows the boat length. Project the edge grain down the fascia.
function printShelf(canvas){
 canvas.width=1024;canvas.height=768
 const ctx=canvas.getContext('2d')
 let seed=213,rand=()=>((seed=seed*16807%2147483647)/2147483647)
 for(let y=0;y<768;y+=48){
  ctx.fillStyle=['#c5834d','#c98951','#b87642','#d4945c','#c3824b'][Math.floor(rand()*5)]
  ctx.fillRect(0,y,1024,48)
  for(let i=0;i<155;i++){
   const x=rand()*1124-100,v=y+rand()*48
   ctx.strokeStyle=rand()<.5?'rgba(86,38,10,.14)':'rgba(255,220,162,.18)'
   ctx.lineWidth=.3+rand()
   ctx.beginPath();ctx.moveTo(x,v);ctx.quadraticCurveTo(x+90,v+rand()*5-2.5,x+220,v+rand()*2-1);ctx.stroke()
  }
 }
 const {position,uv}=worktop.geometry.attributes
 for(let i=0;i<uv.count;i++)uv.setXY(i,(position.getX(i)-3.52)/1.25,(position.getY(i)+1.43-position.getZ(i))/.96)
 const map=new T.CanvasTexture(canvas)
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 worktop.material.map=map;worktop.material.color.setHex(0xffffff)
}
panelPrinters.push(printShelf)
if(typeof document!=='undefined')printShelf(document.createElement('canvas'))
box(4.236,1.022,-1.396,1.014,.05,.019,D,.004)
{
 const x=pantryX,name='PortPullout'
 const front=portEdge-.009
 movable(name,[x,.47,front],'z',.465,()=>{
  const panel=new T.Shape()
  const half=openingWidth/2+overlay-.001,low=.115-overlay+.001,high=.831+overlay-.001
  panel.moveTo(-half,low);panel.lineTo(half,low);panel.lineTo(half,high);panel.lineTo(-half,high);panel.closePath()
  const pull=new T.Path()
  pull.absarc(0,.767,.016,0,2*P,true);panel.holes.push(pull)
  add(new T.ExtrudeGeometry(panel,{depth:.015,bevelSize:.001,bevelThickness:.001,bevelSegments:2}),W,x,0,front-.015,name+'Face')
  add(new T.TorusGeometry(.018,.003,10,28),D,x,.767,front+.001)
  rod([x,.767,front-.022],[x,.767,front-.017],.021,'37241a')
  const z=front-.323
  box(x,.467,z,.013,.667,.616,W,.002)
  box(x,.804,z,.016,.012,.616,D,.002)
  box(x,.465,z-.314,slideWidth,.666,.012,W)
  for(const y of [.146,.368,.59]){
   box(x,y,z,slideWidth,.014,.616,W,.002)
   for(const sign of S)box(x+sign*(slideWidth/2-.005),y+.028,z,.01,.057,.616,'ac6e43',.003)
  }
  for(const sign of S)box(x+sign*(slideWidth/2-.045),.127,z,.027,.022,.612,C,.002)
 })
}
// Countertop microwave. The aisle faces +Z, so the keypad is toward the bow.
{
 const microwaveStart=root.children.length
 const shell='1c2026',rim='101318',panel='24292e'
 // Hollow enamel cavity and turntable. The controls stay on the case.
 const enamel='d6dbd8'
 box(4.428,1.254,-1.189,.402,.016,.269,shell,.003,'Microwave')
 box(4.428,1.008,-1.189,.402,.020,.269,shell,.003)
 box(4.235,1.132,-1.189,.016,.228,.269,shell,.002)
 box(4.583,1.132,-1.189,.092,.228,.269,shell,.002)
 box(4.39,1.132,-1.314,.294,.228,.019,enamel)
 for(const x of [4.245,4.535])box(x,1.132,-1.183,.004,.228,.244,enamel)
 for(const y of [1.02,1.244])box(4.39,y,-1.183,.286,.004,.244,enamel)
 for(let j=0;j<7;j++)box(4.39,1.154+j*.008,-1.304,.098,.003,.002,'646b70')
 rod([4.39,1.022,-1.181],[4.39,1.03,-1.181],.029,K)
 rod([4.39,1.03,-1.181],[4.39,1.036,-1.181],.109,'a3b6bb').name='MicrowaveTray'
 movable('MicrowaveDoor',[4.232,1.13,-1.046],'ry',-1.72,()=>{
  box(4.387,1.13,-1.048,.311,.25,.017,rim,.007,'MicrowaveFrame')
  const glassDoor=box(4.387,1.139,-1.039,.279,.185,.007,'202d39',.003,'MicrowaveGlass')
  glassDoor.material=glassDoor.material.clone()
  glassDoor.material.roughness=.14
  glassDoor.material.metalness=.36
  box(4.387,1.025,-1.039,.272,.01,.006,'343a42',.003)
  box(4.387,1.135,-1.058,.273,.184,.004,'2e3338',.001)
 })
 for(let i=0;i<6;i++)box(4.2266,1.064+i*.009,-1.209,.002,.004,.119,rim,.0008)
 const x=4.585
 box(x,1.13,-1.048,.075,.248,.015,panel,.004,'MicrowaveKeypad')
 box(x,1.227,-1.04,.067,.038,.004,'06130e',.002,'MicrowaveDisplay')
 // Seven-segment clock, illustrated reading.
 const led='32ff64'
 const segments=[[0,1,0],[1,.5,1],[1,-.5,1],[0,-1,0],[-1,-.5,1],[-1,.5,1],[0,0,0]]
 for(const [dx,lit] of [[-.020,'012356'],[-.002,'12'],[.014,'012356']]){
  for(const n of lit){
   const [u,v,vertical]=segments[n]
   const bar=box(x+dx+u*.0053,1.227+v*.0105,-1.0375,vertical?.0017:.0097,vertical?.0096:.0017,.001,led)
   bar.material.emissive.setHex(0x0cdf3c)
  }
 }
 for(const dy of [-.004,.004])box(x-.009,1.227+dy,-1.0375,.002,.002,.001,led)
 // Printed numeric pad, function keys and door release.
 for(let i=0;i<12;i++){
  const cx=x+(i%3-1)*.022,cy=1.165-Math.floor(i/3)*.029
  const digit='123456789 0 '[i]
  box(cx,cy,-1.04,.020,.026,.003,'3c4249',.0015,'MicrowaveKey'+i)
  if(digit===' '){
   box(cx,cy,-1.038,.012,.002,.001,i===9?'e07159':'90c89a')
   continue
  }
  for(const stroke of glyph[digit].split(' ')){
   let prev
   for(const ch of stroke){
    const n=parseInt(ch,16),pt=[cx+(n%3-1)*.0032,cy+(2-Math.floor(n/3))*.0027,-1.038]
    if(prev)rod(prev,pt,.00065,'ebece6')
    prev=pt
   }
  }
 }
 for(const col of [-1,0,1]){
  box(x+col*.022,1.192,-1.04,.02,.017,.003,'51565b',.001)
  box(x+col*.022,1.192,-1.038,.011,.001,.001,H)
 }
 box(x,1.035,-1.039,.064,.037,.009,'34393e',.004,'MicrowaveRelease')
 // Seat the right cheek against the live mirror plane.
 for(const mesh of root.children.slice(microwaveStart))mesh.position.x+=.1193
}
group('Settee • starboard distribution panel')
// The last cushion meets the angled peninsula along a common perpendicular.
const rake=.39, sn=Math.sin(rake),cs=Math.cos(rake)
const jointX=4.918,jointZ=1.089
const counterX=z=>jointX+(z-jointZ)*sn/cs
const bendX=jointX-(1.423-jointZ)*cs/sn
let aftX=stairAft+1.423-stairStar
const joint=[jointX-.006,jointZ,-sn,-cs]
const bend=[bendX,1.423,-Math.tan(rake/2),-1]
const middle=[mix(bendX,joint[0],.43),mix(1.423,jointZ,.43),-sn,-cs]
lounge([arcRun(aftX,stairStar,1.423-stairStar,P,.5*P),
 [[aftX,1.423,0,-1],[3.31,1.423,0,-1]],
 [[3.31,1.423,0,-1],bend],
 [bend,middle],[middle,joint]],false)
// The speakers share the centerline of the AC and DC faceplates.
const panelAft=2.29,panelY=1.095, panelZ=1.415, panelX=(3.34+2.921)/2
{
 const surround=new T.Shape([[panelAft,.945],[3.971,.945],[3.971,1.278],[panelAft,1.278]].map(p=>new T.Vector2(...p)))
 const aperture=slot(panelX,panelY,1.604,.236)
 surround.holes.push(new T.Path(aperture.map(p=>new T.Vector2(...p))))
 add(new T.ExtrudeGeometry(surround,{depth:.065,bevelSize:.002,bevelThickness:.002,bevelSegments:3}),W,0,0,1.35,'PanelSurround')
 mould(aperture,1.417,1.427,'151619').name='PanelRecess'
 const edge=new T.CatmullRomCurve3(aperture.map(([x,y])=>V(x,y,1.349)),true,'catmullrom',.04)
 add(new T.TubeGeometry(edge,360,.002,8,true),H,0,0,0,'PanelWelting')
 for(const s of S){
  const x=panelX+s*.684
  const disc=(z,r,h,c)=>rod([x,panelY,z],[x,panelY,z-h],r,c)
  disc(1.417,.088,.014,'080a0d').name=s>0?'ForwardSpeaker':'AftSpeaker'
  disc(1.403,.073,.003,'22242a')
  for(const [r,t,z,c] of [[.079,.004,1.396,C],[.061,.004,1.399,B],[.023,.003,1.391,C]]){
   add(new T.TorusGeometry(r,t,8,56),c,x,panelY,z)
  }
  disc(1.4,.021,.011,K);disc(1.389,.016,.003,B)
  for(let i=0;i<8;i++)for(const k of S){
   const point=(r,a,z)=>[x+r*Math.cos(a),panelY+r*Math.sin(a),z]
   rod(point(.023,i*P/4+k*.134,1.391),point(.079,i*P/4+k*.052,1.396),.00185,C)
  }
 }
}
// Looking outboard at starboard, left is forward. Panel coordinates are
// in thousandths of the face width, measured down from the top left.
// The exposed side of a household toggle carries its state. Both faces
// travel with the lever, so the same artwork also works in the GLB.
const togglePrints=new Map()
function printToggle(canvas){
 canvas.width=256;canvas.height=512
 const ctx=canvas.getContext('2d')
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold 94px Arial, sans-serif'
 const map=new T.CanvasTexture(canvas)
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
 const material=new T.MeshStandardMaterial({map,transparent:true,depthWrite:false})
 for(const [dark,levers] of togglePrints){
  const g=new T.BufferGeometry(),points=[],uv=[]
  for(const side of S){
   const row=(dark?2:0)+(side>0?0:1)
   ctx.fillStyle=dark?'#fffbe7':'#161619'
   ctx.fillText(side>0?'ON':'OFF',128,128*row+64)
   // Horizontal text axis points up the panel, vertical axis along the arm.
   for(const [u,v] of [[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){
    points.push(side*.00403,(u-.5)*.0065,side*(v-.5)*.00325)
    uv.push(u,1-(row+1-v)/4)
   }
  }
  g.setAttribute('position',new T.Float32BufferAttribute(points,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.computeVertexNormals()
  for(const arm of levers){
   const ink=new T.Mesh(g,material)
   ink.name=arm.userData.breaker+'Print'
   ink.userData.breaker=arm.userData.breaker
   arm.add(ink)
  }
 }
}
// Photograph-based margins in the 621 x 204 mm lower locker opening.
const selector={x:.799,y:.849,unit:.000284}
function distribution(dc){
 const battery=dc==="battery"
 const left=battery?selector.x+500*selector.unit:dc?panelX+.494:panelX-.002, unit=battery?selector.unit:.000492, top=battery?selector.y+190*unit:panelY+232*unit
 const X=u=>left-u*unit,Y=v=>top-v*unit,Z=d=>(battery?1.458:panelZ)-d*unit
 const black='111317',charcoal='26272b',ivory='fffbe7',silver='c2c3bb'
 const plate=(u,v,w,h,d,t,c,r=0)=>box(X(u),Y(v),Z(d+t/2),w*unit,h*unit,t*unit,c,r*unit)
 function disc(u,v,r,d,t,c){
  const m=add(new T.CylinderGeometry(r*unit,r*unit,t*unit,battery&&r>100?64:16),c,X(u),Y(v),Z(d+t/2))
  m.rotation.x=-P/2
  return m
 }
 // Batch the printed lettering, meter scales and line diagrams in two meshes.
 const inks=[[],[]]
 function line(x,y,a,b,d=7,w=1.3,dark=false){
  const k=w/(2*Math.hypot(a-x,b-y)),dx=(b-y)*k,dy=(x-a)*k
  const p=[[x+dx,y+dy],[a+dx,b+dy],[a-dx,b-dy],[x-dx,y-dy]]
  for(const i of [0,1,2,0,2,3])inks[+dark].push(X(p[i][0]),Y(p[i][1]),Z(d))
 }

 // Pack the legends into a single transparent atlas per board. Each label
 // samples its own rectangle at the depth of its dial, plate or selector.
 const legends=[]
 function label(x,y,str,h=6,d=7,dark=false,center=false){
  legends.push({x,y,str,h,d,dark,center})
 }
 function printPanel(canvas){
  canvas.width=2048
  canvas.height=1024
  const ctx=canvas.getContext('2d'),vertices=[],uv=[],indices=[]
  let u=0,v=0,row=0
  ctx.textBaseline='middle'
  for(const {x,y,str,h,d,dark,center} of legends){
   const scale=5,pad=4
   ctx.font=(str==='CARVER'?'900 ':'600 ')+Math.round(h*scale*1.28)+'px Arial, sans-serif'
   const width=Math.ceil(ctx.measureText(str).width)+2*pad,height=Math.ceil(h*scale*1.65)+2*pad
   if(u+width>canvas.width){u=0;v+=row;row=0}
   if(v+height>canvas.height)throw Error('Panel texture overflow')
   ctx.fillStyle=dark?'#141419':'#fffdeb'
   ctx.fillText(str,u+pad,v+height/2)
   const base=vertices.length/3
   for(const [a,b] of [[0,0],[1,0],[1,1],[0,1]]){
    vertices.push(X(x+(a*width-(center?width/2:pad))/scale),Y(y+(b-.5)*height/scale),Z(d))
    uv.push((u+a*width)/canvas.width,1-(v+b*height)/canvas.height)
   }
   indices.push(base,base+1,base+2,base,base+2,base+3)
   u+=width;row=Math.max(row,height)
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(indices);g.computeVertexNormals()
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  const m=new T.Mesh(g,new T.MeshStandardMaterial({map,transparent:true,depthWrite:false,side:T.DoubleSide}))
  m.name=battery?'BatterySelectorPrint':dc?'DCPrint':'ACPrint'
  board.add(m)
 }
 const board=root
 if(battery){
  plate(500,190,1000,380,-11,14,black,6)
  plate(500,190,992,372,3,4,'ccc9c0',2).name='BatterySelectorPlate'
  function screw(x,y){
   disc(x,y,13,7,3,'847f76')
   line(x-7,y,x+7,y,11,3,true);line(x,y-7,x,y+7,11,3,true)
  }
  for(const s of S)for(const t of S){
   screw(500+s*476,190+t*167);screw(475+s*110,190+t*110)
  }
  for(const [x,title,sub,rating] of [[230,'VOLT METER','ONE-BATTERY-TWO','3'],[738,'AUTO BILGE PUMP','FWD       AFT','7.5']]){
   label(x,34,title,10,9,true,true);label(x,52,sub,8,9,true,true)
   for(const s of S){
    line(x+s*76,34,x+s*76,139,9,1.5,true)
    const u=x+s*39
    disc(u,92,23,7,10,black);disc(u,92,18,17,16,K)
    label(u,92,rating,10,34,false,true)
   }
   line(x-76,139,x+76,139,9,1.5,true)
  }
  disc(760,205,21,7,16,C);disc(760,205,16,23,4,F)
  label(760,205,'60',10,28,false,true)
  disc(475,190,134,7,7,'ba1422');disc(475,190,125,14,2,'d5d2ca')
  const radial=(a,r)=>[475+r*Math.sin(a),190-r*Math.cos(a)]
  for(const a of [-1.23,-.61,-.1,.34,1.03])line(...radial(a,86),...radial(a,125),18,2,true)
  for(const [a,key] of [[-.92,'2'],[-.36,'ALL'],[.12,'1'],[.68,'OFF']])label(...radial(a,106),key,15,18,true,true)
  const grip=new T.Shape([[0,-85],[69,-19],[74,8],[48,53],[26,66],[-26,66],[-48,53],[-74,8],[-69,-19]].map(([u,v])=>new T.Vector2(-u*unit,-v*unit)))
  add(new T.ExtrudeGeometry(grip,{depth:47*unit,bevelThickness:7*unit,bevelSize:5*unit,bevelSegments:4}),black,X(475),Y(190),Z(64),'PerkoKnob')
  disc(475,148,19,71,3,B)
  label(475,197,'PERKO',16,75,false,true)
  label(475,286,'FIG 8501',8,18,true,true)
 }else{
 plate(500,232,998,460,-4,10,charcoal,3).name=dc?'DC panel':'AC panel'
 for(let x of [20,500,980])disc(x,19,5,6,2,K)
 for(let i=0;i<49;i++)plate(20+i*20,459,19,7,6,6,'48494a',2)
 function meter(x,max,scale){
  plate(x,122,148,126,6,21,black,4)
  plate(x,95,146,71,27,4,silver,2)
  plate(x,95,137,63,31,2,ivory)
  disc(x,162,4,27,2,'070708')
  const point=(i,r)=>[x+r*Math.sin((i/25-.5)*1.49),151-r*Math.cos((i/25-.5)*1.49)]
  for(let i=0;i<=25;i++){
   line(...point(i,68),...point(i,i%5?71:74),34,.8,true)
   if(i%5===0)label(...point(i,79),String(i*max/25),5,34,true,true)
  }
  label(x,120,scale,5,34,true,true)
  line(x-17,126,...point(!dc&&x===208?6:0,71),35,1.25,true)
 }
 function breaker(x,y,title,on,style='green'){
  const blank=style==='blank'
  const id=(dc?'DC':'AC')+'Breaker'+x+'_'+y
  // Standard US toggle opening turned sideways, in panel coordinates.
  const width=.94*.0254/unit,height=.41*.0254/unit
  const rectangular=['D.C. MAIN','WINDLASS','CROWN/HEAD','A.C. MAIN/LINE 1'].includes(title)
  const seat=rectangular?plate(x,y,width+10,height+8,6,5,black,2):disc(x,y,14,6,5,black)
  seat.name=title.replace('/',' ')
  if(!blank){
   const slot=rectangular?plate(x,y,width,height,11,1,'060708',1):disc(x,y,11,11,1,'060708')
   const pivot=new T.Group()
   pivot.name=id
   pivot.position.set(X(x),Y(y),Z(12))
   // Looking at the board, -X is right and -Z points into the salon.
   pivot.rotation.y=on ? .59 : -.59
   root.add(pivot)
   const color=style==='black'?'535961':ivory
   const hub=rod([0,-.0046,0],[0,.0046,0],.0048,color)
   const lever=box(0,0,-.009,.008,.0088,.018,color,.0011)
   pivot.add(hub,lever)
   for(const part of [seat,slot,hub,lever])part.userData.breaker=id
   const dark=style==='black'
   if(!togglePrints.has(dark))togglePrints.set(dark,[])
   togglePrints.get(dark).push(lever)
  }
  if(style==='green')disc(x+58,y,9,6,3,silver)
  const lamp=disc(x+58,y,7,9,3,style==='green'?(on?'209978':'154539'):K)
  if(style==='green')lamp.name=id+'Lamp'
  const rows=title.split('/')
  rows.forEach((t,i)=>label(x+74,y+(i-(rows.length-1)/2)*8,t,6.8))
 }
 function selector(x,y,a,b){
  disc(x,y,14,6,4,black);disc(x,y,10,10,5,K);plate(x,y,4,15,15,6,black)
  label(x-23-a.length*5.22,y,a);label(x+23,y,b)
 }
 if(dc){
  label(42,54,'CARVER',22);label(882,51,'D.C. POWER',9)
  meter(420,100,'D-C AMPERES');meter(797,15,'D-C VOLTS')
  selector(606,122,'BATTERY 1','BATTERY 2');label(606,146,'TEST',6,7,false,true)
  for(const [y,name] of [[108,'D.C. MAIN'],[162,'WINDLASS']]){
   breaker(84,y,name,y===108)
  }
  const columns=[
   ['FORWARD/BILGE PUMP','AFT/BILGE PUMP','WATER/PRESSURE PUMP','SHOWER/PUMP','WASTE/PUMP','COCKPIT/WASHDOWN PUMP'],
   ['CROWN/HEAD','ELECTRIC HEAD','PANEL LIGHTS','NAV. /ANCHOR LIGHTS','INTERIOR/LIGHTS','SPOTLIGHT'],
   ['CO DETECTOR','BRIDGE/ACCESSORIES','WIPERS','HORN','BILGE/BLOWER','HEAD/FAN'],
   ['REFRIGERATOR','STEREO','TRIM TABS','WATER/MONITOR','ACC.','ACC.']]
  columns.forEach((col,i)=>col.forEach((name,j)=>{
   const y=223+j*39
   if(!i)line(10,y-13,990,y-13,7,.85,true)
   breaker(101+i*239,y,name,['111000','000010','010000','110011'][i][j]==='1')
  }))
 }else{
  label(20,52,'A.C. POWER',9)
  meter(208,50,'A-C AMPERES');meter(500,150,'A-C VOLTS');meter(790,50,'A-C AMPERES')
  selector(500,207,'LINE 1','LINE 2')
  for(let i=0;i<2;i++){
   const x=86+i*570
   label(x+128,195,'LINE '+(i+1),6,7,false,true)
   line(x,205,x+256,205);line(x,205,x,366);line(x+256,205,x+256,289)
   label(x,225,'POLARITY INDICATOR',5,7,false,true)
   plate(x,268,23,62,6,4,ivory)
   for(const s of S)plate(x,268+s*13,15,23,10,5,s<0?'922429':'167556')
   label(x+19,255,'HAZARD',5)
   const rows=i?['AIR/CONDITIONER','ACC.','ACC.','ACC.']:['RECEPTACLES 1','RECEPTACLES 2','RANGE','WATER HEATER']
   rows.forEach((name,j)=>breaker(x+184,301+j*39,name,i===1,i?['off','black','blank','blank'][j]:'green'))
  }
  breaker(88,379,'A.C. MAIN/LINE 1',true,'black')
  label(500,308,'GENERATOR',9,7,false,true);line(450,316,550,316)
  disc(550,296,11,6,7,'cbad78');disc(500,342,13,6,5,C);disc(500,342,6,11,25,silver)
  label(442,342,'STOP',8);label(523,342,'START',8)
  plate(656,378,111,107,6,8,ivory,5)
  label(656,336,'1   0   2',9,15,true,true);label(721,378,'A.C. MAIN',6);label(721,386,'LINE 2')
  disc(656,379,33,14,14,black);plate(669,392,19,100,28,16,K,3).rotation.z=-.785
  disc(656,379,4,44,2,C)
 }
 }
 {
  panelPrinters.push(printPanel)
  if(typeof document!=='undefined')printPanel(document.createElement('canvas'))
 }
 inks.forEach((a,i)=>{
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(a,3));g.computeVertexNormals()
  add(g,i?black:ivory)
 })
}
const finishDistribution=captureLayer('Distribution')
distribution(true);distribution(false)
panelPrinters.push(printToggle)
if(typeof document!=='undefined')printToggle(document.createElement('canvas'))
finishDistribution()
// Teak cabinet above the angled settee. Local +X points toward the galley.
{
 const cabinet=new T.Group()
 cabinet.name='SetteeCubbies'
 cabinet.position.set(bendX-.06*sn,0,1.423-.06*cs)
 cabinet.rotation.y=rake
 root.add(cabinet)
 const parent=root
 root=cabinet
 const wood='784527',inside='40271b',len=.88
 function wedge(y,h,over){
  const sh=new T.Shape([[-over,-over],[len+over,-over],[len+over,.06+len*sn/cs],[0,.06]].map(p=>new T.Vector2(...p)))
  slab(sh,y,h,D,.003)
 }
 wedge(1.169,.022,.017)
 wedge(.986,.04,0)
 // Close the galley end behind the face rail, following the angled back.
 const endDepth=u=>.06+u*sn/cs
 const end=new T.Shape([[len-.018,.018],[len,.018],[len,endDepth(len)],[len-.018,endDepth(len-.018)]].map(a=>new T.Vector2(...a)))
 slab(end,1.146,.159,wood,.001)
 root.children.at(-1).name='GalleyCubbyEnd'
 for(const [u,w] of [[.082,.164],[.46,.04],[.823,.114]]){
  box(u,1.066,.009,w,.162,.018,wood,.002)
 }
 for(const y of [1.001,1.132])box(.465,y,.009,.602,.031,.018,wood,.002)
 for(const [u,w,d,name] of [[.302,.276,.11,'StorageCubby'],[.623,.286,.186,'StereoCubby']]){
  box(u,1.066,d,w,.105,.012,inside,.002,name)
  for(const t of S){
   box(u+t*(w/2+.005),1.066,d/2+.009,.01,.105,d-.018,wood)
   box(u,1.066+t*.055,d/2+.009,w,.01,d-.018,wood)
  }
 }
 box(.623,1.066,.065,.213,.098,.146,B,.005,'SalonStereo')
 box(.623,1.066,-.01,.198,.085,.008,K,.003)
 box(.602,1.08,-.016,.133,.034,.006,G,.002)
 rod([.694,1.059,-.014],[.694,1.059,-.032],.019,C)
 for(let j=0;j<6;j++)box(.545+j*.022,1.044,-.018,.016,.008,.006,F,.001)
 // Four switch zones on the magnetic wall plate.
 box(.109,1.06,-.004,.08,.131,.008,W,.004,'HuePlate')
 box(.109,1.06,-.009,.039,.105,.005,H,.002)
 for(const [j,key] of ['Power','Up','Down','Scene'].entries()){
  const y=1.099-.026*j,name='Hue'+key
  box(.109,y,-.014,.037,.025,.009,'fdfcfa',.003,name)
  if(j===1||j===2){
   box(.109,y,-.019,.009,.0013,.001,F).name=name
   if(j===1)box(.109,y,-.019,.0013,.009,.001,F).name=name
  }else if(!j){
   add(new T.TorusGeometry(.0045,.0007,6,20,5.3),F,.109,y,-.019,name).rotation.z=2.06
   box(.109,y+.004,-.019,.0014,.006,.001,F).name=name
  }else for(const k of [-1,0,1])rod([.109+k*.005,y,-.018],[.109+k*.005,y,-.0195],.0014,F).name=name
 }
 root=parent
}
const sinkParts=[]
group('Galley • wraparound counter')
const basinX=5.245,basinZ=1.014,basinDepth=12*.0254
const teakSlat=i=>i%3===1?'945a34':D
function peninsula(e){
 let a=new T.Shape()
 const u=counterX(.358)-e/cs, v=u+(.473+2*e)*cs,w=.358-(.473+2*e)*sn
 a.moveTo(counterX(1.393)-e/cs,1.393);a.lineTo(u,.358)
 const d=.319+1.33*e
 a.bezierCurveTo(u-d*sn,.358-d*cs,v-d*sn,w-d*cs,v,w)
 const end=v+(.541-w)*sn/cs
 a.lineTo(end,.541);a.quadraticCurveTo(end+(.202-e)*sn/cs,.743-e,5.514,.743-e)
 a.lineTo(berthWall-.005,.743-e)
 a.lineTo(berthWall-.005,1.393);a.closePath()
 const cut=new T.Path()
 cut.absarc(basinX,basinZ,.175,0,2*P,true)
 a.holes.push(cut)
 if(e>0)a.holes.push(new T.Path([[5.484,.78],[6.026,.78],[6.026,1.176],[5.484,1.176]].map(p=>new T.Vector2(...p))))
 return a
}
// Two independent tambours follow the nose, then slide into separate pockets.

slab(peninsula(0),.873,.068,W)
counterTop(peninsula(.031),.914)
{
 const plan=peninsula(0),nose=plan.curves[1],width=.473
 const point=(x,z)=>new T.Vector2(nose.v0.x+cs*x+sn*z,nose.v0.y-sn*x+cs*z)
 const pathPoint=(u,inset)=>{
  const p=nose.getPointAt(u),d=nose.getTangentAt(u)
  return p.add(new T.Vector2(-d.y,d.x).multiplyScalar(inset))
 }
 const slabAt=(pts,y,h,c,r=.001)=>slab(new T.Shape(pts),y,h,c,r)
 // Return the forward tambour across the back of the nose, clear of the fridge.
 const unit=(u,y,v,dx,h,dz,c,r=0,name)=>{
  const p=point(u,v),m=box(p.x,y,p.y,dx,h,dz,c,r,name)
  m.rotation.y=rake
  return m
 }
 const panel=(a,b,lo,hi)=>unit((a+b)/2,.438,(lo+hi)/2,b-a,.734,hi-lo,W,.001)
 panel(0,.009,0,1.116)
 panel(.034,.045,0,.397)
 panel(width-.009,width,0,.096)
 panel(.009,width,.096,.108)
 panel(.009,width,.512,.525)
 panel(.009,.051,.397,.512)
 // White liner ahead of the return track. Keep the shelf backs clear
 // of the bend where the forward curtain turns behind the cabinet.
 unit(width/2,.476,.015,width-.084,.647,.009,W,.001,'TambourLiner')
 const shelf=seq(64,u=>pathPoint(u,.041))
 const laminates=[]
 for(const [label,y] of [['Floor',.155],['Lower',.347],['Upper',.557]]){
  slabAt(shelf,y,.005,'f4f2eb',.0006)
  const top=root.children.at(-1)
  top.name='Tambour'+label
  laminates.push(top)
  if(label==='Floor')continue
  slabAt(seq(64,u=>pathPoint(u,.043)),y-.0055,.029,'aa7147',.001)
  root.children.at(-1).name=top.name+'Edge'
 }
 // Light grey veins in the laminate, shared across all three surfaces.
 function printLiner(canvas){
  canvas.width=canvas.height=512
  const c=canvas.getContext('2d')
  c.fillStyle='#f3f1eb'
  c.fillRect(0,0,512,512)
  let seed=212
  const rnd=()=>((seed=seed*16807%2147483647)/2147483647)
  for(let i=0;i<48;i++){
   let x=rnd()*640-80,y=rnd()*540-40
   c.beginPath()
   c.moveTo(x,y)
   for(let j=0;j<22;j++)c.lineTo(x+=rnd()*10-2,y+=rnd()*13-5)
   c.strokeStyle='rgba(98,95,91,.16)'
   c.lineWidth=.5+rnd()
   c.stroke()
  }
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace
  map.anisotropy=4
  const finish=new T.MeshStandardMaterial({map,roughness:.46})
  for(const top of laminates){
   top.material=finish
   const {position,uv}=top.geometry.attributes
   for(let i=0;i<position.count;i++)uv.setXY(i,(position.getX(i)-4.5)/.6,position.getY(i)/.45)
  }
 }
 panelPrinters.push(printLiner)
 if(typeof document!=='undefined')printLiner(document.createElement('canvas'))
 slabAt([...seq(40,u=>pathPoint(u,0)),point(width,.096),point(0,.096)],.148,.075,W)
 const edging=[...seq(64,u=>pathPoint(u,0)),...seq(64,u=>pathPoint(1-u,.013))]
 for(const y of [.155,.805])slabAt(edging,y,.007,D,.0007)
 for(const x of [.005,width-.005])unit(x,.4765,0,.012,.642,.025,D,.001)
 // Black recessed refrigerator with a floor-level threshold and inner liner.
 const black='111317',inside='dee3e3',mid=.31
 unit(.065,.401,mid,.024,.66,.404,inside)
 for(const v of [.12,.5])unit(.257,.401,v,.378,.66,.024,inside)
 for(const y of [.083,.719])unit(.257,y,mid,.378,.024,.36,inside)
 for(const y of [.27,.459,.607]){
  unit(.242,y,mid,.323,.009,.354,'b7cbce',.002)
  unit(.404,y,mid,.011,.016,.354,C,.002)
 }
 // A local slide axis keeps the shallow tray square to the angled return.
 const slide=new T.Group(),origin=point(0,mid),galley=root
 slide.position.set(origin.x,0,origin.y)
 slide.rotation.y=rake
 galley.add(slide)
 root=slide
 for(const side of S)box(.258,.751,side*.191,.377,.019,.01,C,.001)
 movable('FridgeDrawer',[.465,.767,0],'x',.255,()=>{
  box(.465,.767,0,.018,.066,.398,W,.002)
  box(.479,.783,0,.012,.03,.398,D,.002)
  box(.277,.741,0,.358,.008,.364,'c6ae88')
  for(const side of S)box(.277,.771,side*.177,.358,.052,.01,'dcc8a7')
  box(.103,.771,0,.01,.052,.344,'dcc8a7')
 })
 root=galley
 for(const v of [.118,.502])unit(.453,.401,v,.016,.66,.02,black,.002)
 for(const y of [.081,.721])unit(.453,y,mid,.016,.02,.366,black,.002,y<.1?'FridgeThreshold':'FridgeHeader')
 const hinge=point(.478,.115)
 movable('GalleyFridge',[hinge.x,.401,hinge.y],'ry',1.52,()=>{
  unit(.471,.402,mid,.021,.633,.376,black,.004)
  unit(.483,.402,mid,.005,.603,.35,'1c1e21',.002)
  unit(.49,.674,.433,.017,.035,.088,'07090b',.004)
  unit(.499,.678,.433,.004,.012,.066,C,.001)
 })
 // Separate sink and drawer bays, with a clear route behind the plumbing.
 const corner=point(width,.525)
 slabAt([point(0,.525),corner,new T.Vector2(5.33,.743),new T.Vector2(6.065,.743),new T.Vector2(6.065,1.391),new T.Vector2(counterX(1.391),1.391)],.148,.075,W)
 box(5.568,.477,1.043,.018,.656,.599,W)
 box(6.05,.477,1.043,.022,.656,.599,W)
 box(5.557,.477,1.387,1.009,.655,.012,W)
 box(5.054,.477,1.078,.016,.655,.607,W)
 const fillet=new T.QuadraticBezierCurve(corner,new T.Vector2(corner.x+(.743-corner.y)*sn/cs,.743),new T.Vector2(5.322,.743))
 const radiusPanel=fillet.getPoints(18)
 slabAt([...radiusPanel,...radiusPanel.slice().reverse().map(p=>new T.Vector2(p.x-.014,p.y+.013))],.806,.662,W)

 movable('UnderSink',[5.551,.476,.732],'ry',-1.46,()=>{
  box(5.437,.476,.732,.229,.648,.019,W,.003)
  box(5.437,.761,.716,.229,.035,.016,D,.003)
  rod([5.356,.761,.709],[5.356,.761,.705],.011,'422819')
 })
 // The single stack occupies the aft half of the bay under the stove.
 const drawerWidth=.456/2,drawerX=5.577+drawerWidth/2
 box(5.922,.477,.752,.232,.656,.018,W,.002,'GalleyFixedPanel')
 box(5.815,.477,.955,.016,.656,.388,W)
 for(let j=0;j<3;j++){
  const y=.258+.219*j,x=drawerX
  movable('GalleyDrawer'+(j+1),[x,y,.733],'z',-.323,()=>{
   box(x,y,.733,drawerWidth,.211,.021,W,.004)
   box(x,y+.079,.714,drawerWidth,.032,.021,D,.004)
   box(x,y-.084,.943,drawerWidth-.03,.011,.4,'c6ae88')
   for(const s of S)box(x+s*(drawerWidth/2-.021),y-.013,.943,.012,.132,.4,'dcc8a7')
   box(x,y-.013,1.137,drawerWidth-.054,.132,.012,'dcc8a7')
  })
 }
 const track=new T.CurvePath()
 const inset=.021
 const arc=new T.CatmullRomCurve3(seq(80,u=>{const p=pathPoint(u,inset);return V(p.x,0,p.y)}))
 const half=arc.getLength()/2,tail=.37
 const end=x=>{const p=point(x,tail);return V(p.x,0,p.y)}
 track.add(new T.LineCurve3(end(inset),arc.getPoint(0)))
 track.add(arc)
 const radius=.08
 const turn=seq(40,t=>{
  const p=point(width-inset-radius*(1-Math.cos(t*P/2)),radius*Math.sin(t*P/2))
  return V(p.x,0,p.y)
 })
 const exit=point(width-inset-radius-(tail-radius*P/2),radius)
 track.add(new T.CatmullRomCurve3(turn))
 track.add(new T.LineCurve3(turn.at(-1),V(exit.x,0,exit.y)))
 const at=s=>track.getPoint((tail+half+s)/track.getLength())
 for(const y of [.153,.800])add(new T.TubeGeometry(track,144,.006,10),K,0,y,0,'TambourTrack')
 const count=21,pitch=half/count
 for(const s of S){
  const name=s<0?'AftTambour':'ForwardTambour'
  movable(name,[0,0,0],'x',0,()=>{
   for(let i=0;i<count;i++){
    const slat=box(0,0,0,pitch-.0006,.638,.012,teakSlat(i),.0014,name+'Slat'+i)
    if(i===1){
     // Turned teak finger cup with a shadowed center, carried by the slat.
     const profile=[[0,.0064],[.008,.0064],[.010,.008],[.011,.012],
      [.012,.0135],[.014,.014],[.0155,.012],[.016,.006],[.015,.005]]
     const pull=add(new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),40),D,0,0,0,name+'Pull')
     pull.rotation.x=-P/2
     slat.add(pull)
     const cup=add(new T.CircleGeometry(.0085,40),'40271b',0,0,-.0069,name+'Cup')
     cup.rotation.y=P
     slat.add(cup)
    }
   }
  })
  const door=openings.at(-1)
  door.tambour=true
  door.pose=t=>door.g.children.forEach((slat,i)=>{
   const d=s*((i+.5)*pitch+t*(half-8*pitch))
   const p=at(d),dir=at(d+.001).sub(at(d-.001))
   slat.position.set(p.x,.4765,p.z)
   slat.rotation.y=-Math.atan2(dir.z,dir.x)
  })
  door.pose(0)
 }
}
// Rolled stainless rim, tapered walls and radiused bottom around the drain.
{
 const start=root.children.length
 const d=basinDepth
 const profile=[[.185,-.006],[.185,-.002],[.182,0],[.172,0],[.167,-.002],[.163,-.008],
  [.162,-.017],[.15,-d+.036],[.147,-d+.023],[.139,-d+.012],[.125,-d+.005],[.04,-d],[.032,-d]]
 add(new T.LatheGeometry(profile.map(([r,h])=>new T.Vector2(r,h)),80),C,basinX,.923,basinZ,'GalleyBasin')
 const bottom=.923-d
 rod([basinX,bottom-.004,basinZ],[basinX,bottom+.002,basinZ],.034,C)
 for(let i=0;i<10;i++){
  const x=basinX+.021*Math.cos(i*P/5),z=basinZ+.021*Math.sin(i*P/5)
  rod([x,bottom+.002,z],[x,bottom+.003,z],.004,B)
 }
 sinkParts.push(...root.children.slice(start))
 pipe([[5.245,.92,1.24],[5.245,1.055,1.24],[5.245,1.095,1.215],[5.245,1.098,1.084],[5.245,1.061,1.07]],.012)
 for(let s of S)rod([5.245,.958,1.24],[5.245+s*.052,.986,1.24],.017,C,.023)
}
// Princess dual-fuel range. The control trough stays fixed as the electric top lifts.
{
 const x=5.755, z=1.022, black='101216', steel='ccd0cf'
 const disc=(x,z,y,r,h,c)=>rod([x,y,z],[x,y+h,z],r,c)
 const ring=(x,z,y,r,t,c)=>{const m=add(new T.TorusGeometry(r,t,6,56),c,x,y,z);m.rotation.x=P/2;return m}
 box(x,.879,.978,.536,.004,.392,steel,.001,'StovePan')
 for(const s of S){
  box(x+s*.269,.901,.978,.006,.046,.402,C,.001)
  box(x+s*.272,.919,.978,.014,.005,.409,steel,.001)
  box(x,.901,.978+s*.198,.538,.046,.006,C,.001)
  box(x,.919,.978+s*.201,.544,.005,.011,steel,.001)
 }
 box(x,.897,.863,.533,.038,.008,C,.001)
 box(x,.885,.821,.531,.008,.076,black,.002,'StoveControls')
 for(const s of S){
  const bx=x+s*.133
  add(new T.LatheGeometry([[.018,.881],[.069,.882],[.081,.893],[.085,.895],[.09,.895],[.096,.881]].map(p=>new T.Vector2(...p)),64),C,bx,0,z,'SpiritBurner'+(s>0?'Left':'Right'))
  ring(bx,z,.895,.086,.002,steel)
  disc(bx,z,.882,.014,.015,'997439')
  disc(bx,z,.897,.035,.006,'624436')
  disc(bx,z,.903,.024,.006,'ab7951')
  disc(bx,z,.909,.021,.002,steel)
  for(const dz of [-.055,.055]){
   const path=new T.Shape()
   const r=.009
   path.moveTo(-.096,-.042);path.lineTo(.096,-.042)
   path.quadraticCurveTo(.105,-.042,.105,-.042+r);path.lineTo(.105,.033)
   path.quadraticCurveTo(.105,.042,.096,.042);path.lineTo(-.096,.042)
   path.quadraticCurveTo(-.105,.042,-.105,.033);path.lineTo(-.105,-.033)
   path.quadraticCurveTo(-.105,-.042,-.096,-.042)
   const wire=new T.CatmullRomCurve3(path.getPoints(6).slice(0,-1).map(p=>V(bx+p.x,.915,z+dz+p.y)),true,'catmullrom',.05)
   add(new T.TubeGeometry(wire,112,.0026,8,true),C)
  }
  for(const k of S){
   const u=bx+k*.095
   rod([u,.912,z-.102],[u,.912,z+.102],.0026,C)
   for(const dz of [-.101,.101])rod([u,.881,z+dz],[u,.912,z+dz],.003,C)
  }
  for(const d of [.134,.211]){
   const u=x+s*d
   ring(u,.82,.8895,.027,.0009,steel)
   disc(u,.82,.889,.023,.003,K)
   rod([u,.892,.82],[u,.911,.817],.019,steel,.0175).name='GalleyDial'
   rod([u,.911,.817],[u,.913,.8167],.0175,C,.016)
   disc(u,.829,.915,.0024,.0008,R)
   box(u,.9165,.863,.041,.0015,.006,black,.0005)
  }
  rod([x+s*.087,.89,.815],[x+s*.041,.89,.815],.0006,C)
  rod([x+s*.087,.89,.826],[x+s*.041,.89,.826],.0006,C)
  rod([x+s*.19,.929,1.168],[x+s*.237,.929,1.168],.007,C)
 }
 for(const [i,ch] of [...'PRINCESS'].entries())for(const stroke of glyph[ch].split(' ')){
  let last
  for(const digit of stroke){
   const n=parseInt(digit,16),p=[x+(3.5-i)*.008-(n%3-1)*.0023,.89,.821-(Math.floor(n/3)-2)*.002]
   if(last)rod(last,p,.00048,W)
   last=p
  }
 }
 disc(x,.908,.881,.012,.017,'b79561')
 disc(x,1.141,.881,.012,.018,'b79561')
 movable('StoveLid',[x,.929,1.168],'rx',1.61,()=>{
  box(x,.925,z,.524,.009,.288,C,.002,'StoveLiner')
  const glassTop=box(x,.933,z,.511,.007,.276,'090c10',.002,'StoveGlass')
  glassTop.material=glassTop.material.clone()
  glassTop.material.roughness=.13;glassTop.material.metalness=.27
  for(const s of S){
   box(x+s*.26,.93,z,.011,.017,.294,steel,.002)
   box(x,.93,z+s*.142,.516,.017,.01,steel,.002)
  }
  // Print two segmented rings on each element in a single mesh.
  const marks=[]
  for(const s of S)for(let j=0;j<40;j++)for(const [r0,r1] of [[.041,.077],[.081,.101]]){
   const a=j*P/20,b=a+.116
   const pt=(r,t)=>[x+s*.126+r*Math.cos(t),.9367,z+r*Math.sin(t)]
   for(const [r,t,u,v] of [[r0,a,r1,a],[r0,b,r1,b],[r1,a,r1,b],[r0,a,r0,b]]){
    const [ax,y,az]=pt(r,t),[bx,,bz]=pt(u,v),w=.00048/Math.hypot(bx-ax,bz-az)
    const dx=(bz-az)*w,dz=(ax-bx)*w
    for(const [xx,zz,k] of [[ax,az,1],[ax,az,-1],[bx,bz,1],[bx,bz,1],[ax,az,-1],[bx,bz,-1]])marks.push(xx+k*dx,y,zz+k*dz)
   }
  }
  const print=new T.BufferGeometry()
  print.setAttribute('position',new T.Float32BufferAttribute(marks,3));print.computeVertexNormals()
  add(print,'b8bcbb',0,0,0,'ElementMarkings')
  for(const row of [-1,0,1])for(let i=-9;i<=9;i++)box(x+i*.026,.9203,z+row*.119,.005,.001,.014,K,.0005)
  for(const i of [-3,-2,-1,1,2,3])box(x+i*.069,.927,.874,.031,.004,.003,black,.001)
  box(x,.926,.859,.07,.012,.039,K,.003,'StoveLatch')
 })
}
box(5.478,1.201,1.349,.963,.118,.028,G,.014)

// AC keypad on the peninsula beside the last settee cushion.
{
 const panel=new T.Group(),parent=root
 panel.name='SetteeACControl'
 panel.position.set(counterX(.768),.773,.768)
 panel.rotation.y=rake
 parent.add(panel)
 root=panel
 box(-.007,0,0,.015,.108,.133,B,.005)
 box(-.016,.019,.022,.004,.032,.058,'40151f',.002)
 for(const d of [.01,.033]){
  for(const y of [.009,.019,.029])if(d>.02||y===.029)box(-.019,y,d,.002,.002,.014,'ff4353')
  for(const y of [.014,.024])box(-.019,y,d+(d>.02&&y===.014?-.007:.007),.002,.01,.002,'ff4353')
 }
 for(const z of [-.043,-.022,.01,.033])for(const y of z===-.043?[.023,0,-.024]:[-.024])
  box(-.017,y,z,.005,.014,.014,W,.002)
 root=parent
}
group('Head • port vanity and shower')
box(5.417,.084,-.918,1.264,.04,.991,W);const headGlass=box(4.836,1.298,-.943,.025,.79,.873,C,0,'HeadMirror')
headGlass.material=headGlass.material.clone()
headGlass.material.color.setHex(0xdce5ea)
headGlass.material.metalness=.9
headGlass.material.roughness=.095
const headDepth=6*.0254,headBottom=.899-headDepth
// Port vanity, viewed facing outboard. The forward return recedes above the toilet.
{
 const outline=pts=>new T.Shape(pts.map(p=>new T.Vector2(...p)))
 const top=outline([[4.83,-1.37],[6.036,-1.37],[6.036,-1.195],[5.569,-1.195],[5.365,-1.095],[5.339,-1.108]])
 top.absarc(5.164,-1.108,.175,0,-P,true)
 top.lineTo(4.989,-1.08);top.lineTo(4.83,-1.08);top.closePath()
 counterTop(top,.862)
 const shelf=outline([[5.483,-1.37],[6.035,-1.37],[6.035,-1.189],[5.816,-1.276],[5.483,-1.276]])
 counterTop(shelf,1.034)
 rod([5.951,1.037,-1.283],[5.951,1.044,-1.283],.043,C)
 rod([5.951,1.044,-1.283],[5.951,1.045,-1.283],.034,F)
 box(5.429,.47,-1.35,1.195,.709,.025,H)
 for(let [x,z] of [[4.841,-1.09],[4.974,-1.093],[5.356,-1.102],[5.585,-1.204],[6.016,-1.209]])
  box(x,.466,(-1.35+z)/2,.018,.724,1.35+z,W)
 for(let [x,b,z,d] of [[4.85,4.97,-1.098,-1.098],[5.36,5.58,-1.108,-1.215]]){
  const sh=outline([[x,-1.345],[b,-1.345],[b,d],[x,z]])
  counterTop(sh,.342);slab(sh,.672,.016,W)
 }
 box(4.912,.748,-1.103,.134,.149,.019,W)
 box(5.623,.485,-1.215,.081,.682,.026,W)
 box(5.623,.714,-1.199,.041,.115,.008,W)
 rod([5.623,.74,-1.194],[5.623,.74,-1.178],.01,C)
 box(5.623,.69,-1.193,.016,.023,.008,B)
 box(5.838,.515,-1.281,.355,.019,.15,W)
 movable('VanityForward',[5.833,.518,-1.2],'rx',1.14,()=>{
  box(5.833,.665,-1.199,.335,.293,.018,'eee9db',.005)
  box(5.833,.795,-1.18,.339,.031,.027,D,.006)
  rod([5.833,.795,-1.168],[5.833,.795,-1.165],.011,B)
  for(const x of [5.715,5.951])rod([x-.021,.518,-1.19],[x+.021,.518,-1.19],.004,C)
 })
 movable('VanityDrawer',[5.46,.748,-1.14],'z',.115,()=>{
  const part=(u,y,v,w,h,d,c)=>{
   const a=.451,co=Math.cos(a),si=Math.sin(a)
   box(5.47+u*co+v*si,y,-1.15-u*si+v*co,w,h,d,c,.002).rotation.y=a
  }
  part(0,.751,0,.227,.14,.016,'eee9db')
  part(0,.796,.016,.227,.035,.019,D)
  part(0,.698,-.071,.16,.01,.126,H)
  for(const s of S)part(s*.075,.747,-.071,.01,.088,.126,H)
  part(0,.747,-.129,.14,.088,.01,H)
  rod([5.48,.796,-1.13],[5.484,.796,-1.12],.01,B)
 })
 const x=5.164,z=-1.108
 rod([x,.106,z],[x,.151,z],.179,W)
 // Hollow curved leaves and a recessed shelf leave the drain visible inside.
 const halfDisk=r=>{const sh=new T.Shape();sh.absarc(x,z,r,0,P,false);sh.closePath();return sh}
 slab(halfDisk(.18),.357,.014,'e6dcc7',.002)
 const surround=new T.Shape()
 surround.absarc(x,z,.197,0,P,false);surround.absarc(x,z,.187,P,0,true);surround.closePath()
 slab(surround,.864,.252,W,.002)
 for(const s of S){
  movable(s<0?'VanityAftDoor':'VanityBowDoor',[x+s*.19,.15,z],'ry',s*1.24,()=>{
   const edge=r=>seq(40,t=>[x+s*r*Math.sin(t*1.55+.008),z+r*Math.cos(t*1.55+.008)])
   const leaf=outline([...edge(.192),...edge(.178).reverse()])
   slab(leaf,.606,.451,'f6f1e5',.001)
   slab(leaf,.584,.031,D,.0015)
   for(const y of [.205,.548])rod([x+s*.192,y-.022,z],[x+s*.192,y+.022,z],.004,C)
   const px=x+s*.04
   rod([px,.569,z+.183],[px,.569,z+.194],.013,'553423')
   rod([px,.569,z+.194],[px,.569,z+.196],.009,B)
  })
 }
 // Spherical cap from the drain to the rolled rim, with a thin outer shell.
 const lip=.899,r=.163,Rb=(r*r+headDepth*headDepth)/(2*headDepth)
 const profile=seq(48,t=>{const a=t*Math.asin(r/Rb);return [Rb*Math.sin(a),headBottom+Rb*(1-Math.cos(a))]})
 const shell=[...profile,[.167,lip+.001],[.181,lip-.004],[.195,.872],[.197,.863],[.185,.857],
  ...profile.slice().reverse().map(([u,v])=>[u+.006,v-.006]),[0,headBottom-.006]]
 const bowl=add(new T.LatheGeometry(shell.map(p=>new T.Vector2(...p)),96),W,x,0,z,'HeadBowl')
 const drain=rod([x,headBottom-.006,z],[x,headBottom+.002,z],.023,C)
 sinkParts.push(bowl,drain)
 for(let i=0;i<8;i++){
  const a=i*P/4,u=x+.014*Math.cos(a),v=z+.014*Math.sin(a)
  sinkParts.push(rod([u,headBottom+.002,v],[u,headBottom+.0025,v],.002,B))
 }
 pipe([[x,.866,-1.288],[x,.96,-1.288],[x,.97,-1.191],[x,.946,-1.184]],.012,C)
 for(let s of S)rod([x,.898,-1.288],[x+s*.056,.918,-1.288],.017,C)
}
const showerHose=pipe([[4.956,.719,-1.074],[4.97,.489,-1.009],[4.971,.56,-.933],[4.969,1.62,-.95]],.009)
showerHose.name="ShowerWandHose"
rod([4.97,1.536,-.946],[4.977,1.727,-.874],.022,W);rod([4.977,1.727,-.874],[4.977,1.704,-.85],.069,C)
let berthPartition
// Sweep the partitions up to the underside of the bridge and foredeck.
{
 const shell=headLinerSurfaces
 shell.forEach(m=>m.updateMatrixWorld(true))
 const up=new T.Raycaster(V(0,0,0),V(0,1,0),0,.57)
 function ceiling(x,z){
  up.ray.origin.set(x,1.4,z)
  const hit=up.intersectObjects(shell,true)[0]
  if(!hit)throw Error('Headliner missing at '+x+' '+z)
  // Keep the partition cap inside the exterior skin to avoid coplanar faces.
  return Math.min(1.924,hit.point.y-.0015)
 }
 function partition(x,z,u,v,dx,dz,base){
  const sections=seq(Math.ceil(Math.hypot(u-x,v-z)/.004),t=>{
   const a=mix(x,u,t),b=mix(z,v,t)
   return [[a,base,b],[a,ceiling(a,b),b],[a+dx,ceiling(a+dx,b+dz),b+dz],[a+dx,base,b+dz],[a,base,b]]
  })
  for(let i=0;i<4;i++)grid(sections.map(row=>row.slice(i,i+2)),W)
  for(const row of [sections[0],sections.at(-1)])face(row.slice(0,4),W)
 }
 berthPartition=(a,b,base)=>partition(berthWall,a,berthWall,b,.054,0,base)
 partition(headWall,-1.439,headWall,-.409,.052,0,.072)
 // The mirror wraps the worktop end, continuing down the aisle-side reveal.
 const mirrorX=4.749, outboard=-1.439, inboard=-.409
 const profile=new T.Shape()
 profile.moveTo(outboard,.0685)
 profile.lineTo(inboard,.0685)
 for(const z of seq(260,t=>mix(inboard,outboard,t)))
  profile.lineTo(z,Math.min(ceiling(mirrorX,z),ceiling(headWall,z)))
 profile.lineTo(outboard,1)
 profile.lineTo(portEdge,1)
 profile.lineTo(portEdge,.951)
 profile.lineTo(outboard,.951)
 profile.closePath()
 const mirror=add(new T.ExtrudeGeometry(profile,{depth:headWall-mirrorX,bevelEnabled:false}),C,headWall,0,0,'PortWallMirror')
 mirror.rotation.y=-P/2
 mirror.material=mirror.material.clone()
 mirror.material.color.setHex(0xdce5ea)
 mirror.material.metalness=.9
 mirror.material.roughness=.095
 partition(4.823,headFace-.042,5.486,headFace-.042,0,.042,1.586)
 partition(5.486,headFace-.042,6.078,headFace-.042,0,.042,.08)
 
 // The port glazing runs behind the transverse partition into the head.
 // A matched pair of four-inch-deep reveals. The upper one opens onto the glass.
 const left=4.878,right=6.019,upper=-1.286,lower=-1.3264
 function reveal(name,front,base,cap,lo,hi,r,glazed){
  const frame=new T.Shape([[4.824,base],[berthWall,base],[berthWall,cap],[4.824,cap]].map(p=>new T.Vector2(...p)))
  const cut=new T.Path()
  if(glazed){
   // Inset the opening from the sloping forward mullion at both heights.
   const edge=y=>berthWall-(y-1.37)*tierRake-.047
   const dx=r*tierRake
   cut.moveTo(left+r,lo)
   cut.lineTo(edge(lo)-r,lo)
   cut.quadraticCurveTo(edge(lo),lo,edge(lo)-dx,lo+r)
   cut.lineTo(edge(hi)+dx,hi-r)
   cut.quadraticCurveTo(edge(hi),hi,edge(hi)-r,hi)
   cut.lineTo(left+r,hi)
   cut.absarc(left+r,hi-r,r,P/2,P,false)
   cut.lineTo(left,lo+r)
   cut.absarc(left+r,lo+r,r,P,1.5*P,false)
   cut.closePath()
  }else{
   cut.moveTo(left+r,lo);cut.lineTo(right-r,lo)
   cut.absarc(right-r,lo+r,r,-P/2,0,false);cut.lineTo(right,hi-r)
   cut.absarc(right-r,hi-r,r,0,P/2,false);cut.lineTo(left+r,hi)
   cut.absarc(left+r,hi-r,r,P/2,P,false);cut.lineTo(left,lo+r)
   cut.absarc(left+r,lo+r,r,P,1.5*P,false);cut.closePath()
  }
  frame.holes.push(cut)
  add(new T.ExtrudeGeometry(frame,{depth:sillDepth,bevelEnabled:false,curveSegments:12}),W,0,0,front-sillDepth,name+'Liner')
  flatTrim(cut.getPoints(12).slice(0,-1),.008,0,.002,-.0005,
   (p,d)=>[p.x,p.y,front+d],glazed?windowSilver:'e5dfd1',name+'Trim')
  if(!glazed)box(5.449,(hi+lo)/2,front-sillDepth-.004,1.165,hi-lo+.02,.008,'b9ab92',0,'HeadRecessBack')
  else{
   // Continue the reveal to the inside of the glazing. The old fixed
   // depth rails pierced the forward corner as the cabin narrowed.
   const back=front-sillDepth
   const throat=new T.ExtrudeGeometry(frame,{depth:1,bevelEnabled:false,curveSegments:12})
   const pos=throat.attributes.position
   for(let i=0;i<pos.count;i++){
    const skin=-cabinWidth(pos.getX(i),pos.getY(i))
    pos.setZ(i,pos.getZ(i)>.5?back-.0001:skin+.021)
   }
   throat.computeVertexNormals()
   add(throat,W,0,0,0,'HeadWindowReturn')
  }
 }
 reveal('HeadWindow',upper,1.267,1.618,1.37,1.579,.039,true)
 reveal('HeadRecess',lower,1.046,1.267,1.075,1.233,.034,false)
 box(5.449,.952,-1.39,1.248,.187,.032,W)
 box(5.449,1.265,-1.357,1.248,.004,.139,W)
 // The salon lockers stop at the bulkhead. Continue the flat window
 // liner up to the sloping headliner on the head side.
 partition(headWall+.052,upper,berthWall,upper,0,-.012,1.618)
 const capX=lockerReturn
 // Follow the door tilt up to the shell without sealing off the forward pocket.
 const cheek=seq(64,t=>{
  const x=mix(capX,berthWall,t),z=lockerLip(x)
  const base=headerY+.021,top=Math.min(lockerHinge+.04,ceiling(x,z))
  return [[x,base,z],[x,top,z-(top-base)*Math.tan(lockerTilt)]]
 })
 grid(cheek,W).name='StarboardLockerReturn'
 partition(capX,1.398,berthWall,1.398,0,.012,headerY+.021)

}

rod([5.719,1.086,-.451],[5.973,1.086,-.451],.009,C)
box(5.861,.953,-.475,.168,.291,.021,W,.009)



box(5.045,.931,-1.309,.052,.139,.052,Y,.012)
box(5.045,1.014,-1.309,.027,.03,.027,W)
box(4.866,.725,-1.073,.138,.069,.053,W)
// Bow-side hinge. Aft jamb keeps the swinging edge clear of the peninsula.
box(4.843,.842,-.42,.071,1.482,.042,W)
for(let y of [.225,.84,1.454])rod([5.485,y,-.381],[5.485,y+.067,-.381],.009,C)
movable('HeadDoor',[5.485,.842,-.381],'ry',P/2,()=>{
 // Full-depth teak edging follows the leaf on both faces. Keep the
 // original swing envelope and run each stile through the corners.
 const width=.6,height=1.482,edge=.013,x=5.181,y=.842,z=-.391
 box(x,y,z,width-2*edge,height-2*edge,.026,W,.002,'HeadDoorPanel')
 for(const s of S){
  box(x+s*(width-edge)/2,y,z,edge,height,.029,D,.0015,s<0?'HeadLatchTrim':'HeadHingeTrim')
  box(x,y+s*(height-edge)/2,z,width-2*edge,edge,.029,D,.0015,s<0?'HeadBottomTrim':'HeadTopTrim')
 }
 rod([4.929,.874,-.43],[4.929,.874,-.341],.012,C)
 for(let z of [-.427,-.344])rod([4.922,.874,z],[4.984,.874,z],.009,C)
})
group('Berth • offset double')
// Shared aluminum overhead with a covered diffuser and a local rocker.
function cabinFixture(id,x,y,z,len,berth=false){
 const parent=root,fixture=new T.Group()
 fixture.name=id+'Housing'
 fixture.position.set(x,y,z)
 if(berth)fixture.rotation.set(0,-P/2,deckRake,'ZYX')
 parent.add(fixture)
 root=fixture
 const w=lampWidth,end=len/2-.016,edge='a6afb4'
 box(0,.035,0,len-.016,.008,w-.016,edge,.002,berth?'BerthLightBase':id+'Base')
 box(0,.016,0,len-.016,.032,w-.016,C,.003,berth?'BerthLightBezel':id+'Bezel')
 // A frosted cover with shallow lengthwise prismatic ribs.
 const half=(w-.018)/2
 const profile=new T.Shape()
 profile.moveTo(-half,.005)
 profile.lineTo(half,.005)
 for(let i=0;i<=80;i++)profile.lineTo(half-i*half/40,i%2?-.006:-.0053)
 profile.closePath()
 const length=len-.063
 const cover=new T.ExtrudeGeometry(profile,{depth:length,bevelEnabled:false})
 cover.translate(0,0,-length/2).rotateY(P/2)
 add(cover,'f5f3eb',0,.0045,0,id)
 for(const side of S){
  box(0,-.002,side*(w/2-.005),len,.004,.01,C,.001,id+'Flange')
  box(side*end,-.002,0,.032,.004,w-.02,C,.001)
  for(const u of [-1,1]){
   const a=[side*(len/2-.062),-.0045,u*(w/2-.005)]
   rod(a,[a[0],-.004,a[2]],.0026,K)
   rod([a[0],-.0049,a[2]],a,.0019,edge)
  }
 }
 const socket=box(-end,-.005,0,.024,.004,.033,'14171b',.002,id+'Switch')
 const rocker=box(-end,-.008,0,.017,.008,.025,'303236',.003,id+'Rocker')
 rocker.rotation.x=.22
 const mark=box(0,0,0,.008,.0008,.0012,'e8e4de',.0003)
 rocker.add(mark)
 mark.position.set(0,-.004,.007)
 const dot=rod([0,0,0],[0,.001,0],.0021,'b43829')
 rocker.add(dot)
 dot.position.set(0,-.0045,-.007)
 for(const m of [socket,rocker,dot,mark])m.userData.switchFor=id
 root=parent
}
{
 cabinFixture('BerthRGBWW',berthLampX,deckY(berthLampX)-panelDrop,0,berthLampLength,true)
}
// One transverse bulkhead, including the narrow strip over the door.
berthPartition(-1.408,doorPort,.064)
berthPartition(doorPort,doorStar,headerY)
berthPartition(doorStar,1.408,.064)
// Supply grille and the splitter on its reverse face share a center.
const galleyAir={y:1.167,z:.972,w:.161,h:.354}
{
 const {y,z,w,h}=galleyAir
 box(berthWall-.002,y,z,.004,h,w,C,.001,'GalleyVent')
 box(berthWall-.005,y,z,.003,h-.024,w-.024,K,.001)
 for(const s of S){
  box(berthWall-.007,y,z+s*(w-.014)/2,.011,h,.014,C,.002)
  box(berthWall-.007,y+s*(h-.014)/2,z,.011,.014,w-.027,C,.002)
  rod([berthWall-.013,y+s*(h-.014)/2,z],[berthWall-.012,y+s*(h-.014)/2,z],.0024,C)
 }
 for(let i=1;i<=8;i++){
  box(berthWall-.009,y,z+(i-4.5)*(w-.028)/9,.009,h-.027,.006,C,.001,'VentSlat'+i)
 }
}
const jambX=berthWall+.027
const footX=6.48,acShift=footX-6.16,ventZ=.203
let bed=[[footX,-.045,1.136],[6.41,-.174,1.162],[6.85,-.558,1.155],[7.44,-.66,1.001],[7.952,-.597,.707],[8.16,-.472,.502]]
// Hollow berth plinth with a framed service opening.
// End the sole at the berth fascia. Leave the bilge open below the bed.
const berthRoot=root
root=boat.children[7]
const floorEnd=7.125
const floorEdge=bed.filter(([x])=>x<floorEnd).map(([x,a])=>[x,a])
floorEdge.push([floorEnd,mix(bed[2][1],bed[3][1],(floorEnd-bed[2][0])/(bed[3][0]-bed[2][0]))])
carpetPanel([[6.117,-1.18],[6.117,1.18],[footX,1.18],...floorEdge,[floorEnd,-1.18]],null,"BerthFloor").name='BerthSole'
root=berthRoot
const bedOutline=[...bed.map(([x,z])=>[x,z]),...bed.map(([x,,z])=>[x,z]).reverse()]
const bedShape=new T.Shape(bedOutline.map(p=>new T.Vector2(...p)))
const hatchOutline=[[6.527,-.118],[6.606,-.21],[7.89,-.21],[7.89,.57],[6.527,.57]]
bedShape.holes.push(new T.Path(hatchOutline.map(p=>new T.Vector2(...p))))
const riserX=6.245,riserZ=1.164,ductRadius=3.5*.0254
slab(bedShape,.538,.025,W,.001)
root.children.at(-1).name='BerthDeck'
for(let i=0;i<bedOutline.length;i++){
 const a=bedOutline[i],b=bedOutline[(i+1)%bedOutline.length]
 const side=p=>[[p[0],p[0]>8?.237:.066,p[1]],[p[0],.514,p[1]]]
 if(i===bedOutline.length-1){
  // Opening behind the grille in the aft fascia.
  // The supply leaves the berth horizontally through the aft fascia.
  const wall=new T.Shape([[ventZ+.15,.066],[a[1],.066],[a[1],.514],[ventZ+.15,.514]].map(p=>new T.Vector2(...p)))
  const port=new T.Path()
  port.absarc(1.02,.345,.105,0,2*P,true)
  wall.holes.push(port)
  add(new T.ExtrudeGeometry(wall,{depth:.006,curveSegments:36,bevelEnabled:false}),W,footX+.003,0,0,'BerthDuctWall').rotation.y=-P/2
  for(const [lo,hi,y0,y1] of [[b[1],ventZ-.15,.066,.514],[ventZ-.15,ventZ+.15,.066,.181],[ventZ-.15,ventZ+.15,.445,.514]])
   box(footX,(y0+y1)/2,(lo+hi)/2,.006,y1-y0,hi-lo,W)
 }else if(i===1){
  // Work in the plane of the angled port fascia. Local -Z faces the aisle.
  const length=Math.hypot(b[0]-a[0],b[1]-a[1])
  const fascia=new T.Group()
  fascia.name='BerthStorage'
  fascia.position.set(a[0],0,a[1])
  fascia.rotation.y=Math.atan2(a[1]-b[1],b[0]-a[0])
  root.add(fascia)
  root=fascia
  const panel=(x0,x1,y0,y1,z,d,color=W)=>box((x0+x1)/2,(y0+y1)/2,z,x1-x0,y1-y0,d,color,.001)
  // Cut the opening from one sheet so there are no beveled seams across the face.
  const rect=(x0,x1,y0,y1)=>[[x0,y0],[x1,y0],[x1,y1],[x0,y1]].map(v=>new T.Vector2(...v))
  const sheet=new T.Shape(rect(0,length,.066,.514))
  sheet.holes.push(new T.Path(rect(.063,.335,.193,.456)))
  add(new T.ExtrudeGeometry(sheet,{depth:.014,bevelEnabled:false}),W,0,0,0,'BerthFascia')
  for(const x of [.057,.341])box(x,.3245,.101,.012,.263,.174,W)
  for(const y of [.187,.462])box(.199,y,.101,.296,.012,.174,W)
  box(.199,.3245,.194,.296,.287,.012,'b9a58e')
  movable('UnderBedDoor',[.199,.179,-.019],'rx',-P/2,()=>{
   box(.199,.325,-.01,.304,.292,.018,W,.004,'BerthDropFront')
   box(.199,.472,-.012,.306,.019,.025,D,.003)
   for(const x of [.101,.297])rod([x-.026,.179,-.019],[x+.026,.179,-.019],.005,C)
  })
  root=berthRoot
 }else if(i<bed.length-1)grid([side(a),side(b)],W)
}
// Follow the clipped hatch corner so the support stays behind the port wall.
const berthRim=new T.Shape([[6.501,-.13],[6.583,-.236],[7.916,-.236],[7.916,.596],[6.501,.596]].map(p=>new T.Vector2(...p)))
berthRim.holes.push(new T.Path(hatchOutline.map(p=>new T.Vector2(...p))))
slab(berthRim,.513,.029,H,.0005)
root.children.at(-1).name='BerthHatchSupport'
movable('BerthHatch',[7.125,.54,.57],'rx',1.46,()=>{
 slab(new T.Shape(hatchOutline.map(([x,z])=>new T.Vector2(mix(x,7.125,.009),mix(z,.18,.016)))),.538,.025,W,.002)
 for(const x of [6.65,7.6]){
  rod([x,.54,-.139],[x,.543,-.139],.034,C)
  box(x,.544,-.139,.042,.003,.011,K)
 }
})
const berthHatch=openings.at(-1)
for(const x of [6.62,7.12,7.67])rod([x-.05,.54,.57],[x+.05,.54,.57],.008,C)
// One plane for the full-height headboard and the ends of both cushions.
const headX=z=>7.977+.205*z
function trimAtHead(outline){
 const result=[]
 for(let i=0;i<outline.length;i++){
  const [x,z]=outline[i],[u,v]=outline[(i+1)%outline.length]
  const a=headX(z)-x-.001,b=headX(v)-u-.001
  if(a>=0)result.push([x,z])
  if((a>=0)!==(b>=0)){
   const t=a/(a-b)
   result.push([mix(x,u,t),mix(z,v,t)])
  }
 }
 return result
}
const beddingStart=root.children.length
// Round the perimeter inward so the bedding stays inside the upholstered edge.
for(const [name,base,height,r,color] of [['MattressBase',.54,.09,.018,A],['Mattress',.63,.146,.032,'e2dfd6']]){
 // Cut the starboard foot of both cushions around the locker.
 const outline=[...bedOutline.slice(0,-2),[6.769,1.128],[6.688,1.051],
  [6.688,.788],[6.665,.74],[6.52,.74],[footX,.714]]
 const shape=new T.Shape(trimAtHead(outline).map(p=>new T.Vector2(...p)))
 const geometry=new T.ExtrudeGeometry(shape,{depth:height-2*r,bevelSize:r,bevelOffset:-r,bevelThickness:r,bevelSegments:7})
 const cushion=add(geometry,color,0,base+height-r,0,name)
 cushion.rotation.x=P/2
 if(name==='Mattress'){
  const {position:p,uv,normal}=geometry.attributes
  for(let i=0;i<p.count;i++){
   const x=p.getX(i),y=p.getY(i),d=p.getZ(i)+r
   // Continue the print down the boxing, away from the center of the bed.
   const edge=Math.abs(normal.getZ(i))<.999
   uv.setXY(i,(x-6.16+(edge?d*normal.getX(i):0))/.81,(y+(edge?d*normal.getY(i):0))/.81)
  }
  cushion.material=cushion.material.clone()
  cushion.material.roughness=.94
  const printCloth=cloth=>{
   cloth.width=cloth.height=1024
   const ctx=cloth.getContext('2d')
   ctx.fillStyle='#eeeae0';ctx.fillRect(0,0,1024,1024)
   let seed=733
   const random=()=>((seed=seed*16807%2147483647)/2147483647)
   // Repeat motifs over tile boundaries to keep the fabric seamless.
   for(let i=0;i<16;i++){
    const x=(i%4+random()*.68)*256,y=(Math.floor(i/4)+random()*.68)*256
    const angle=random()*2*P,scale=.71+random()*.57
    for(const dx of [-1024,0,1024])for(const dy of [-1024,0,1024]){
     ctx.save();ctx.translate(x+dx,y+dy);ctx.rotate(angle);ctx.scale(scale,scale)
     ctx.fillStyle=ctx.strokeStyle=['#777369','#aaa493','#595950','#bdb7a5'][i%4]
     ctx.lineWidth=3
     ctx.beginPath();ctx.moveTo(-195,39);ctx.quadraticCurveTo(0,-60,195,39);ctx.stroke()
     for(let j=-10;j<=10;j++)for(const side of S){
      const u=j/11,a=195*u,b=49.5*u*u-10.5,h=side*(98-62*u*u)
      ctx.beginPath();ctx.moveTo(a,b)
      ctx.bezierCurveTo(a+11,b+h*.2,a+21,b+h*.83,a+79,b+h)
      ctx.bezierCurveTo(a+28,b+h*.64,a+32,b+h*.19,a+5,b)
      ctx.fill()
     }
     ctx.restore()
    }
   }
   const pixels=ctx.getImageData(0,0,1024,1024)
   for(let i=0;i<pixels.data.length;i+=4){
    const weave=(random()-.5)*19+((i&4)?3:-3)+((i&4096)?3:-3)
    for(let j=0;j<3;j++)pixels.data[i+j]+=weave
   }
   ctx.putImageData(pixels,0,0)
   const map=new T.CanvasTexture(cloth)
   map.wrapS=map.wrapT=T.RepeatWrapping
   map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
   cushion.material.map=map;cushion.material.color.setHex(0xffffff)
  }
  panelPrinters.push(printCloth)
  if(typeof document!=='undefined')printCloth(document.createElement('canvas'))
 }
}
for(let z of [-.262,.342])box(7.564+.205*z,.846,z,.353,.134,.569,W,.061).rotation.y=.202
const bedding=new T.Group()
bedding.name='BerthBedding'
for(const m of root.children.slice(beddingStart))bedding.add(m)
root.add(bedding)
berthHatch.bedding=bedding
berthHatch.pose=t=>{
 bedding.visible=t===0
 berthHatch.g.rotation.x=t*berthHatch.amount
}
// The angled headboard supports a wedge-shaped ledge behind the pillows.
{
 const wall=mirrorStation,run=headX
 const ledge=[[-.799,run(-.799)],[-.715,wall],[.715,wall],[.728,run(.728)]]
 slab(new T.Shape(ledge.map(([z,x])=>new T.Vector2(x,z))),.998,.024,W,.003)
 root.children.at(-1).name='BerthHeadShelf'
 const angle=Math.atan(.205)
 // Bed platform tops out at .539 including its bevel. Seat the bottom
 // rounding into the fixed platform so no light passes under the panel.
 const bottom=.533,top=.976
 box(run(-.035)+.013,(bottom+top)/2,-.035,.027,top-bottom,1.55,W,.005,'HeadboardBacking').rotation.y=angle
 for(const [i,z] of [-.405,.33].entries()){
  box(run(z)-.034,.877,z,.069,.204,.747,A,.029,'Headrest'+i).rotation.y=angle
 }
 // Wall and inset door share the same mirror plane. Shape coordinates
 // are starboard offset and height, looking forward from the berth.
 const outline=[[-.715,.998],[.715,.998],[.715,1.053],[.604,1.178],[.424,1.191],
  [.191,1.302],[-.191,1.302],[-.424,1.191],[-.604,1.178],[-.715,1.053]]
 const hatch=new T.Shape()
 hatch.moveTo(-.318,1.02);hatch.lineTo(.318,1.02)
 hatch.quadraticCurveTo(.356,1.02,.356,1.058)
 hatch.lineTo(.356,1.119);hatch.quadraticCurveTo(.356,1.149,.325,1.162)
 hatch.lineTo(.133,1.248);hatch.quadraticCurveTo(.115,1.256,.09,1.256)
 hatch.lineTo(-.09,1.256);hatch.quadraticCurveTo(-.115,1.256,-.133,1.248)
 hatch.lineTo(-.325,1.162);hatch.quadraticCurveTo(-.356,1.149,-.356,1.119)
 hatch.lineTo(-.356,1.058);hatch.quadraticCurveTo(-.356,1.02,-.318,1.02)
 const glassFace=(sh,x,name)=>add(new T.ShapeGeometry(sh,16),'a5b5bf',x,0,0,name).rotation.y=-P/2
 const surround=new T.Shape(outline.map(p=>new T.Vector2(...p)))
 surround.holes.push(hatch)
 glassFace(surround,wall,'BowMirror')
 const ring=hatch.getPoints(16)
 grid(ring.map(p=>[[wall,p.y,p.x],[wall+.039,p.y,p.x]]),K)
 // Recessed dark locker liner behind the access opening.
 grid(ring.map(p=>[[wall+.039,p.y,p.x],[8.356,1.101+(p.y-1.12)*.67,p.x*.77]]),F)
 // The access tunnel opens into a tapered bin below the deck pipe.
 grid([[8.356,.999,.273,1.196],[8.72,1.001,.204,1.187]].map(([x,y,w,h])=>[[x,h,-w],[x,y,-w],[x,y,w],[x,h,w]]),K)
 box(8.728,1.094,0,.016,.188,.41,K,.004,'AnchorLockerBack')
 movable('AnchorLocker',[wall,1.02,0],'rz',1.39,()=>{
  glassFace(hatch,wall,'AnchorMirror')
  add(new T.ExtrudeGeometry(hatch,{depth:.012,bevelEnabled:false}),K,wall+.013,0,0).rotation.y=-P/2
  add(new T.TubeGeometry(new T.CatmullRomCurve3(ring.slice(0,-1).map(p=>V(wall-.001,p.y,p.x)),true),160,.004,10,true),B)
  for(const z of [-.077,.077])rod([wall,1.052,z],[wall-.014,1.052,z],.006,C)
  rod([wall-.014,1.052,-.081],[wall-.014,1.052,.081],.006,C)
 })
 for(const z of [-.217,.217])rod([wall-.004,1.02,z-.035],[wall-.004,1.02,z+.035],.007,C)
}

// Bench and French doors share a local axis. +Z points into the cabin.
{
 const angle=.186,frame=new T.Group()
 frame.name='PortBenchJoinery'
 frame.position.set(6.661,0,-.967)
 frame.rotation.y=-angle
 root.add(frame)
 root=frame
 const wallX=berthWall+.054
 // Scribe just the aft end, preserving the nose radius and the straight sides.
 function fitted(name,end,y,z,h,w,color,r,tilt=0){
  const start=-.55,mid=(start+end)/2
  const m=box(mid,y,z,end-start,h,w,color,r,name)
  m.rotation.x=tilt
  const p=m.geometry.attributes.position
  for(let i=0;i<p.count;i++){
   const d=z+p.getZ(i)*Math.cos(tilt)+p.getY(i)*Math.sin(tilt),u=mid+p.getX(i)
   if(u<mid){
    const aft=(wallX+.001-frame.position.x+d*Math.sin(angle))/Math.cos(angle)
    p.setX(i,p.getX(i)+aft-start)
   }
  }
  m.geometry.computeVertexNormals()
  m.geometry.computeBoundingBox()
  m.geometry.computeBoundingSphere()
  return m
 }
 // Use the mattress fabric at its original scale, folding the print over
 // the curved edges of the seat and the front of the upright cushion.
 const cloth=bedding.getObjectByName('Mattress').material
 function upholster(m,vertical){
  m.material=cloth
  const {position:p,normal:n,uv}=m.geometry.attributes
  const size=m.geometry.boundingBox.getSize(V())
  for(let i=0;i<p.count;i++){
   const u=p.getX(i)+m.position.x
   const v=vertical?p.getY(i):p.getZ(i)
   const d=vertical?size.z/2-p.getZ(i):size.y/2-p.getY(i)
   const side=n.getX(i),edge=vertical?n.getY(i):n.getZ(i)
   uv.setXY(i,(u+side*d)/.81,(v+edge*d)/.81)
  }
 }
 const seatTop=.490,backTop=.767,sill=backTop+.01
 fitted('BowBenchBase',.407,.191,.039,.245,.359,W,.018)
 for(const [i,y] of [.333,.373].entries())
  fitted('BowBenchRoll'+i,.415,y,.044,.041,.381,A,.019)
 upholster(fitted('BowBenchSeat',.406,(seatTop+.393)/2,.04,seatTop-.393,.361,A,.022),false)
 upholster(fitted('BowBenchBack',.385,(seatTop+backTop)/2,-.088,backTop-seatTop,.103,A,.023),true)
 // The closet extends down behind the backrest, below the seat.
 const floor=.22
 fitted('BenchWellFloor',.382,floor-.009,-.213,.018,.14,W,.002)
 fitted('BenchWellFront',.382,(sill+floor)/2,-.15,sill-floor,.014,W,.002)
 fitted('BenchWellBack',.382,(1.12+floor)/2,-.276,1.12-floor,.014,W,.002)
 const rake=Math.atan2(.116,.212)
 fitted('BenchWellSlope',.382,1.226,-.218,Math.hypot(.116,.212),.014,W,.002,rake)
 fitted('BenchLockerCap',.382,1.334,-.095,.018,.146,W,.002)
 fitted('BenchLockerSill',.382,sill,-.084,.021,.146,W,.002)
 const bottom=sill+.016,top=1.315,mid=(top+bottom)/2
 fitted('BenchLockerAftRail',-.424,mid,-.033,top-bottom+.014,.018,W,.002)
 const cheek=new T.Shape([[-.283,floor-.018],[-.143,floor-.018],[-.143,backTop],[-.022,backTop],[-.022,1.343],[-.16,1.343],[-.283,1.12]].map(([z,y])=>new T.Vector2(-z,y)))
 add(new T.ExtrudeGeometry(cheek,{depth:.016,bevelEnabled:false}),W,.366,0,0,'BenchLockerEnd').rotation.y=P/2
 for(const [name,hinge,dir] of [['BerthPortAft',-.424,1],['BerthPortForward',.366,-1]]){
  const center=hinge+dir*.1975
  movable(name,[hinge,mid,0],'ry',-dir*1.52,()=>{
   box(center,mid,-.01,.389,top-bottom,.018,W,.004,name+'Panel')
   box(center,1.318,-.008,.391,.019,.025,D,.003,name+'Trim')
   for(const y of [bottom+.06,top-.06])rod([hinge,y-.021,0],[hinge,y+.021,0],.004,C)
  })
 }
 root=berthRoot
}
// Scribe the tread and the nightstand to the same angled bench and berth.
const bedEdge=(x,i=2)=>mix(bed[i][1],bed[i+1][1],(x-bed[i][0])/(bed[i+1][0]-bed[i][0]))
const benchEdge=x=>-.967+Math.tan(.186)*(x-6.661)+.2185/Math.cos(.186)
const standX=z=>6.661+.417/Math.cos(.186)-Math.tan(.186)*(z+.967)
const standCornerX=7+(standX(bedEdge(7))-7)/(1-Math.tan(.186)*(bedEdge(7)-bedEdge(8)))
const standCorner=[standCornerX,bedEdge(standCornerX)]
function fittedSlab(name,points,top,bottom,color,r){
 const shape=new T.Shape(points.map(v=>new T.Vector2(...v)))
 const geo=new T.ExtrudeGeometry(shape,{depth:top-bottom-2*r,bevelOffset:-r,bevelSize:r,bevelThickness:r,bevelSegments:5})
 add(geo,color,0,top-r,0,name).rotation.x=P/2
}
for(const [name,x,top,bottom,color] of [['BerthStepBase',6.732,.284,.066,W],['BerthStepTread',6.708,.308,.284,D]]){
 const z=benchEdge(standX(benchEdge(7.04)))
 fittedSlab(name,[[x,benchEdge(x)],[standX(z),z],standCorner,bed[2].slice(0,2),[x,bedEdge(x,1)]],top,bottom,color,.003)
}
for(let y of [.121,.192])rod([footX-.009,y,.024],[footX-.009,y,.48],.009,W)

for(let s of S){
 // Loft both sides to the same stations used by the mirror surround.
 const side=s>0?'Starboard':'Port'
 const curve=new T.CatmullRomCurve3([[6.12,1.352],[6.79,1.272],[7.49,1.051],[mirrorStation,.715]]
  .map(([x,w])=>V(x,1.053,s*w)))
 const seam=curve.getPoints(96)
 const at=x=>curve.getPoint((()=>{let lo=0,hi=1
  for(let i=0;i<32;i++){const t=(lo+hi)/2;if(curve.getPoint(t).x<x)lo=t;else hi=t}
  return (lo+hi)/2})())
 for(const x of [6.368,berthPanelAft,panelFore])seam.push(at(x))
 seam.sort((a,b)=>a.x-b.x)
 const lower=[],upper=[],roof=[]
 for(const v of seam){
  const {x,z}=v,t=Math.max(0,(x-7.49)/(mirrorStation-7.49))
  const inner=[x,mix(1.421-.12*(x-6.12),1.178,t),mix(z*(s>0?.845:.916),s*.604,t)]
  const returnZ=mix(z*.72,s*.424,t)
  const turn=[x,mix(deckY(x)-.106,1.191,t),returnZ]
  const f=Math.max(0,(x-panelFore)/(mirrorStation-panelFore))
  const center=[x,mix(deckY(Math.min(x,panelFore))-panelDrop,1.302,f),s*mix(berthHalfWidth,.191,f)]
  lower.push([[x,.393,z-s*(s>0?.113:.046)*(1-.96*t)],v.toArray()])
  upper.push([v.toArray(),inner])
  roof.push([inner,turn,center])
 }
 grid(lower,H).name='Berth'+side+'Wall'
 grid(upper,H).name='Berth'+side+'Slope'
 grid(roof,H).name='Berth'+side+'Return'
 pipe(seam.filter(v=>s>0||v.x>7.08).map(({x,y,z})=>[x,y,z-s*.021]),s>0?.03:.023,A).name='Berth'+side+'Bolster'
 if(s>0)for(const i of [23,37,51,65,79,93]){
  const {x,y,z}=seam[i]
  rod([x,y,z-.047],[x,y,z-.053],.0065,C)
 }
}

const cabinOutlet={x:6.131+.434*1.25,y:1.392,z:.932,r:.046,depth:.018}
// The forward return stands beside the mattress. Keep both hinges aft
// of the projecting bolster so the full-height fronts open into the aisle.
{
 const aft=6.131,hinge=aft+.007+.22*1.25,end=cabinOutlet.x,front=.766,back=1.174
 const top=1.483,split=(.088+top-.006)/2
 function panel(x0,x1,y0,y1,z0,z1,name,color=W){
  return box((x0+x1)/2,(y0+y1)/2,(z0+z1)/2,x1-x0,y1-y0,z1-z0,color,.002,name)
 }
 for(const y of [.075,top-.017])
  panel(aft,footX-.005,y,y+.017,front,back)
 panel(footX-.019,footX-.005,.092,split+.008,front,.91)
 panel(hinge+.004,footX,.074,top,front-.017,front,'BerthCabinetStile')
 panel(footX,end,.54,top,front-.017,front,'BerthCabinetReturn')
 // Raised outboard step in the upper compartment, with a clear riser chase.
 const floor=split+.008,step=floor+7*.0254
 function pierced(x0,x1,z0,z1,y,name){
  const shape=new T.Shape([[x0,z0],[x1,z0],[x1,z1],[x0,z1]].map(p=>new T.Vector2(...p)))
  const cut=new T.Path()
  cut.absarc(riserX,riserZ,ductRadius+.008,0,2*P,true)
  shape.holes.push(cut)
  slab(shape,y,.016,W,.0006)
  root.children.at(-1).name=name
 }
 // Both lockers open out to the hull liner. The step encloses the aft riser.
 pierced(aft,footX-.005,front,1.285,floor,'CabinetShelf')
 panel(footX,end-.018,.54,floor,front,.904)
 panel(footX,end-.018,floor-.016,floor,.904,1.258)
 panel(aft,end-.018,floor,step-.016,1.018,1.034,'CabinetStepFace')
 pierced(aft,end-.018,1.018,1.29,step,'CabinetStep')
 panel(aft-.003,aft,floor,top-.017,front,1.29,'SplitterBacking','714738')
 // Stop the lid at the inside of the end panel to avoid coincident faces.
 const inside=end-cabinOutlet.depth
 panel(footX,inside,top-.017,top,front,back)
 const railY=1.302,railZ=.838
 rod([aft,railY,railZ],[inside,railY,railZ],.0127,C).name='BerthClothesRod'
 for(const [x,d] of [[aft,1],[inside,-1]]){
  const axis=u=>[x+d*u,railY,railZ]
  rod(axis(0),axis(.004),.026,C)
  rod(axis(.004),axis(.021),.016,C)
  for(const dy of [-.021,.021])rod([x+d*.004,railY+dy,railZ],[x+d*.006,railY+dy,railZ],.0025,C)
 }
 // Bore the forward face for the stateroom supply neck.
 const opening=new T.Path()
 opening.absarc(cabinOutlet.z,cabinOutlet.y,cabinOutlet.r+.005,0,2*P,true)
 const faceShape=new T.Shape([[front,.54],[back,.54],[back,top],[front,top]].map(p=>new T.Vector2(...p)))
 faceShape.holes.push(opening)
 add(new T.ExtrudeGeometry(faceShape,{depth:cabinOutlet.depth,curveSegments:36,bevelEnabled:false}),
  H,end,0,0,'BerthCabinetEnd').rotation.y=-P/2
 // Continue the fabric end panel out to the tapered hull liner.
 grid([[.54,1.24],[1.053,1.302],[1.363,1.1]].map(([y,z])=>[[end,y,back],[end,y,Math.max(back,z)]]),H)
 for(const [name,lo,hi] of [['BerthStarboardLower',.088,split-.003],['BerthStarboardUpper',split+.003,top-.006]]){
  const y=(lo+hi)/2
  movable(name,[hinge,y,front-.019],'ry',-1.52,()=>{
   panel(aft+.005,hinge-.002,lo,hi,front-.019,front-.001,name+'Panel')
   box(aft+.015,y,front-.019,.019,hi-lo,.025,D,.003,name+'Trim')
   for(const cy of [lo+.056,hi-.056])
    rod([hinge,cy-.018,front-.019],[hinge,cy+.018,front-.019],.0035,C)
  })
 }
 // Scribe the upper fillers to the changing deck height.
 const ray=new T.Raycaster(V(),V(0,1,0))
 for(const [a,b] of [[[aft,front],[end,front]],[[end,front],[end,back]],[[end,back],[aft,back]]]){
  grid(seq(40,t=>{
   const x=mix(a[0],b[0],t),z=mix(a[1],b[1],t)
   ray.ray.origin.set(x,1,z)
   const hit=ray.intersectObjects([...forwardRoof,...headLinerSurfaces],false)[0]
   return [[x,top,z],[x,hit.point.y,z]]
  }),a[0]===end&&b[0]===end?H:W)
 }
}
// Port nightstand and tambour follow the narrowing bow.
{
 const angle=.33,c=Math.cos(angle),s=Math.sin(angle)
 const at=(u,y,d)=>[7.086+c*u-s*d,y,-.965+s*u+c*d]
 const panel=(u,y,d,l,h,w,color,name)=>{const m=box(...at(u,y,d),l,h,w,color,.002,name);m.rotation.y=-angle;return m}
 // One molded return from the sole up to the tambour. The inboard
 // boundary follows the two segments of the mattress, including their kink.
 const ledge=.689
 fittedSlab('BerthNightstand',[[standX(-1.14),-1.14],[7.343,-1.063],
  [7.705,-.895],[7.813,-.696],[7.813,bedEdge(7.813,3)],bed[3].slice(0,2),standCorner],ledge,.066,W,.004)
 const frame=new T.Shape([[0,ledge],[.69,ledge],[.69,.996],[0,.996]].map(p=>new T.Vector2(...p)))
 const cut=new T.Path(),r=.072
 for(const [i,[u,y]] of [[.513,.805],[.513,.851],[.181,.851],[.181,.805]].entries())
  cut.absarc(u,y,r,(i-1)*P/2,i*P/2,false)
 cut.closePath()
 frame.holes.push(cut)
 const geo=new T.ExtrudeGeometry(frame,{depth:.014,bevelSize:.003,bevelThickness:.003,bevelSegments:4,curveSegments:16})
 add(geo,W,...at(0,0,-.014),'BerthTambourFrame').rotation.y=-angle
 panel(.345,.998,-.083,.695,.018,.198,W,'BerthSideShelf')
 panel(.345,.840,-.175,.69,.302,.01,'61432e')
 for(const u of [.007,.682])panel(u,.841,-.09,.013,.304,.156,W)

 // The vertical strips turn around the aft end and park along the back.
 const pitch=.016,count=33,R=.055
 movable('BerthTambour',[0,0,0],'x',0,()=>{
  for(let i=0;i<count;i++){
   const slat=box(0,0,0,pitch-.00045,.247,.008,['75432e','804c36','784632','834d36'][i%4],.001,'BerthSlat'+i)
   if(i===2){
    for(const [z,w,color] of [[.006,.018,'ad865c'],[.009,.014,'34231c']])
     slat.add(rod([0,0,z],[0,0,z+.003],w,color))
   }
  }
 })
 const door=openings.at(-1)
 door.tambour=true
 door.pose=t=>door.g.children.forEach((m,i)=>{
  const travel=i*pitch+.486*t-.501,turn=T.MathUtils.clamp(travel/R,0,P)
  const u=.101-Math.min(0,travel)-R*Math.sin(turn)+Math.max(0,travel-P*R)
  m.position.set(...at(u,.828,-.029-R*(1-Math.cos(turn))))
  m.rotation.y=-angle-turn
 })
 door.pose(0)
}
const railBottom=headerY-.035,doorBottom=.085,doorTop=railBottom-.003
const doorY=(doorBottom+doorTop)/2
for(const z of [doorPort,doorStar])box(jambX,(.066+railBottom)/2,z,.062,railBottom-.066,.028,D,.003,z<0?'BerthPortJamb':'BerthStarboardJamb')
box(jambX,headerY-.015,doorMid,.062,.04,doorSpan+.028,D,.003,'BerthHeader')
rod([berthWall-.014,headerY-.012,doorPort-.014],[berthWall-.014,headerY-.012,counterEdge],.016,A)
// Sweep a twin-roll upholstered edge around the fascia and port wall.
// The shallow groove joins the rolls even when the bedding is lifted.
{
 const edge=[new T.Vector2(footX,.749),...bed.slice(0,3).map(([x,z])=>new T.Vector2(x,z)),new T.Vector2(...standCorner)]
 const path=[edge[0]]
 for(let i=1;i<edge.length-1;i++){
  const p=edge[i],toward=q=>p.clone().lerp(q,.038/p.distanceTo(q))
  path.push(...new T.QuadraticBezierCurve(toward(edge[i-1]),p,toward(edge[i+1])).getPoints(12))
 }
 path.push(edge.at(-1))
 const profile=[[-.005,.516],...seq(16,t=>[.004+.027*Math.sin(Math.PI*t),.543-.027*Math.cos(Math.PI*t)]),
  ...seq(16,t=>[.004+.027*Math.sin(Math.PI*t),.597-.027*Math.cos(Math.PI*t)]).slice(1),[-.005,.624],[-.005,.516]]
 const rows=path.map((p,i)=>{
  const d=(path[i+1]||p).clone().sub(path[i-1]||p).normalize()
  return profile.map(([r,y])=>[p.x+r*d.y,y,p.y-r*d.x])
 })
 // End the rolls square against the nightstand, including the curved profile.
 for(const point of rows.at(-1))point[0]=standX(point[2])+.001
 grid(rows,A).name='BerthEdgePadding'
 for(const row of [rows[0],rows.at(-1)])for(const j of [1,17])face(row.slice(j,j+17),A)
 for(const row of [rows[0],rows.at(-1)])face([row[0],row[1],row[33],row[34]],A)
}
// Accordion leaves alternate about vertical folds. Negative Z is port.
const folds=18,closedAngle=.07,anchor=[jambX,doorY,doorPort+.014]
const leafWidth=(doorSpan-.028-.011)/(folds*Math.cos(closedAngle))
box(jambX,headerY-.026,doorMid,.039,.021,doorSpan,C)
movable('BerthDoor',anchor,'z',0,()=>{
 for(let i=0;i<folds;i++){
  box(...anchor,.005,doorTop-doorBottom,leafWidth,teakSlat(i),.002,'Pleat'+i)
 }
 box(...anchor,.024,doorTop-doorBottom,.022,D,.004,'LeadingEdge')
 box(...anchor,.034,.119,.018,C,.006,'BerthPull')
})
const accordion=openings.at(-1)
accordion.pose=t=>{
 const angle=mix(closedAngle,1.45,t),dz=leafWidth*Math.cos(angle),dx=-leafWidth*Math.sin(angle)
 accordion.g.children.forEach((m,i)=>{
  if(i<folds){
   m.position.set(dx/2,0,(i+.5)*dz)
   m.rotation.y=i%2?angle:-angle
  }else m.position.set(i===folds?0:-.025,i===folds?0:.068,folds*dz)
 })
}
accordion.pose(0)
function accordionClip(){
 let times=seq(32,t=>t*.75),tracks=[]
 const nodes=accordion.g.children
 const frames=times.map(time=>{
  accordion.pose(time/.75)
  return nodes.map(m=>[m.position.toArray(),m.quaternion.toArray()])
 })
 accordion.pose(0)
 nodes.forEach((m,i)=>{
  tracks.push(new T.VectorKeyframeTrack(m.name+'.position',times,frames.flatMap(f=>f[i][0])))
  if(i<folds)tracks.push(new T.QuaternionKeyframeTrack(m.name+'.quaternion',times,frames.flatMap(f=>f[i][1])))
 })
 return new T.AnimationClip('Open BerthDoor',.75,tracks)
}
const fuelGap=8*.0254, fuelWidth=1.3095-fuelGap/2, fuelHeight=24*.0254
const fuelLength=80*231*.0254**3/(fuelWidth*fuelHeight)
const fuelFore=1.728, fuelAft=fuelFore-fuelLength
const bedY=.451-fuelHeight,bedThickness=.019
// Estimated freshwater route under the head, outboard of the sump.
const crownFeedY=.0275,crownFeedZ=-.774,crownFeedX=6.011
// The closed center hatches set the tank datum. Board thickness and
// continuation of the freshwater platform height into the sump are estimates.
const inch=.0254,tankTop=carpetTop-.023-.5*inch,blackPly='25272a'
const th=15.5*inch,waterDeck=tankTop-th,wasteDeck=tankTop-11*inch
const pickupY=wasteDeck+5.5*inch-.077
function bilgePly(name,a,b,y,half){
 const outline=new T.Shape([[a,-half],[b,-half],[b,half],[a,half]].map(p=>new T.Vector2(...p)))
 const board=new T.ExtrudeGeometry(outline,{depth:.75*inch,bevelEnabled:false})
 add(board,blackPly,0,y,0,name).rotation.x=P/2
}
group('Bilge • estimated stringers')
// Keep each bed level under the engine feet through the tank platform.
const engineBedY=bedY-bedThickness
const runEnd=6.133,innerAxis=.397,outerAxis=1.017
const stringerWidth=.081
// Fit the entire lip between the raked stern and the first bottom span.
// The outboard face is higher on the V and limits a level through bore.
const aftDrainR=.032,lipRadius=aftDrainR+.002,fitRadius=lipRadius+.0002
const webBottom=(x,w)=>hull(x)[0][1]+Math.abs(w)*.265/.922+.009
const highSide=innerAxis+stringerWidth/2
const heelWebY=webBottom(0,highSide),heelWebX=sternX(heelWebY)+.018
const webSlope=(webBottom(.27,highSide)-heelWebY)/(.27-heelWebX)
const aftDrainY=heelWebY+fitRadius*(Math.hypot(1,webSlope)+webSlope*Math.hypot(1,sternRake))/(1+webSlope*sternRake)
const aftDrainX=sternX(aftDrainY)+.018+fitRadius*Math.hypot(1,sternRake)
// Retain both caps and the scribed sole. Rebuild just the side faces with
// matching cutouts and join their rims through the thickness of the web.
function aftLimber(g){
 const pos=g.attributes.position,xyz=[],uv=[]
 function vertex(x,y,z){xyz.push(x,y,z);uv.push(x,y)}
 for(const {start,count,materialIndex} of g.groups){
  if(materialIndex>3)continue
  for(let j=start;j<start+count;j++){
   const i=g.index.getX(j)
   vertex(pos.getX(i),pos.getY(i),pos.getZ(i))
  }
 }
 const rim=Array.from({length:40},(_,j)=>new T.Vector2(aftDrainX+aftDrainR*Math.cos(j*P/20),aftDrainY+aftDrainR*Math.sin(j*P/20)))
 for(const s of S){
  const z=innerAxis+s*stringerWidth/2
  const side=Array.from({length:pos.count},(_,j)=>j).filter(i=>Math.abs(pos.getZ(i)-z)<1e-6)
  const top=side.filter(i=>pos.getY(i)>-.2).map(i=>pos.getX(i))
  const bottom=[...new Map(side.filter(i=>pos.getY(i)<-.2).map(i=>[pos.getX(i),pos.getY(i)])).entries()].sort((a,b)=>a[0]-b[0])
  const loop=bottom.map(([x,y])=>new T.Vector2(x,y))
  loop.push(new T.Vector2(Math.max(...top),engineBedY),new T.Vector2(Math.min(...top),engineBedY))
  const points=loop.concat(rim)
  for(const face of T.ShapeUtils.triangulateShape(loop,[rim])){
   for(const i of s<0?face.reverse():face)vertex(points[i].x,points[i].y,z)
  }
 }
 for(let i=0;i<rim.length;i++){
  const a=rim[i],b=rim[(i+1)%rim.length],lo=innerAxis-stringerWidth/2,hi=lo+stringerWidth
  for(const [v,z] of [[a,lo],[a,hi],[b,lo],[b,lo],[a,hi],[b,hi]])vertex(v.x,v.y,z)
 }
 const out=new T.BufferGeometry()
 out.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 out.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 out.computeVertexNormals()
 return out
}
// One solid per side and bank. The engine bearing plane continues forward
// without a splice, width change or cap step. Only the underside varies.
for(const s of S)for(const z of [innerAxis,outerAxis]){
 const name=(s<0?'Port':'Starboard')+(z===innerAxis?'Inner':'Outer')
 const section=new T.BoxGeometry(runEnd,1,stringerWidth,72)
 const v=section.attributes.position
 for(let i=0;i<v.count;i++){
  const u=v.getX(i)/runEnd+.5,w=s*z+v.getZ(i)
  // Reserve the first span for the raked transom.
  const x=u<.001?0:mix(.27,runEnd,(72*u-1)/71)
  const bottom=webBottom(x,w)
  const y=v.getY(i)>0?engineBedY:bottom
  v.setXYZ(i,x||sternX(y)+.018,y,w)
 }
 section.computeVertexNormals()
 add(s>0&&z===innerAxis?aftLimber(section):section,K,0,0,0,name+'Stringer')
}
// Cabin webs continue the full bed width up to the underside of the sole.
// Estimate local service bores from the routed lines. The port inner cap
// bears on the underside of the sump hatch landing along its length.
for(const s of S)for(const axis of [innerAxis,outerAxis]){
 const port=s<0,inner=axis===innerAxis
 const name=(port?'Port':'Starboard')+(inner?'Inner':'Outer')+'CabinWeb'
 const top=port?.0455:.045
 const edge=[[1.994,engineBedY],[6.117,engineBedY],[6.117,top]]
 if(port&&inner)edge.push([4.706,top],[4.706,.0315],[4.052,.0315],[4.052,top])
 edge.push([1.994,top])
 const shape=new T.Shape(edge.map(p=>new T.Vector2(...p)))
 const ports=port?
  (inner?[[4.509,-.029,.021],[4.713,-.101,.039],[5.157,-.03,.016],[5.203,-.027,.018],
    [5.737,-.132,.039],[5.915,-.031,.017]]:
   [[5.157,-.031,.016],[5.203,-.031,.016]]):
  (inner?[[3.858,-.11,.019],[4.64,-.035,.015],[4.705,-.035,.015]]:
   [[5.223,-.026,.019],[5.269,-.026,.019]])
 for(const [x,y,r] of ports){
  const hole=new T.Path()
  hole.absarc(x,y,r,0,2*P,true)
  shape.holes.push(hole)
 }
 const web=new T.ExtrudeGeometry(shape,{depth:stringerWidth,bevelEnabled:false,curveSegments:24})
 add(web,K,0,0,s*axis-stringerWidth/2,name)
}
// Aft pump to the smaller starboard outlet. The portion beyond the
// inner stringer and the outlet assignment are inferred from the photos.
{
 const finishAftPump=captureLayer('AftPump')
 const x=.252,z=.043,dark='1e2225',pump='edece6'
 const pad=box(x+.008,-.563,z,.112,.02,.132,'3a4041',0,'AftBilgePad')
 const p=pad.geometry.attributes.position
 for(let i=0;i<p.count;i++)if(p.getY(i)<0){
  const u=x+p.getX(i),w=z+p.getZ(i)
  p.setY(i,hull(u)[0][1]+Math.abs(w)*.265/.922+.005-pad.position.y)
 }
 pad.geometry.computeVertexNormals()
 const body=(y,h,r,c,name)=>rod([x,y,z],[x,y+h,z],r,c).name=name
 body(-.553,.024,.044,dark,'AftBilgePickup')
 for(let i=0;i<18;i++){
  const a=i*P/9
  box(x+.043*Math.cos(a),-.545,z+.043*Math.sin(a),.004,.015,.006,'090c10',.001).rotation.y=-a
 }
 body(-.529,.062,.042,pump,'AftBilgePump')
 body(-.47,.006,.044,'c6c5bc','AftBilgeBand')
 body(-.464,.012,.04,pump,'AftBilgeCap')
 for(const s of S)rod([x,-.453,z+s*.031],[x,-.451,z+s*.031],.003,C)
 const mark=add(new T.PlaneGeometry(.05,.022),W,x,-.4515,z,'AftBilgeMark')
 mark.rotation.set(-P/2,0,P)
 helmPrint(mark,200,88,(ctx,text)=>{
  ctx.fillStyle='#edece6';ctx.fillRect(0,0,200,88)
  text('Rule',100,37,40,160,'#224378')
  ctx.fillStyle='#b93236';ctx.fillRect(37,61,126,6)
 })
 rod([x,-.505,z+.028],[x,-.505,.121],.016,pump)
 const path=new T.CatmullRomCurve3([
  [x,-.505,.106],[x,-.505,.145],[.244,-.497,.191],
  [.226,-.457,.262],[aftDrainX,aftDrainY,.313],[aftDrainX,aftDrainY,.351],
  [aftDrainX,aftDrainY,.444],[aftDrainX,aftDrainY,.47],
  // Rise over the inner bed, clear of the exhaust leg and cooler feed.
  [.209,-.414,.487],[.17,-.318,.472],[.14,-.206,.458],[.143,-.147,.427],
  [.162,-.092,.342],[.152,.05,.326],[.088,.19,.372],[.052,.269,.511],
  [.045,.34,.61],[.045,.35,.88],[.05,.35,1.18],[.089,.342,1.303],
  [.15,.301,1.34],[.19,.217,1.36],[.19,.19,1.403]
 ].map(p=>V(...p)))
 const hose=add(new T.TubeGeometry(path,184,.014,12),dark,0,0,0,'AftBilgeDischarge')
 hose.userData.estimatedAfterLimber=true
 const length=path.getLength()
 for(let d=0;d<.375;d+=.0065)
  rod(path.getPointAt(d/length).toArray(),path.getPointAt((d+.0026)/length).toArray(),.015,'313538')
 for(const d of [.009,.022])
  rod(path.getPointAt(1-(d+.006)/length).toArray(),path.getPointAt(1-d/length).toArray(),.016,C)
 rod([x,-.505,.112],[x,-.505,.12],.017,C)
 finishAftPump()
 const sleeve=add(new T.CylinderGeometry(.031,.031,stringerWidth+.002,40,1,true),'505657',aftDrainX,aftDrainY,innerAxis,'AftBilgeLimber')
 sleeve.rotation.x=P/2
 for(const s of S)add(new T.TorusGeometry(aftDrainR,lipRadius-aftDrainR,8,40),'484e50',aftDrainX,aftDrainY,innerAxis+s*stringerWidth/2)
 // Corrugated loom follows the transom beside the visible pump leads.
 const finishAftWiring=captureLayer('AftPump')
 const loom=pipe([[.205,-.48,.141],[.195,-.445,.105],[.188,-.418,.017],
  [.172,-.362,-.102],[.153,-.263,-.226],[.131,-.16,-.32]],.014,dark)
 loom.name='AftBilgeLoom'
 const conduit=loom.geometry.parameters.path
 for(let i=0;i<88;i++){
  const t=i/88,tie=[26,48,68].includes(i)
  rod(conduit.getPointAt(t).toArray(),conduit.getPointAt(t+.005).toArray(),tie?.017:.0155,tie?'d3cdb6':'39393b')
 }
 // Short visible wiring bundle along the raked transom.
 for(const [j,c] of [dark,'bb5929','90969b'].entries()){
  const d=.005*j
  pipe([[x+d,-.468,.015],[.228+d,-.443,-.012],[.199+d,-.395,-.044],
   [.183+d,-.349,-.119],[.163+d,-.277,-.208],[.146+d,-.197,-.29]],.0024,c).name='AftBilgeLead'+j
 }
 finishAftWiring()
}
function waterPass(){
 const slot=new T.Path()
 slot.absarc(-.111,-.321,.03,P/2,3*P/2)
 slot.absarc(-.011,-.321,.03,-P/2,P/2)
 return slot
}
for(let x of [2.06,2.47,3.967,5.003,6.036])for(let s of S){
 // Local port well below the aft dinette return. The after web is pierced
 // through to the engine bay, offset outboard of the port engine bed.
 if(x===2.06&&s<0){
  const wall=new T.Shape([[-.525,0],[-.194,-1.34],[.011,-1.34],[.011,-.355],[.023,-.355],[.023,-.287],[.011,-.287],[.011,0]].map(p=>new T.Vector2(...p)))
  const bore=new T.Path()
  bore.absarc(-.353,-.505,.023,0,2*P,true)
  wall.holes.push(bore,waterPass())
  const web=new T.ExtrudeGeometry(wall,{depth:.012,bevelEnabled:false,curveSegments:32})
  web.applyMatrix4(new T.Matrix4().makeBasis(V(0,1,0),V(0,0,1),V(1,0,0)))
  add(web,K,x-.006,0,0,'DinetteAftWeb')
  const tube=add(new T.CylinderGeometry(.022,.022,.04,40,1,true),'686d70',x,-.353,-.505,'DinetteLimber')
  tube.rotation.z=P/2
  for(const u of [x-.019,x+.019])add(new T.TorusGeometry(.023,.002,8,40),K,u,-.353,-.505).rotation.y=P/2
  continue
 }
 if(x===2.47&&s<0){
  const frame=new T.Shape([[-.525,0],[-.194,-1.34],[.011,-1.34],[.011,-.355],[.023,-.355],[.023,-.287],[.011,-.287],[.011,0]].map(p=>new T.Vector2(...p)))
  frame.holes.push(waterPass())
  add(new T.ShapeGeometry(frame).applyMatrix4(new T.Matrix4().makeBasis(V(0,1,0),V(0,0,1),V(1,0,0))),K,x).name='BilgeFrame'+x+'_'+s
  continue
 }
 if(x===6.036&&s<0){
  const frame=new T.Shape([[-.525,0],[-.194,-1.34],[.011,-1.34],[.011,0]].map(p=>new T.Vector2(...p)))
  const bore=new T.Path()
  bore.absarc(pickupY,-.119,.039,0,2*P,true)
  frame.holes.push(bore)
  add(new T.ShapeGeometry(frame).applyMatrix4(new T.Matrix4().makeBasis(V(0,1,0),V(0,0,1),V(1,0,0))),K,x).name='BilgeFrame'+x+'_'+s
  continue
 }
 if(s<0||x<5){face([[x,-.525,0],[x,-.194,s*1.34],[x,.011,s*1.34],[x,.011,0]],K).name='BilgeFrame'+x+'_'+s;continue}
 // Starboard hose passages in the two holding-bay frames.
 const web=new T.Shape([[-.525,0],[-.194,1.34],[.011,1.34],[.011,0]].map(p=>new T.Vector2(...p)))
 const passages=[[-.14,.265],[x<6?-.186:-.102,.302]]
 for(const [y,z] of passages){
  const hole=new T.Path()
  hole.absarc(y,z,.019,0,2*P)
  web.holes.push(hole)
  const ring=new T.TorusGeometry(.019,.003,8,24)
  add(ring,B,x,y,z).rotation.y=P/2
 }
 add(new T.ShapeGeometry(web).applyMatrix4(new T.Matrix4().makeBasis(V(0,1,0),V(0,0,1),V(1,0,0))),K,x).name='BilgeFrame'+x+'_'+s
}
{
 const dark='34373c',black='151a20',x=2.325,z=-.507
 // The port bay is open between the longitudinal stringers. Only the
 // pump and switch have a local level landing on the inclined hull.
 const top=-.468
 const shoe=box(2.302,0,z,.276,1,.126,dark,0,'DinettePumpLanding')
 const pos=shoe.geometry.attributes.position
 for(let i=0;i<pos.count;i++){
  const u=shoe.position.x+pos.getX(i),w=z+pos.getZ(i)
  pos.setY(i,pos.getY(i)>0?top:hull(u)[0][1]+Math.abs(w)*.265/.922+.003)
 }
 shoe.geometry.computeVertexNormals()
 const finishSalonPump=captureLayer('SalonPump')
 const equipmentStart=root.children.length
 box(x,-.37,z,.106,.012,.109,'c6af8b',.003,'DinettePumpPad')
 box(2.407,-.368,z,.057,.017,.111,W,.003)
 for(const s of S)rod([2.424,-.36,z+s*.044],[2.424,-.357,z+s*.044],.004,C)
 const barrel=(a,b,r,c,t=r)=>rod([x,a,z],[x,b,z],r,c,t)
 barrel(-.364,-.344,.033,black).name='DinettePickup'
 for(let i=0;i<16;i++){
  const a=i*P/8
  box(x+.033*Math.sin(a),-.354,z+.033*Math.cos(a),.007,.019,.005,W,.001).rotation.y=a
 }
 barrel(-.344,-.334,.037,W)
 barrel(-.334,-.291,.034,W,.03).name='DinetteBilgePump'
 barrel(-.291,-.257,.03,'ebebe4')
 barrel(-.257,-.254,.03,W,.027)
 for(const [y,c] of [[-.307,N],[-.303,R]])barrel(y,y+.003,.032,c)
 const badge=add(new T.PlaneGeometry(.036,.017),W,x,-.318,z+.033,'DinettePumpMark')
 helmPrint(badge,240,110,(ctx,text)=>{
  ctx.fillStyle='#fffefa';ctx.fillRect(0,0,240,110)
  text('BILGE',120,34,48,214,'#173451')
  text('PUMP',120,84,37,200,'#a73a36')
 })
 // White paddle with the hinge against the pump pad and free end aft.
 box(2.257,-.371,z,.041,.01,.05,W,.003)
 rod([2.261,-.358,z-.022],[2.261,-.358,z+.022],.011,W)
 for(const s of S)rod([2.261,-.358,z+s*.021],[2.261,-.358,z+s*.025],.004,C)
 box(2.214,-.361,z,.089,.016,.037,W,.005,'DinetteFloat').rotation.z=.08
 const label=add(new T.PlaneGeometry(.059,.025),W,2.211,-.3526,z,'DinetteSwitchMark')
 label.rotation.order='ZXY';label.rotation.set(-P/2,0,.08)
 helmPrint(label,240,100,(ctx,text)=>{
  ctx.fillStyle='#fcfcf5';ctx.fillRect(0,0,240,100)
  text('FLOAT',120,29,41,222,'#1b3554')
  text('SWITCH',120,73,36,220,'#1b3554')
 })
 rod([x,-.332,z+.023],[x,-.332,-.45],.013,W)
 // End the trace where the black hose disappears from the photo.
 const hose=pipe([[x,-.332,-.459],[x,-.332,-.454],[2.305,-.32,-.456],
  [2.279,-.286,-.46],[2.272,-.241,-.462]],.011,black)
 hose.name='DinettePumpHose'
 const curve=hose.geometry.parameters.path
 for(let i=0;i<28;i++){
  const t=i/29
  rod(curve.getPointAt(t).toArray(),curve.getPointAt(t+.012).toArray(),.0117,'303038')
 }
 rod([x,-.332,-.458],[x,-.332,-.452],.014,C)
 pipe([[2.261,-.358,-.528],[2.278,-.341,-.55],[2.34,-.323,-.562],
  [2.365,-.34,-.535],[2.361,-.346,-.48],[2.333,-.338,-.456]],.0023,black).name='DinetteFloatLead'
 for(const s of S)pipe([[x+s*.008,-.324,-.479],[2.341+s*.006,-.33,-.45],
  [2.398,-.34,-.456+s*.005],[2.445,-.322,-.454+s*.004],[2.462,-.249,-.452+s*.004]],.0024,s<0?black:'696263')
 for(const part of root.children.slice(equipmentStart))part.position.y+=top+.376
 finishSalonPump()
}
group('Midships • sump and pumps')
bilgePly('SumpMountPlywood',4.115,4.967,waterDeck,.346)
const sumpLift=waterDeck+.4135
const sumpStart=root.children.length
const brass='b18a42'
{
 // Rounded open tub. Sweep the inside and outside together around the lip.
 const resin='898971',rim='b3b59d'
 function profile(levels,color){
  const rings=[]
  for(let i=0;i<4;i++)for(let j=0;j<=8;j++){
   const a=i*P/2+j*P/16
   rings.push(levels.map(([r,y])=>[4.58+(i===0||i===3?.094:-.094)+r*Math.cos(a),y,
    .031+(i<2?.137:-.137)+r*Math.sin(a)]))
  }
  return grid([...rings,rings[0]],color)
 }
 box(4.58,-.402,.031,.237,.023,.323,resin,.011).name='SumpBase'
 profile([[.026,-.402],[.029,-.276],[.022,-.276],[.018,-.399]],resin).name='SumpWalls'
 profile([[.029,-.282],[.032,-.28],[.032,-.273],[.03,-.27],[.021,-.27],[.019,-.273],[.022,-.281]],rim)
 for(const s of S){
  const x=4.58+s*.128
  box(x,-.34,.089,.005,.145,.016,B,.002)
  box(x+s*.012,-.411,.089,.028,.005,.019,B)
  rod([x+s*.018,-.41,.089],[x+s*.018,-.406,.089],.005,C)
 }
 box(4.58,-.266,.089,.26,.006,.016,B,.002)
 box(4.623,-.261,.089,.026,.009,.021,K,.002)
 box(4.623,-.256,.089,.013,.002,.011,B)
 // Rule-A-Matic style paddle extends to port from its hinge.
 const x=4.58,z=.051
 box(x,-.386,z,.078,.009,.044,W,.004).name='FloatFoot'
 for(const s of S){
  box(x+s*.027,-.364,z,.014,.042,.034,W,.006)
  rod([x+s*.027,-.364,z],[x+s*.039,-.364,z],.009,H)
 }
 rod([x-.026,-.364,z],[x+.026,-.364,z],.017,W)
 const paddle=box(x,-.37,-.009,.045,.022,.117,W,.007)
 paddle.rotation.x=-.124
 paddle.name='RuleFloat'
 const label=add(new T.PlaneGeometry(.038,.081),W,x,-.3598,-.016)
 label.rotation.x=-P/2-.124
 helmPrint(label,160,340,(c,text)=>{
  c.fillStyle='#fffef4';c.fillRect(0,0,160,340)
  c.translate(80,170);c.rotate(-P/2)
  text('RULE-A-MATIC',0,-28,40,306,'#162d54')
  text('SWITCH',0,14,36,235,'#162d54')
  text('FLOAT SWITCH',0,51,16,210,'#162d54')
 })
 // Estimated switched lead follows the starboard rim to the external PAR motor.
 pipe([[4.547,-.367,.059],[4.531,-.373,.102],[4.49,-.359,.158],
  [4.475,-.3,.168],[4.466,-.259,.17],[4.44,-.258,.172],[4.42,-.33,.18],
  [4.398,-.392,.159],[4.398,-.398,.02],[4.346,-.396,-.073],
  [4.266,-.381,-.089],[4.217,-.332,-.047]],.0036,'191719').name='FloatToPAR'
 for(const [x,z,r,side,name] of [[4.702,-.06,.016,1,'ShowerInlet'],[4.573,.196,.014,0,'PARPickup'],[4.645,.196,.011,0,'CondensateInlet']]){
  const p=d=>[x+side*d,name==='PARPickup'?-.32:-.301,z+(side?0:d)]
  rod(p(-.018),p(.031),r+.002,H).name=name
  rod(p(-.016),p(-.009),r+.007,'cfbf99')
  rod(p(-.019),p(-.018),r-.003,'454037')
  rod(p(.019),p(.026),r+.004,C)
 }
}
// Both motors run across the boat. Wrap the plates and lettering around each barrel.
function motorPlate(x,y,r,z,width,arc,color,words,step,ink){
 const p=(a,u,h=0)=>[x+(r+h)*Math.sin(a),y+(r+h)*Math.cos(a),u]
 grid(seq(28,t=>[p((t-.5)*arc,z-width/2),p((t-.5)*arc,z+width/2)]),color)
 const positions=[]
 for(const [i,ch] of [...words].entries())for(const stroke of (glyph[ch]||'').split(' ')){
  let last
  for(const digit of stroke){
   const n=parseInt(digit,16),u=(i-(words.length-1)/2)*3.5*step+(n%3-1)*step,v=(Math.floor(n/3)-2)*step
   if(last){
    const [a,b]=last,d=Math.hypot(u-a,v-b)||1,du=(v-b)*step*.25/d,dv=(a-u)*step*.25/d
    for(const [s,t,k] of [[a,b,1],[a,b,-1],[u,v,1],[u,v,1],[a,b,-1],[u,v,-1]])
     positions.push(...p((s+k*du)/r,z+t+k*dv,.00035))
   }
   last=[u,v]
  }
 }
 if(positions.length){
  const geometry=new T.BufferGeometry()
  geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  geometry.computeVertexNormals()
  add(geometry,ink)
 }
}
function pumpMount(x,z,w,l){
 box(x,-.408,z,w,.011,l,'c6cecd',.005)
 for(const s of S)for(const t of S){
  const a=x+s*(w/2-.014),b=z+t*(l/2-.018)
  rod([a,-.403,b],[a,-.4,b],.008,K)
  rod([a,-.4,b],[a,-.397,b],.005,C)
 }
}
{
 const x=4.874,y=-.332,head='b5d1ce',black='282528',grey='647580'
 const barrel=(a,b,r,c)=>rod([x,y,a],[x,y,b],r,c)
 // Forward bulkhead and vertical motor foot. Keep the discharge above the pump.
 box(4.96,-.305,0,.014,.217,.566,K,.003).name='SumpForwardWall'
 const finishClimateIntake=captureLayer('ClimateIntake')
 box(4.947,-.302,.006,.012,.173,.138,'eff2ee',.006).name='ACWallMount'
 box(4.929,y,.022,.034,.072,.084,head,.005).name='ACMotorFoot'
 for(const s of S)for(const t of S){
  const a=s>0?-.235:-.37,b=.006+t*.046
  rod([4.938,a,b],[4.942,a,b],.011,K)
  add(new T.CylinderGeometry(.006,.006,.006,6),C,4.936,a,b).rotation.z=P/2
 }
 barrel(-.054,.052,.051,black).name='LittleGiant3-MD-SC'
 barrel(.049,.148,.057,'332d2e')
 barrel(.148,.156,.057,black,.05)
 barrel(-.071,-.054,.054,K)
 barrel(-.126,-.071,.048,head).name='ACWaterPump'
 barrel(-.133,-.124,.049,'92b2af')
 barrel(-.149,-.133,.023,head,.039)
 barrel(-.17,-.149,.017,grey)
 for(let i=0;i<4;i++){
  const u=x+.046*Math.sin(i*P/2),v=y+.046*Math.cos(i*P/2)
  rod([u,v,-.133],[u,v,-.071],.007,head)
  rod([u,v,-.139],[u,v,-.133],.0045,C)
 }
 motorPlate(x,y,.0514,-.035,.014,1.54,'17191c','LITTLE GIANT',.0016,W)
 motorPlate(x,y,.0514,-.016,.023,1.54,'dbdcd5','3-MD-SC',.0026,B)
 motorPlate(x,y,.0514,.004,.015,1.54,'e2dfd2','581503',.002,B)
 motorPlate(x,y,.0575,.086,.034,1.14,'d9d7c4','CAUTION',.0023,R)
 // The black lead runs across the face of the white mount above the motor.
 pipe([[4.928,-.277,-.036],[4.927,-.262,-.014],[4.927,-.26,.046],
  [4.91,-.267,.119],[4.891,-.296,.154]],.005,'141719').name='ACMotorLead'
 rod([4.919,-.277,-.036],[4.942,-.277,-.036],.011,B)
 for(const z of [-.036,.046]){
  rod([4.91,-.284,z],[4.941,-.284,z],.009,K)
  rod([4.905,-.284,z],[4.911,-.284,z],.005,C)
 }
 // Axial intake and tangential discharge with a short grey street elbow.
 pipe([[4.742,y,-.211],[4.833,y,-.211],[x,y,-.197],[x,y,-.153]],.019,'303031')
 for(const u of [-.163,-.177]){
  barrel(u-.005,u+.005,.021,C)
  box(x,y+.021,u,.023,.009,.009,C,.002)
 }
 // The photograph shows the elbow on the aft side of the pump head.
 const out=x-.037
 rod([out,y,-.109],[out,-.269,-.109],.018,head)
 rod([out,-.277,-.109],[out,-.264,-.109],.021,H)
 pipe([[out,-.268,-.109],[out,-.252,-.109],[out,-.246,-.099],[out,-.246,-.078]],.017,'384149')
 rod([out,-.246,-.091],[out,-.246,-.071],.019,'384149').name='ACStreetElbow'
 for(const [a,z] of [[4.84,-.052],[4.844,-.036]])
  box(a,-.229,z,.019,.008,.008,C,.002)

 finishClimateIntake()
}
{
 const x=4.227,y=-.323,gold='d3ab58',black='312b28'
 const barrel=(a,b,r,c)=>rod([x,y,a],[x,y,b],r,c)
 const start=root.children.length
 pumpMount(x,.072,.164,.252)
 box(x,-.362,.053,.108,.083,.006,C,.003)
 box(x,-.362,.014,.103,.08,.066,'725441',.009)
 barrel(.053,.181,.049,black).name='PAR37202'
 barrel(.181,.193,.049,black).scale.x=.94
 barrel(.063,.143,.0495,gold)
 barrel(.097,.124,.05,black)
 motorPlate(x,y,.05,.08,.032,1.72,gold,'PAR',.0055,B)
 motorPlate(x,y,.0505,.11,.025,1.98,black,'37202',.003,gold)
 motorPlate(x,y,.05,.133,.018,1.74,gold,'JABSCO',.0024,B)
 for(const [a,b,r,c] of [[-.397,-.369,.058,K],[-.369,-.36,.061,C],[-.36,-.349,.056,B],[-.349,-.337,.047,'946549']])
  rod([x,a,-.017],[x,b,-.017],r,c)
 for(let i=0;i<6;i++){
  const u=x+.052*Math.cos(i*P/3),v=-.017+.052*Math.sin(i*P/3)
  rod([u,-.364,v],[u,-.352,v],.004,C)
 }
 barrel(-.055,.053,.009,brass)
 barrel(-.059,-.047,.034,'555356')
 barrel(-.061,-.059,.025,K)
 barrel(-.066,-.059,.009,C)
 rod([x+.019,y,-.054],[x,-.336,-.017],.009,C)
 // Turn the mount, head, fittings, lettering and motor together around the pad.
 rod([x+.042,-.375,-.017],[x+.084,-.375,-.017],.018,H).name='PARDischargeBarb'
 rod([x-.04,-.375,-.017],[x-.079,-.375,-.017],.017,H).name='PARSuctionBarb'
 const turn=new T.Matrix4().makeRotationY(P).setPosition(2*x,0,.144)
 for(const part of root.children.slice(start))part.applyMatrix4(turn)
 pipe([[x,y,-.046],[x,-.347,-.076],[4.265,-.39,-.108],[4.381,-.39,-.129],
  [4.427,-.35,-.15],[4.541,-.318,-.16],[4.68,-.309,-.157]],.004,B)
 // The inlet faces the container. The opposite barb discharges toward port.
 pipe([[x+.073,-.375,.161],[4.337,-.375,.161],[4.36,-.359,.19],
  [4.383,-.343,.239],[4.467,-.33,.26],[4.542,-.323,.258],
  [4.57,-.32,.242],[4.573,-.32,.219]],.014,'e0d9c7').name='SumpSuction'
 pipe([[x-.075,-.375,.161],[4.122,-.375,.161],[4.101,-.374,.13],
  [4.102,-.372,.058],[4.113,-.367,-.068],[4.154,-.369,-.136],
  [4.213,-.383,-.165],[4.243,-.387,-.232]],.014,'d5c8a8').name='PARDischargeLoop'
 for(const u of [4.13,4.143,4.306,4.319])rod([u,-.375,.161],[u+.008,-.375,.161],.0165,C)
}
// Ron-Vik 5733390. Overall 5 3/8 in high, 3 5/8 in across the ports.
{
 const x=4.405,z=-.211,y=-.298,nylon='e4eee4'
 const axis=(a,b,r,c,r2=r)=>rod([x,a,z],[x,b,z],r,c,r2)
 const top=-.272,base=top-5.375*.0254,R=3.5625*.0254/2
 box(x,-.33975,-.289,.34,.1475,.012,K,.003).name='PortSumpLining'
 const finishStrainer=captureLayer('ClimateIntake')
 box(x,-.328,-.281,.158,.063,.006,'443f3d',.002).name='RonVikWallPlate'
 const bowl=axis(base,-.318,.038,'99bec3',.043)
 bowl.name='RonVikBowl'
 bowl.material=bowl.material.clone()
 Object.assign(bowl.material,{transparent:true,opacity:.32,depthWrite:false,roughness:.18,side:T.FrontSide})
 axis(base,base+.005,.038,'819899')
 axis(base+.007,-.313,.019,'667477').name='RonVikScreen'
 for(let i=0;i<32;i++){
  const a=i*P/16,u=x+.019*Math.cos(a),v=z+.019*Math.sin(a)
  rod([u,base+.007,v],[u,-.316,v],.00064,C)
 }
 for(let i=0;i<15;i++)axis(base+.008+i*.005,base+.009+i*.005,.0197,C)
 axis(-.329,-.321,R,'b2c6c5')
 axis(-.321,-.318,.043,K)
 axis(-.318,-.303,R,nylon)
 axis(-.303,top,.038,nylon,.034).name='RonVikHead'
 rod([x-.0460375,y,z],[x+.0460375,y,z],.021,nylon)
 for(const s of S){
  const p=d=>[x+s*d,y,z]
  rod(p(.045),p(.072),.016,H)
  // Cantilever the collar from the port lining, leaving the bowl free below.
  box(x+s*.052,-.332,-.271,.006,.015,.027,'443f3d')
  for(const y of [-.349,-.308]){
   rod([x+s*.067,y,-.281],[x+s*.067,y,-.275],.007,C)
   add(new T.CylinderGeometry(.0045,.0045,.005,6),K,x+s*.067,y,-.274).rotation.x=P/2
  }
  const end=s<0?4.25:4.742
  pipe([p(.066),p(.098),[x+s*.135,-.33,z],[end,-.332,z]],.017,'222932')
  for(const d of [.07,.084]){
   rod(p(d),p(d+.008),.0195,C)
   box(x+s*(d+.004),y+.019,z,.009,.007,.017,C,.002)
  }
  box(x+s*.052,-.333,z,.004,.013,.097,'443f3d')
  box(x,-.333,z+s*.049,.108,.013,.004,'443f3d')
 }
 finishStrainer()
}
// Lift the mounted assemblies as a set. Preserve world coordinates for
// the hose paths used by the viewer, with the valve stems still on the hull.
for(const m of root.children.slice(sumpStart)){
 const path=m.geometry?.parameters?.path
 if(path?.isCatmullRomCurve3){
  m.geometry.translate(0,sumpLift,0)
  for(const p of path.points)p.y+=sumpLift
  path.updateArcLengths()
 }else m.position.y+=sumpLift
}
// Each skin fitting is centered on the vertical valve. Tilt its seat to
// the local bottom tangent in both axes and recess the screen inside the lip.
function skinIntake(name,x,z){
 const keel=u=>hull(u)[0][1], slope=.265/.922, bottom=keel(x)+Math.abs(z)*slope
 const n=V((keel(x+.01)-keel(x-.01))/.02,-1,Math.sign(z)*slope).normalize()
 const u=V(1,n.x,0).normalize(),v=V().crossVectors(n,u)
 const pt=(d,a=0,b=0)=>V(x,bottom,z).addScaledVector(n,d).addScaledVector(u,a).addScaledVector(v,b).toArray()
 const metal='b58c56'
 rod(pt(-.006),pt(.006),.046,metal).name=name+'ThroughHull'
 rod(pt(.006),pt(.007),.029,'090f14').name=name+'Mouth'
 const ring=add(new T.TorusGeometry(.032,.004,8,40),metal,...pt(.007))
 ring.quaternion.setFromUnitVectors(V(0,0,1),n)
 for(let k=-2;k<=2;k++){
  const b=k*.009,a=Math.sqrt(.031**2-b*b)
  rod(pt(.008,-a,b),pt(.008,a,b),.00165,'997345')
 }
 for(let k=0;k<4;k++){
  const a=.04*Math.cos(k*P/2),b=.04*Math.sin(k*P/2)
  rod(pt(.006,a,b),pt(.007,a,b),.0026,'725332')
 }
 return bottom
}
// Bronze inline valves. Handles start across the vertical waterway.
function ballValve(id,x,z,bottom,y,connected){
 const start=root.children.length
 const bronze='a58b66',gold='b59a6c',steel='a4a5a3',yellow='efbc27'
 const stem=(a,b,r,c,r2=r)=>rod([x,y+a,z],[x,y+b,z],r,c,r2)
 const hex=(a,b,r,c)=>add(new T.CylinderGeometry(r,r,b-a,6),c,x,y+(a+b)/2,z)
 stem(bottom-y,-.032,.015,gold)
 hex(-.052,-.044,.024,bronze)
 stem(-.042,-.033,.022,'886041')
 stem(-.033,.011,.021,bronze,.023).name=id+'ValveBody'
 hex(.009,.034,.024,bronze)
 stem(.034,.044,.015,'ccb58b')
 for(let i=0;i<4;i++)stem(.034+i*.002,.035+i*.002,.0156,gold)
 hex(.043,.051,.019,gold).name=id==='Unused'?'UnusedStarboardSeacock':id+'Adapter'
 if(connected){
  stem(.051,.067,.013,bronze)
  stem(.061,.105,.017,'dedbd0')
  for(const [a,sign] of [[.065,1],[.084,-1]]){
   stem(a,a+.011,.0183,C)
   box(x+sign*.007,y+a+.005,z+.016,.017,.009,.008,steel,.002)
   rod([x-.012,y+a+.005,z+.019],[x+.012,y+a+.005,z+.019],.0035,C)
   for(let j=-3;j<=3;j++){
    const u=sign*(1.3+j*.18)
    const slot=box(x+.0183*Math.sin(u),y+a+.005,z+.0183*Math.cos(u),.0012,.007,.0006,F)
    slot.rotation.y=u;slot.rotateZ(-.28)
   }
  }
 }else{
  stem(.051,.052,.013,B)
  add(new T.TorusGeometry(.013,.0015,6,24),gold,x,y+.052,z).rotation.x=P/2
 }
 const boss=(a,b,r,c)=>rod([x,y,z+a],[x,y,z+b],r,c)
 boss(.012,.028,.014,bronze)
 boss(.028,.043,.006,'786349')
 const pivot=z+.034
 movable(id+'BallValve',[x,y,pivot],'rz',-P/2,()=>{
  box(x-.014,y,pivot,.05,.017,.004,steel,.002)
  box(x-.028,y,pivot,.018,.019,.004,steel,.001).rotation.y=.35
  box(x-.073,y,pivot+.003,.084,.021,.008,yellow,.003,id+'Grip')
  const badge=add(new T.PlaneGeometry(.076,.016),yellow,x-.073,y,pivot+.0072,id+'Mark')
  helmPrint(badge,256,54,(c,text)=>{
   c.fillStyle='#efbc27';c.fillRect(0,0,256,54)
   c.fillStyle='#362d1b';c.font='italic bold 42px Georgia, serif';c.fillText('Apollo',99,29)
   text('ON',214,13,15,40,'#362d1b');text('OFF',214,41,15,40,'#362d1b')
  })
 })
 const a=openings.at(-1)
 a.valve=true
 boss(.036,.038,.011,C)
 add(new T.CylinderGeometry(.009,.009,.005,6),steel,x,y,z+.0405).rotation.x=P/2
 boss(.043,.044,.005,'82694f')
 for(const part of root.children.slice(start))if(part.isMesh)part.userData.valveHandle=a.g.name
}
for(let z of [-.212,.171]){
 const finishValve=captureLayer(z<0?'ClimateIntake':'SpareValve')
 const id=z<0?'AC':'Unused',bottom=skinIntake(id,4.058,z)
 ballValve(id,4.058,z,bottom,-.352+sumpLift,z<0)
 finishValve()
}
const finishIntakeHose=captureLayer('ClimateIntake')
pipe([[4.058,-.252,-.212],[4.058,-.232,-.212],[4.083,-.219,-.212],[4.138,-.239,-.212],[4.181,-.31,-.212],[4.209,-.332,-.211],[4.26,-.332,-.211]].map(([x,y,z])=>[x,y+sumpLift,z]),.017,'dedbd0')
finishIntakeHose()
group('Fresh water • 45 US gal')
const tl=33*inch,tw=22.5*inch
const tankX=2.978,tankAft=tankX-tl/2,tankFore=tankX+tl/2
box(tankX,tankTop-th/2,0,tl,th,tw,'eee5ca',.018,'Freshwater 33 x 22.5 x 15.5 in')
bilgePly('WaterTankPlywood',2.49,3.924,waterDeck,.346)
for(let x of [tankX-.23,tankX+.24]){
 box(x,tankTop+.003,0,.022,.006,tw,B)
 for(let s of S)box(x,tankTop-th/2,s*(tw/2+.0025),.022,th,.005,B)
}
rod([tankX+.039,tankTop-.001,0],[tankX+.039,tankTop+.006,0],.081,B)
rod([tankX+.039,tankTop+.006,0],[tankX+.039,tankTop+.009,0],.072,C)
// Forward service bay, transverse diaphragm pump on a plywood pad.
{
 const x=tankFore+.241,y=-.302,blue='214689'
 const pumpLift=waterDeck+.373
 const pumpStart=root.children.length
 for(const s of S)for(const z of [-.075,.059]){
  const u=x+s*.052
  box(u,-.36,z,.04,.026,.035,B,.006)
  rod([u,-.35,z],[u,-.342,z],.008,C)
 }
 box(x,-.346,0,.107,.016,.178,K,.005)
 const motor=(a,b,r,c)=>rod([x,y,a],[x,y,b],r,c)
 motor(-.146,-.133,.027,K)
 motor(-.134,.009,.044,B).name='ShurfloMotor'
 motor(-.111,-.018,.0448,blue)
 motor(-.098,-.024,.0453,'e1d9bd')
 for(const z of [-.086,-.079,-.042,-.038])motor(z,z+.001,.0456,blue)
 // Wrap the pump wordmark around the motor barrel.
 for(const [i,ch] of [...'SHURFLO'].entries())for(const stroke of glyph[ch].split(' ')){
  let prev
  for(const digit of stroke){
   const n=parseInt(digit,16),angle=((i-3)*.009+(n%3-1)*.003)/.0455
   const point=[x+.0455*Math.sin(angle),y+.0455*Math.cos(angle),-.061+(Math.floor(n/3)-2)*.003]
   if(prev)rod(prev,point,.00075,blue)
   prev=point
  }
 }
 motor(.008,.027,.048,K)
 motor(.026,.076,.047,B)
 for(const s of S)for(const t of S){
  const u=x+s*.031,v=y+t*.029
  rod([u,v,.017],[u,v,.069],.015,B)
  rod([u,v,.069],[u,v,.073],.005,C)
 }
 box(x,y,.086,.078,.064,.03,K,.008)
 for(const s of S){
  rod([x+s*.035,y,.048],[x+s*.073,y,.048],.018,K)
  rod([x+s*.071,y,.048],[x+s*.094,y,.048],.015,H)
 }
 rod([tankFore-.005,y,.048],[tankFore+.03,y,.048],.022,W)
 rod([tankFore+.022,y,.048],[x-.088,y,.048],.012,B).name='PumpSuction'
 for(const u of [tankFore+.039,x-.105]){
  rod([u,y,.048],[u+.01,y,.048],.014,C)
  box(u+.005,y+.014,.048,.008,.005,.015,C)
 }
 rod([x+.094,y,.048],[x+.126,y,.048],.013,brass).name='PumpPressureOutlet'
 pipe([[x+.124,y+pumpLift,.048],[x+.16,y+pumpLift,.047],[x+.2,-.29+pumpLift,.082],[x+.22,-.148,.148],[x+.22,-.113,.19],[x+.22,-.113,.32]],.011,'418cb7').name='HousePressureLine'
 for(const s of S)pipe([[x+s*.021,y,.095],[x+s*.025,y,.119],[x-.06,y,.109],[x-.076,y-.026*s,.014],[x-.076,y-.012*s,-.18],[x-.076,y-.012*s,-.227],[x-.06,-.236,-.325]],.0026,s<0?R:B)
 // Keep the motor accessible on the starboard side of the opening.
 for(const m of root.children.slice(pumpStart)){
  m.position.z+=.143
  if(m.name!=='HousePressureLine')m.position.y+=pumpLift
 }
 for(const v of [-.05,-.311]){
  const r=v<-.2?.023:.014
  rod([tankFore,v,-.115],[tankFore+.025,v,-.115],r+.005,H)
  for(const d of [.028,.041])rod([tankFore+d,v,-.115],[tankFore+d+.007,v,-.115],r+.002,C)
 }
}
group('Fuel • forward of motors')
// Nominal rectangular capacity, ignoring wall thickness and small corner radii.
box((fuelFore+fuelAft)/2,bedY-bedThickness/2,0,fuelLength,bedThickness,2*fuelWidth+fuelGap,'504942',.003,'FuelTankPlatform')
const fillX=fuelAft+.067, crossoverX=fuelFore-.047
for(let s of S){
 const xCenter=(fuelAft+fuelFore)/2,length=fuelLength
 box(xCenter,.451-fuelHeight/2,s*(fuelGap+fuelWidth)/2,length,fuelHeight,fuelWidth,C,.016,s<0?'PortFuelTank':'StarboardFuelTank')
 for(let z of [.25,1.046])box(xCenter,.456,z*s,length,.014,.057,K).name=(s<0?'Port':'Starboard')+'Strap'+Math.round(z*1000)
 const sender=s*.749
 rod([fillX,.45,sender],[fillX,.458,sender],.034,C).name=(s<0?'Port':'Starboard')+'Sender'
 rod([fillX,.457,sender],[fillX,.476,sender],.008,brass)
 for(let j=0;j<5;j++){
  const x=fillX+.026*Math.cos(j*2*P/5),z=sender+.026*Math.sin(j*2*P/5)
  rod([x,.457,z],[x,.461,z],.004,K)
 }

}
// Bed each vent against the local navy hull surface. Distances are signed
// along the outward normal, so only the trim and cap stand outside the shell.
function portVent(name,x){
 const y=railAt(x)-.133
 const skin=boat.children[0].children.filter(m=>m.geometry.type==='BufferGeometry')
 const hit=new T.Raycaster(V(x,y,0),V(0,0,-1)).intersectObjects(skin,false)[0]
 const n=hit.face.normal.clone()
 if(n.z>0)n.negate()
 const at=d=>hit.point.clone().addScaledVector(n,d).toArray()
 rod(at(-.065),at(-.002),.012,brass).name=name+'Tail'
 rod(at(-.004),at(.003),.019,B)
 rod(at(.003),at(.007),.017,C)
 rod(at(.007),at(.021),.011,K)
 rod(at(.021),at(.025),.015,C,.013).name=name+'Cap'
 return at
}
function tankVent(name,points,color,hasOutlet=true){
 const hose=pipe(points,.011,color)
 hose.name=name+'Hose'
 const curve=hose.geometry.parameters.path,length=curve.getLength()
 for(const d of hasOutlet?[.019,.034,length-.034,length-.019]:[.019,.034])
  rod(...[-.004,.004].map(k=>curve.getPointAt((d+k)/length).toArray()),.013,C)
}
// Two separate port topside vents. The forward one crosses just ahead
// of the starboard fill hose below the forward cockpit hatch frame.
for(const side of S){
 const cross=side>0,name=(cross?'Starboard':'Port')+'FuelVent'
 const at=portVent(name,cross?1.658:1.557)
 const x=cross?1.638:1.51,z=cross?.823:-1.125
 rod([x,.446,z],[x,.461,z],.021,brass).name=name+'Boss'
 rod([x,.46,z],[x,.48,z],.012,brass)
 const run=cross?[[x,.488,.782],[1.708,.49,.726],[1.742,.492,.598],
  [1.742,.493,.365],[1.742,.494,0],[1.742,.495,-.65],[1.742,.496,-1.16],
  [1.742,.496,-1.354],[1.737,.497,-1.427],[1.698,.532,-1.484],[1.662,.621,-1.513]]:
  [[x,.471,-1.17],[x,.472,-1.257],[x,.475,-1.356],
   [1.525,.498,-1.444],[1.551,.616,-1.506]]
 tankVent(name,[[x,.451,z],[x,.466,z],...run,at(-.091),at(-.029)],'43525a')
}
group('Hatches • cockpit frame')
for(let x of [1.198,1.792])box(x,.559,0,.042,.067,2.81,C)
for(let z of [-1.391,0,1.391])box(.97,.544,z,1.65,.07,.043,C)
box(.147,.544,0,.042,.067,2.81,C)
group('Fire bottle')
rod([.113,.36,-.078],[.113,.36,.393],.072,R)
for(let z of [.009,.285])rod([.113,.36,z],[.113,.36,z+.03],.074,C)
rod([.113,.36,-.079],[.113,.36,-.139],.07,R,.017)
// External common tangents in the transverse plane. Each row is a V-section
// with its narrow edge seated in the groove. Pulley order is counterclockwise.
function vBelt(id,x,z,wheels){
 const normals=wheels.map(([d,y,r],i)=>{
  const [a,b,c]=wheels[(i+1)%wheels.length]
  return Math.atan2(b-y,a-d)-Math.acos((r-c)/Math.hypot(a-d,b-y))
 })
 const rows=[]
 wheels.forEach(([d,y,r],i)=>{
  const start=normals.at(i-1),wrap=(normals[i]-start+2*P)%(2*P)
  const n=Math.ceil(wrap*16)
  for(let j=0;j<=n;j++){
   const a=start+wrap*j/n
   rows.push([[-.004,-.003],[-.0065,.005],[.0065,.005],[.004,-.003],[-.004,-.003]]
    .map(([dx,h])=>[x+dx,y+(r+h)*Math.sin(a),z+d+(r+h)*Math.cos(a)]))
  }
 })
 grid([...rows,rows[0]],'151519').name=id
}
function accessories(s,z){
 const id=s<0?'Port':'Starboard', black='11151b',cast='82898b'
 const crank=[0,-.06,.081],water=[0,.115,.069],alt=[-.268,-.048,.033],pump=[-.246,.159,.075]
 const shaft=([d,y],x,end,r,c,r2=r)=>rod([x,y,z+d],[end,y,z+d],r,c,r2)
 const inner=1.055,outer=1.079
 function sheave(p,x){
  const r=p[2]
  shaft(p,x-.011,x-.005,r+.002,K,r-.003)
  shaft(p,x-.005,x+.005,r-.003,black)
  shaft(p,x+.005,x+.011,r-.003,K,r+.002)
 }
 for(const p of [crank,water]){
  shaft(p,.96,1.017,p[2]*.93,K)
  shaft(p,1.017,1.045,p[2]*.69,black,p[2])
  sheave(p,inner)
  if(s>0){shaft(p,1.065,1.069,p[2]-.008,black);sheave(p,outer)}
  const face=(s>0?outer:inner)+.011
  shaft(p,face,face+.004,p[2]*.79,B)
  shaft(p,face+.004,face+.013,.018,F)
  for(let j=0;j<4;j++)shaft([.034*Math.cos(j*P/2),p[1]+.034*Math.sin(j*P/2)],face+.004,face+.011,.007,C)
 }
 // Low alternator with two cast end bells, winding vents and stamped fan.
 const [d,y]=alt
 box(.966,-.097,z-.224,.036,.043,.108,K,.006)
 rod([1.017,.082,z-.14],[1.017,y+.056,z+d],.011,F)
 shaft(alt,.907,1.016,.065,'523727').name=id+'Alternator'
 shaft(alt,.896,.91,.052,cast,.068)
 shaft(alt,.946,.965,.068,K)
 shaft(alt,1.014,1.022,.069,cast,.05)
 shaft(alt,1.022,1.045,.021,F)
 shaft(alt,1.024,1.027,.058,F)
 for(let j=0;j<16;j++){
  const a=j*P/8,rad=(x,r,l,h,w,c)=>box(x,y+r*Math.cos(a),z+d+r*Math.sin(a),l,h,w,c).rotation.x=a
  rad(.962,.065,.106,.008,.014,cast)
  rad(1.034,.042,.014,.032,.003,C)
 }
 sheave(alt,inner)
 shaft(alt,1.066,1.08,.012,C)
 vBelt(id+'AlternatorBelt',inner,z,[crank,water,alt])
 if(s<0)return
 // Only the starboard engine drives the transom assist.
 const [u,h]=pump
 shaft(pump,.911,1.016,.069,black).name='StarboardSteeringPump'
 shaft(pump,1.016,1.068,.032,K)
 box(.956,h+.043,z+u,.087,.087,.096,black,.018)
 rod([.956,h+.084,z+u],[.956,h+.115,z+u],.022,K)
 rod([.956,h+.11,z+u],[.956,h+.124,z+u],.029,B)
 rod([1.013,.108,z-.15],[1.013,h,z+u],.017,K)
 shaft(pump,1.049,1.069,.042,B,.074)
 sheave(pump,outer)
 shaft(pump,1.09,1.094,.06,black)
 shaft(pump,1.094,1.104,.017,F)
 vBelt(id+'SteeringBelt',outer,z,[crank,water,pump])
}
function motorBadge(id,z){
 const plate=add(new T.PlaneGeometry(.248,.214),B,.607,.413,z,id+'FlameCoverBadge')
 plate.rotation.order='YXZ';plate.rotation.x=-P/2;plate.rotation.y=P/2
 helmPrint(plate,580,500,(c,text)=>{
  c.fillStyle='#10151b';c.fillRect(0,0,580,500)
  c.strokeStyle='#b9bfc2';c.lineWidth=5;c.strokeRect(6,6,568,488)
  for(const [y,h,color] of [[60,9,'#b4b9be'],[75,18,'#dd392a'],[207,17,'#dd392a'],[230,6,'#b4b9be']]){
   c.fillStyle=color;c.fillRect(12,y,556,h)
  }
  c.save();c.transform(1,0,-.19,1,29,0);text('MERCRUISER',290,152,82,515);c.restore()
  text('5.7 L',290,317,134,490);text('350   •   V8',290,432,49,480,'#c1c9cd')
 })
}
// Adjustable two-lug isolator and ribbed block bracket. Rear flywheel
// ears bolt to the inner transom plate, independent of the stringers.
function engineMount(s,t,z){
 const id=(s<0?'Port':'Starboard')+(t===s?'Outer':'Inner')
 const x=.798,d=t===s?outerAxis:innerAxis,u=s*d,base=engineBedY
 const paint='252b31',rubber='13171b',zinc='a69e8a'
 const vertical=(x,z,a,b,r,c,n=24,name='')=>add(new T.CylinderGeometry(r,r,b-a,n),c,x,(a+b)/2,z,name)
 const stud=(a,b,r,c,n,name)=>vertical(x,u,base+a,base+b,r,c,n,name)
 // Rounded flange with through fasteners at either end.
 box(x,base+.006,u,.152,.012,.064,paint,.005,id+'MountFoot')
 for(const dir of S){
  const a=x+.057*dir
  vertical(a,u,base+.012,base+.015,.012,F)
  vertical(a,u,base+.015,base+.023,.009,zinc,6)
 }
 stud(.009,.048,.033,paint)
 stud(.046,.054,.029,rubber,32,id+'MountIsolator')
 stud(.054,.057,.021,zinc)
 const profile=[new T.Vector2(.0085,.057)]
 for(let i=0;i<30;i++){
  const h=.058+i*.00265
  profile.push(new T.Vector2(.0094,h),new T.Vector2(.0085,h+.0014))
 }
 profile.push(new T.Vector2(.0085,.138),new T.Vector2(0,.138))
 add(new T.LatheGeometry(profile,16),zinc,x,base,u,id+'MountStud')
 stud(.08,.094,.016,zinc,6,id+'Adjuster')
 stud(.094,.097,.02,C)
 // Block flange, horizontal bearing pad and two triangular webs.
 const lateral=(r)=>z+t*r
 box(x,base+.066,lateral(.206),.104,.094,.02,K,.006,id+'BlockFlange')
 box(x,base+.104,(lateral(.207)+u)/2,.074,.014,Math.abs(u-z)-.207+.029,paint,.005,id+'BearingPad')
 for(const dir of S){
  const a=x+.027*dir
  const web=new T.Shape()
  web.moveTo(0,0);web.lineTo(.011,0);web.lineTo(Math.abs(u-z)-.218,.066);web.lineTo(0,.066);web.closePath()
  const g=new T.ExtrudeGeometry(web,{depth:.009,bevelSize:.0015,bevelThickness:.001,bevelSegments:2})
  add(g,paint,a-t*.0045,base+.032,lateral(.214)).rotation.y=-t*P/2
  rod([x+dir*.042,base+.085,lateral(.214)],[x+dir*.042,base+.085,lateral(.225)],.007,F)
 }
 stud(.111,.114,.02,C)
 stud(.114,.128,.016,zinc,6)
 // The inner plate's horizontal ledge supports a bushed flywheel ear.
 const rx=.116,rz=lateral(.128)
 box(.031,.074,lateral(.092),.033,.083,.112,paint,.006)
 box(.081,.063,rz,.123,.023,.062,paint,.006,id+'TransomShelf')
 box(.158,.111,lateral(.119),.094,.033,.066,K,.009,id+'FlywheelEar')
 const rear=(a,b,r,c,n,name)=>vertical(rx,rz,a,b,r,c,n,name)
 rear(.0745,.083,.025,F)
 rear(.083,.095,.023,rubber,24,id+'RearMount')
 rear(.094,.13,.029,paint)
 rear(.13,.134,.022,rubber)
 rear(.134,.138,.019,C)
 rear(.138,.152,.013,zinc,6)
}

// Cooling-water drain bosses, brass shoulders and chamfered hex heads.
function coolingDrain(name,seat,axis){
 const at=d=>seat.clone().addScaledVector(axis,d)
 rod(at(-.004).toArray(),at(.008).toArray(),.018,K,.015).name=name+'Boss'
 const nut=(r,h,d,c)=>{const m=add(new T.CylinderGeometry(r,r,h,6),c,...at(d).toArray());m.quaternion.setFromUnitVectors(V(0,1,0),axis);return m}
 nut(.015,.006,.01,brass).name=name+'Bushing'
 rod(at(.013).toArray(),at(.016).toArray(),.009,'855722')
 for(const d of [.0135,.015])rod(at(d).toArray(),at(d+.0007).toArray(),.0096,brass)
 // Rounded cast thumb wings on a turned stem, with the hex adapter left fixed.
 const head=rod(at(.0155).toArray(),at(.025).toArray(),.0067,brass,.0062)
 head.name=name
 const ears=new T.Shape()
 ears.moveTo(-.015,.0038)
 ears.quadraticCurveTo(-.017,-.0047,-.01,-.0047)
 ears.lineTo(.01,-.0047)
 ears.quadraticCurveTo(.017,-.0047,.015,.0038)
 ears.lineTo(.014,.0043)
 ears.quadraticCurveTo(0,.0026,-.015,.0038)
 const wings=new T.ExtrudeGeometry(ears,{depth:.0036,bevelThickness:.0006,bevelSize:.0006,bevelSegments:2,curveSegments:6})
 wings.translate(0,0,-.0018)
 const thumb=add(wings,brass,...at(.021).toArray(),name+'Wings')
 thumb.quaternion.setFromUnitVectors(V(0,1,0),axis)
 thumb.rotateY(axis.y?-.26:.32)
}
for(let s of S){
let z=.713*s
group((s<0?'Port':'Starboard')+' • MerCruiser 350 V8')
box(.618,.005,z,.719,.391,.402,B,.042)
rod([.128,.024,z],[.336,.024,z],.179,K)
// Both blocks face forward. The spin-on mount is port of each crankshaft.
{
 const oil=(a,b,r,c)=>rod([.386,a,z-.164],[.386,b,z-.164],r,c)
 oil(-.204,-.169,.052,F)
 oil(-.209,-.203,.044,B)
 oil(-.216,-.209,.049,C)
 oil(-.308,-.216,.047,'202936').name=(s<0?'Port':'Starboard')+'OilFilter'
 oil(-.229,-.221,.0476,R)
 oil(-.264,-.232,.0476,'eeece2')
 oil(-.271,-.266,.0476,'366799')
 for(let j=0;j<14;j++){
  const a=j*P/7,x=.386+.046*Math.sin(a),u=z-.164+.046*Math.cos(a)
  rod([x,-.307,u],[x,-.282,u],.0025,K)
 }
 oil(-.312,-.308,.044,K)
 oil(-.314,-.312,.036,B)
}
for(let t of S){
let u=z+t*.171,v=z+t*.316
box(.615,.134,u,.639,.213,.174,K,.02).rotation.x=t*.6
box(.612,.265,u,.559,.091,.142,B,.03)
box(.612,.228,u,.582,.014,.158,F,.006)
for(let j=-2;j<=2;j++)rod([.376,.31,u+.018*j],[.842,.31,u+.018*j],.004,K)
for(let x of [.42,.54,.68,.8])rod([x,.304,u],[x,.319,u],.008,C)
if(t>0)rod([.849,.304,u],[.849,.334,u],.028,K)
const drainId=(s<0?'Port':'Starboard')+'Engine'+(t<0?'Port':'Starboard')
coolingDrain(drainId+'BlockDrain',V(.558,-.098,z+t*.201),V(0,0,t))
coolingDrain(drainId+'ManifoldDrain',V(.612,.053,v),V(0,-1,0))
box(.605,.124,v,.587,.142,.124,B,.03)
// Cast manifold, rectangular riser joint, elbow and clamped wet exhaust.
for(let x of [.38,.515,.69,.829]){
 box(x,.139,v,.026,.117,.132,K,.01)
 rod([x,.147,v+.065*t],[x,.147,v+.072*t],.009,F)
}
for(let [y,h,w,c] of [[.214,.07,.117,B],[.25,.014,.148,K],[.261,.008,.145,F],[.273,.016,.148,K]])
 box(.605,y,v,w,h,w,c,.004)
for(let dx of S)for(let dz of S)rod([.605+.058*dx,.279,v+.058*dz],[.605+.058*dx,.29,v+.058*dz],.008,C)
pipe([[.605,.275,v],[.599,.322,v],[.55,.353,v],[.473,.353,v]],.059,B)
rod([.482,.353,v],[.299,.353,v],.062,'16191e')
for(let x of [.315,.339,.432,.456])rod([x,.353,v],[x+.012,.353,v],.064,C)
for(let j=0;j<4;j++){let x=.401+.128*j;pipe([[.308,.317,z+j*.012*t],[.36,.355+j*.008,u],[x,.305,u+t*.085],[x,.144,u+t*.092]],.006,'484954');rod([x,.315,u-.052*t],[x,.327,u-.052*t],.009,C)}
engineMount(s,t,z)
}
rod([.312,.211,z],[.312,.335,z],.07,B)
box(.62,.221,z,.449,.08,.224,K,.02)
box(.619,.283,z,.168,.082,.155,F,.01)
rod([.619,.323,z],[.619,.357,z],.121,'888989')
for(let i=0;i<4;i++)rod([.619,.323+i*.008,z],[.619,.326+i*.008,z],.123,K)
box(.607,.374,z,.282,.056,.255,B,.023);box(.607,.404,z,.265,.006,.237,C);box(.607,.409,z,.253,.005,.228,K)
motorBadge(s<0?'Port':'Starboard',z)
accessories(s,z)
// Steering arm on each transom shield, shared assist shown on starboard.
rod([.065,.162,z],[.065,.238,z],.021,K)
rod([.065,.232,z],[.147,.232,z],.015,B)
if(s>0){
 rod([.147,.238,z-.22],[.147,.238,z-.025],.028,K)
 rod([.147,.238,z-.025],[.147,.238,z+.174],.012,C)
 box(.147,.248,z+.194,.061,.061,.099,B,.009,'SteeringValve')
 for(const d of [.169,.219])rod([.147,.273,z+d],[.147,.294,z+d],.009,C)
}
group((s<0?'Port':'Starboard')+' • Alpha One Gen I')
// Alpha One Gen I. X points forward. Profiles are visual estimates based on the Gen I side and three-quarter photos.
let enamel='11161c', iron='242a31',steel='879298',mid=-.645
function plate(y,stations,c){
 let rim=stations.map(([x,r])=>[x,y,z+r]).concat(stations.slice().reverse().map(([x,r])=>[x,y,z-r]))
 face(rim,c);face(rim.map(([x,y,u])=>[x,y-.012,u]),c)
 grid([...rim,rim[0]].map(([x,y,u])=>[[x,y,u],[x,y-.012,u]]),c)
}
function casting(st,c){
 grid(st.map(([y,fore,aft,w])=>seq(32,t=>{
 let a=2*P*t,k=Math.cos(a),b=Math.sin(a)
 return [(fore+aft)/2+(fore-aft)*Math.sign(k)*Math.pow(Math.abs(k),.66)/2,y,z+w*Math.sign(b)*Math.pow(Math.abs(b),.76)]
 })),c)
}
// Gen I transom assembly. Cast outlines in the YZ plane, measured aft from the shield.
const leg=s<0?'Port':'Starboard'
function flange(name,x,depth,outline,hole,color){
 const profile=half=>half.concat(half.slice().reverse().map(([w,y])=>[-w,y])).map(([w,y])=>new T.Vector2(w,y))
 const shape=new T.Shape(profile(outline))
 if(hole)shape.holes.push(new T.Path(profile(hole)))
 const geom=new T.ExtrudeGeometry(shape,{depth,bevelSegments:2,bevelSize:.002,bevelThickness:.002}).rotateY(-P/2)
 return add(geom,color,x,0,z,leg+name)
}
const shieldEdge=[[.042,.082],[.066,.067],[.077,.033],[.126,-.004],[.144,-.046],[.151,-.185],[.137,-.264],[.093,-.306],[.042,-.328]]
flange('Shield',.006,.022,shieldEdge,null,'090d12')
flange('GimbalHousing',-.016,.036,shieldEdge.map(([w,y])=>[w-.006,y*.97]),null,iron)
const rakeCount=root.children.length
for(const t of S){
 for(const [w,y] of [[.051,.045],[.12,-.047],[.127,-.18],[.109,-.254]]){
  const x=-.05-sternRake*(y+.132)
  rod([x,y,z+t*w],[x-.011,y,z+t*w],.009,steel)
 }
 // Raised swept cheeks and bearing seat
 mould([[-.07,-.013],[-.094,-.042],[-.089,-.164],[-.055,-.258],[-.019,-.26],[-.056,-.022]],z+t*.113-.013,z+t*.113+.013,enamel)
}
rod([-.04,-.068,z],[-.103,-.068,z],.102,enamel,.09)
rod([-.021,-.231,z],[-.104,-.231,z],.066,enamel)
box(-.095,.054,z,.108,.053,.087,iron,.012)
box(-.069,-.31,z,.119,.03,.079,iron,.012)
rod([-.126,-.336,z],[-.126,-.266,z],.018,steel)
rod([-.126,.015,z],[-.126,.096,z],.021,steel)
box(-.126,.091,z,.029,.023,.029,enamel,.002)
// Open steering yoke around both bellows, with upper clamp and lower swivel.
flange('GimbalRing',-.103,.051,[[.055,.028],[.09,.009],[.129,-.045],[.134,-.088],[.118,-.171],[.11,-.262],[.081,-.291],[.039,-.302]],
 [[.037,.002],[.071,-.022],[.092,-.058],[.088,-.117],[.07,-.211],[.053,-.256],[.029,-.268]],enamel)
box(-.137,.017,z,.059,.033,.113,iron,.006)
box(-.167,.017,z,.002,.031,.003,'06070a')
for(const t of S){
 rod([-.165,.017,z+t*.037],[-.176,.017,z+t*.037],.009,steel)
 rod([-.087,-.295,z+t*.091],[-.087,-.295,z+t*.116],.037,enamel)
 box(-.114,-.263,z+t*.093,.062,.066,.031,enamel,.01)
}
flange('BellHousing',-.202,.034,[[.055,.023],[.091,-.011],[.104,-.072],[.096,-.146],[.074,-.23],[.051,-.268]],null,iron)
rod([-.205,-.068,z],[-.086,-.068,z],.078,enamel)
for(let j=0;j<7;j++){
 let x=-.102-.015*j
 rod([x,-.068,z],[x-.009,-.068,z],.086,iron)
 rod([x,-.231,z],[x-.009,-.231,z],.051,iron)
}
rod([-.22,-.231,z],[-.085,-.231,z],.045,enamel)
for(let t of S){
 let side=z+t*.094
 mould([[-.135,-.052],[-.209,-.012],[-.217,-.144],[-.146,-.111]],side-.009,side+.009,enamel)
 rod([-.137,-.079,side],[-.137,-.079,z+t*.14],.046,iron)
 rod([-.137,-.079,z+t*.14],[-.137,-.079,z+t*.152],.035,enamel)
 for(let dx of [-.025,.025])rod([-.137+dx,-.079,z+t*.151],[-.137+dx,-.079,z+t*.155],.004,C)
 for(const [y,w] of [[-.019,.077],[-.107,.086],[-.209,.066]]){
  const u=z+t*w
  rod([-.222,y,u],[-.25,y,u],.018,enamel,.015)
  rod([-.25,y,u],[-.253,y,u],.012,steel)
  const nut=add(new T.CylinderGeometry(.010,.010,.01,6),steel,-.258,y,u)
  nut.rotation.z=P/2
  rod([-.261,y,u],[-.268,y,u],.005,C)
 }
}
// Cast upper shoulder, narrow cap lip, joint line and recessed lower neck.
const tower=[[.032,-.242,-.394,.075],[.015,-.236,-.398,.077],[-.077,-.226,-.401,.081],[-.119,-.221,-.406,.086],[-.169,-.213,-.41,.087],[-.176,-.208,-.416,.092],[-.181,-.207,-.417,.092],[-.185,-.21,-.408,.081],[-.235,-.178,-.411,.078],[-.264,-.174,-.43,.079],[-.282,-.173,-.475,.076],[-.318,-.168,-.701,.058],[-.364,-.164,-.727,.072],[-.392,-.168,-.73,.084]]
casting(tower,enamel)
casting([[.034,-.24,-.396,.076],[.029,-.24,-.396,.076]],'485058')
box(-.318,.042,z,.157,.019,.153,enamel,.009,leg+'GearCap')
for(const x of [-.374,-.262])for(const t of S){
 rod([x,.051,z+.054*t],[x,.053,z+.054*t],.011,iron)
 add(new T.CylinderGeometry(.008,.008,.005,6),steel,x,.055,z+.054*t)
}
for(const t of S){
 const side=z+t*.08
 mould([[-.203,-.012],[-.245,.016],[-.291,.024],[-.248,-.054],[-.238,-.157],[-.238,-.225],[-.203,-.24]],side-.007,side+.007,enamel)
 mould([[-.213,-.078],[-.254,-.068],[-.254,-.085],[-.215,-.104]],side-.01,side+.01,iron)
}
// Owner photograph: stainless braid leaves the port cheek of each drive.
// Positions relative to the raked transom, with a service arc above the yoke.
{
 const y=.035,u=z-.19,seat=sternX(y)-sternX(-.132)
 const n=V(-1,-sternRake,0).normalize()
 const at=d=>V(seat,y,u).addScaledVector(n,d).toArray()
 const finishBraid=captureLayer(leg+'Lube')
 rod(at(-.003),at(.004),.025,'b9b4a4',.023).name=leg+'LubeFlange'
 rod(at(.003),at(.015),.011,steel)
 for(let i=0;i<4;i++)rod(at(.014+.004*i),at(.018+.004*i),i%2?.008:.009,C)
 const x=-.293,h=-.009
 rod([x,h,z-.068],[x,h,z-.083],.016,enamel).name=leg+'LubeBoss'
 const adapter=add(new T.CylinderGeometry(.011,.011,.013,6),'aa9271',x,h,z-.089)
 adapter.rotation.x=P/2
 pipe([[x,h,z-.094],[x,h,z-.106],[x,.001,z-.114],[x,.021,z-.114]],.0065,steel)
 rod([x,.012,z-.114],[x,.032,z-.114],.009,C)
 const path=new T.CatmullRomCurve3([V(x,.028,z-.114),V(x,.047,z-.114),V(-.271,.068,z-.11),
   V(-.209,.08,z-.098),V(-.139,.083,z-.105),V(-.085,.057,z-.167),V(...at(.041)),V(...at(.027))])
 const hose=add(new T.TubeGeometry(path,72,.0064,16),steel,0,0,0,leg+'LubeBraid')
 helmPrint(hose,1536,192,c=>{
  c.fillStyle='#50504e';c.fillRect(0,0,1536,192)
  for(let row=-1;row<=16;row++)for(let col=-1;col<=128;col++){
   c.save();c.translate(col*12,row*12);c.rotate((col+row)%2?P/4:-P/4)
   for(const [dy,color] of [[-4,'#777672'],[-2,'#c6c4b9'],[0,'#949590'],[2,'#d1d0c8']]){
    c.fillStyle=color;c.fillRect(-8,dy,16,2)
   }
   c.restore()
  }
 })
 finishBraid()
}
// Conform the printed bands to the same facets and axial stations as the casting.
function driveBand(name,first,label){
 const heights=[-.031,-.077,-.119,-.159]
 const rows=heights.map(y=>{
  const k=tower.findIndex(row=>row[0]<=y),a=tower[k-1],b=tower[k]
  const [,f,r,w]=a.map((v,j)=>mix(v,b[j],(y-a[0])/(b[0]-a[0])))
  return seq(8,u=>{
   const angle=(first-u*8)*P/16,c=Math.cos(angle),d=Math.sin(angle)
   return [(f+r)/2+((f-r)/2+.0012)*Math.sign(c)*Math.abs(c)**.66,y,z+(w+.0012)*Math.sign(d)*Math.abs(d)**.76]
  })
 })
 const mesh=grid(rows,enamel)
 mesh.name=leg+name
 mesh.geometry.setAttribute('uv',new T.Float32BufferAttribute(heights.flatMap(y=>seq(8,u=>[u,(y+.159)/.128]).flat()),2))
 helmPrint(mesh,512,384,c=>{
  c.fillStyle='#15191e';c.fillRect(0,0,512,384)
  c.fillStyle='#94989c';c.fillRect(0,230,512,137);c.fillRect(0,30,512,5)
  c.fillStyle='#d0262f';c.fillRect(0,16,512,10);c.fillRect(0,219,512,9)
  for(const x of [176,228]){
   c.beginPath();c.moveTo(x,203);c.bezierCurveTo(x+55,190,x+48,135,x+112,147)
   c.lineTo(x+82,170);c.bezierCurveTo(x+51,166,x+56,206,x,203);c.fill()
  }
  c.font='italic 900 78px Arial, sans-serif'
  c.lineWidth=12;c.strokeStyle='#101217';c.strokeText(label,256,252,456)
  c.fillStyle='#fafafa';c.fillText(label,256,248,456)
 })
}
driveBand('DriveLeft',-4,'merCruiser')
driveBand('DriveRight',12,'merCruiser')
driveBand('DriveRear',20,'Alpha One')
plate(-.36,[[-.735,.043],[-.667,.079],[-.441,.101],[-.208,.116],[-.127,.055]],iron)
plate(-.411,[[-.761,.055],[-.74,.091],[-.53,.11],[-.198,.102],[-.164,.065]],enamel)
casting([[-.387,-.174,-.714,.056],[-.419,-.175,-.727,.056],[-.422,-.18,-.541,.066],[-.471,-.178,-.484,.048],[-.537,-.177,-.48,.044],[-.584,-.177,-.492,.052],[-.631,-.18,-.497,.061]],iron)
// Hydrodynamic nose and skeg
grid([[-.168,.003],[-.179,.028],[-.204,.046],[-.25,.057],[-.36,.062],[-.499,.067]].map(([x,r])=>seq(32,t=>[x,mid+r*Math.sin(2*P*t),z+r*Math.cos(2*P*t)])),enamel)
mould([[-.173,-.653],[-.226,-.703],[-.426,-.879],[-.499,-.878],[-.471,-.702],[-.467,-.665]],z-.011,z+.011,enamel)
rod([-.622,-.417,z],[-.622,-.435,z],.058,steel)
mould([[-.57,-.434],[-.662,-.434],[-.673,-.494]],z-.008,z+.008,steel)
for(let t of S){
 for(let j=0;j<8;j++){
 let y=-.468-j*.012
 rod([-.358,y,z+.04*t],[-.358,y,z+.057*t],.0053,B)
 rod([-.358,y,z+.057*t],[-.358,y,z+.058*t],.0034,'06080b')
 }
 let a=z+t*.134
 rod([-.081,-.295,a],[-.429,-.321,a],.029,enamel)
 const decal=grid(seq(6,v=>seq(1,u=>{
  const x=-.263+t*(u-.5)*.208,angle=(.5-v)*1.2
  return [x,-.289+x*.075+.03*Math.sin(angle),a+t*.03*Math.cos(angle)]
 })),enamel)
 decal.name=leg+(t<0?'Left':'Right')+'TrimDecal'
 decal.geometry.setAttribute('uv',new T.Float32BufferAttribute(seq(6,v=>[0,1-v,1,1-v]).flat(),2))
 helmPrint(decal,512,84,c=>{
  c.fillStyle='#11161c';c.fillRect(0,0,512,84)
  c.fillStyle='#e23836';c.font='italic 800 45px Arial, sans-serif'
  c.fillText('Power Trim XD',256,42,342)
  for(const x of [0,439])c.fillRect(x,40,73,5)
 })
 rod([-.428,-.321,a],[-.679,-.339,a],.014,steel)
 for(let j of [.096,.117,.397,.42])rod([-j,-.289-j*.075,a],[-j-.009,-.29-j*.075,a],.031,iron)
 for(let [x,y] of [[-.087,-.295],[-.672,-.338]]){
 rod([x,y,z],[x,y,a+t*.019],.032,iron)
 rod([x,y,a+t*.019],[x,y,a+t*.029],.019,steel)
 rod([x,y,a+t*.029],[x,y,a+t*.033],.01,B)
 }
 pipe([[-.13,-.279,a],[-.195,-.23,a+.025*t],[-.109,-.202,a+.026*t],[-.063,-.245,a]],.005,C)
}
// Cupped three-blade wheel, open hub, washer and nut
rod([-.502,mid,z],[-.663,mid,z],.058,steel,.064)
rod([-.664,mid,z],[-.669,mid,z],.053,B)
rod([-.669,mid,z],[-.685,mid,z],.026,C)
let nut=add(new T.CylinderGeometry(.017,.017,.024,6),brass,-.693,mid,z);nut.rotation.z=P/2
for(let i=0;i<3;i++){
 let a=2*P*i/3+.28
 grid(seq(21,t=>seq(15,u=>{
 let bend=Math.sqrt(Math.max(0,1-t*t)),r=.052+.135*t,width=(.62+.65*Math.sin(P*t))*bend
 let q=a+.604*t+(u-.5)*width
 return [-.563-.043*t+(.5-u)*(.114-.017*t)*bend+.017*(u-.5)**2,mid+r*Math.sin(q),z+r*Math.cos(q)]
 })),C)
}
// Keep the legs vertical and seat only the shield and its fasteners on the rake.
for(const part of root.children){
 part.position.x+=sternX(-.132)
}
function rakeMount(m){
 m.updateMatrix()
 const shear=new T.Matrix4().makeShear(0,0,-sternRake,0,0,0)
 const local=m.matrix.clone().invert().multiply(shear).multiply(m.matrix)
 m.geometry.applyMatrix4(local)
}
for(const m of root.children.slice(0,rakeCount)){
 m.position.x-=sternX(-.132)
 m.position.x+=sternX(0)
 rakeMount(m)
}
root.children[0].name=(s<0?'Port':'Starboard')+'Shield'
// The fixed monitor, hose and union go with the matching braided line.
{
 const finishLube=captureLayer(leg+'Lube')
 const v=monitorStations[s<0?0:1],x=.174,poly='dad9c9',black='181819'
 box(.126,.914,v,.008,.13,.165,'999e98',.003,leg+'LubeBracket')
 for(const k of S){
  box(.151,.91,v+k*.062,.047,.084,.004,C,.002)
  rod([.129,.964,v+k*.074],[.134,.964,v+k*.074],.004,K)
 }
 box(x,.916,v,.086,.156,.119,poly,.015,leg+'LubeReservoir')
 box(x,.846,v,.067,.029,.095,poly,.012)
 const neck=(lo,hi,r,c,r2=r)=>rod([x,lo,v],[x,hi,v],r,c,r2)
 neck(.991,1.005,.032,poly,.029)
 neck(1.001,1.024,.034,black).name=leg+'LubeCap'
 neck(1.024,1.027,.034,black,.031)
 for(let i=0;i<12;i++){
  const a=i*P/6
  box(x+.033*Math.cos(a),1.012,v+.033*Math.sin(a),.006,.021,.01,'222225',.0025).rotation.y=-a
 }
 rod([.142,.808,v],[.142,.846,v],.009,'ad915f').name=leg+'LubeOutlet'
 rod([.142,.809,v],[.142,.817,v],.010,C)
 const u=z-.19,union=V(sternX(.035),.035,u),axis=V(1,sternRake,0).normalize()
 const tap=d=>union.clone().addScaledVector(axis,d).toArray()
 rod(tap(-.003),tap(.053),.009,'ac8b55').name=leg+'LubeUnion'
 rod(tap(.018),tap(.026),.019,C,.016)
 rod(tap(.047),tap(.056),.009,C)
 const boot=add(new T.TorusGeometry(.01,.004,10,28),B,.201,floorY,v,leg+'LubeGrommet')
 boot.rotation.x=P/2
 // Estimated runs behind the tub, descending along the inside of the transom.
 const y=s<0?.483:.464
 const points=[[.142,.814,v],[.142,.76,v],[.152,.734,v],[.191,.705,v],[.201,.674,v],[.201,.615,v],
  [.201,.547,v],[.193,.507,v],[.168,y+.004,v],[.097,y,v],[.046,y,v+s*.025],[.03,y,v+s*.066],
  [.032,y,u-s*.071],[.037,y-.013,u-s*.018],[.045,y-.06,u],[.083,.237,u],[.115,.121,u],
  [.144,.077,u],tap(.083),tap(.049)]
 add(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>V(...p))),220,.0064,12),'353536',0,0,0,leg+'LubeFeed')
 finishLube()
}
// The hinge follows the actual bottom panel, rising outboard on each side.
{
 const [,keel]=hull(0)[0], [,chine,beam]=hull(0)[1]
 const finishTrim=captureLayer(leg+'Trim')
 const slope=(chine-keel)/beam,center=1.119,base=keel+slope*center+.008
 const metal='a6aaab',edge='7c858d',start=root.children.length
 const plate=new T.Shape()
 plate.moveTo(-.012,-.216);plate.lineTo(-.212,-.216)
 plate.quadraticCurveTo(-.249,-.216,-.249,-.179)
 plate.lineTo(-.249,.179);plate.quadraticCurveTo(-.249,.216,-.212,.216)
 plate.lineTo(-.012,.216);plate.closePath()
 slab(plate,.001,.003,metal,.0008)
 box(-.004,.029,0,.007,.057,.432,metal,.002)
 rod([-.011,.004,-.215],[-.011,.004,.215],.0055,edge)
 for(let j=-3;j<=3;j++){
  let v=.066*j
  rod([-.007,.021,v],[-.012,.021,v],.006,C)
  box(-.012,.021,v,.001,.002,.007,K)
 }
 // Rolled-up trailing flange, low at each end and high at the ram.
 const lip=new T.Shape()
 lip.moveTo(-.18,0);lip.lineTo(-.111,.039);lip.quadraticCurveTo(-.092,.049,-.073,.049)
 lip.lineTo(.073,.049);lip.quadraticCurveTo(.092,.049,.111,.039);lip.lineTo(.18,0);lip.closePath()
 add(new T.ExtrudeGeometry(lip,{depth:.003,bevelEnabled:false}),metal,-.249,0,0).rotation.y=P/2
 for(let v of [-.021,.021]){
  rod([-.248,.015,v],[-.253,.015,v],.006,C)
  for(let a of [-1,1])box(-.253,.015,v,.001,.008,.0015,B).rotation.x=a*.785
 }
 box(-.205,.006,0,.076,.01,.068,edge,.003)
 for(let v of [-.017,.017])box(-.211,.021,v,.033,.035,.006,K,.003)
 rod([-.21,.028,-.03],[-.21,.028,.03],.007,C)
 const tab=new T.Group()
 tab.name=(s<0?'Port':'Starboard')+'TrimPlane'
 tab.add(...root.children.slice(start))
 tab.rotation.x=-s*Math.atan(slope)
 tab.position.set(0,base,s*center)
 root.add(tab)
 const top=V(-.028,-.031,s*center),foot=tab.localToWorld(V(-.21,.028,0))
 const along=t=>top.clone().lerp(foot,t).toArray()
 rod([0,top.y,top.z],[-.014,top.y,top.z],.048,B)
 for(let k=0;k<3;k++){
  let a=k*2*P/3,b=top.y+.037*Math.cos(a),v=top.z+.037*Math.sin(a)
  rod([-.014,b,v],[-.02,b,v],.0045,C)
 }
 rod([-.008,top.y,top.z],along(.08),.026,K)
 rod(along(.05),along(.83),.029,'252b31')
 rod(along(.08),along(.15),.033,K)
 rod(along(.75),along(.82),.031,K)
 rod(along(.82),along(.86),.026,edge,.022)
 rod(along(.85),along(1),.012,'535a5b')
 finishTrim()
 if(s<0){
  const disk=(u,v,r,x,c)=>rod([0,-.126+u,-1.031+v],[x,-.126+u,-1.031+v],r,c)
  disk(0,0,.041,-.008,H);disk(0,0,.03,-.011,C)
  for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)if(i*i+j*j<=5)disk(i*.009,j*.009,.0017,-.012,B)
  for(let v of [-.035,.035])disk(0,v,.003,-.01,K)
 }
 // Shear the mounting hardware in world space so the hinges also follow deadrise.
 tab.position.x=sternX(base)
 tab.updateMatrix()
 for(const m of tab.children){
  m.updateMatrix()
  const world=tab.matrix.clone().multiply(m.matrix)
  const shear=new T.Matrix4().makeShear(0,0,-sternRake,0,0,0).setPosition(sternRake*base,0,0)
  m.geometry.applyMatrix4(world.clone().invert().multiply(shear).multiply(world))
 }
 for(const m of root.children.slice(start+1)){
  m.position.x+=sternX(0)
  rakeMount(m)
 }
}

}
// The two painted sheets share one atlas. Map face grain in the plane of
// each extrusion and the veneer stack by depth on all edges and cutouts.
function printPlywood(canvas){
 const w=canvas.width=768,h=canvas.height=768,ctx=canvas.getContext('2d')
 const pixels=ctx.createImageData(w,h)
 let seed=3067
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const bands=Array.from({length:900},()=>Math.floor(rand()*4)-2)
 for(let x=0;x<w;x++)for(let y=0;y<h;y++){
  let c
  if(y<600){
   // Long fibres bend around small oval knots in the face veneer.
   let t=y+4*Math.sin(.011*x+.02*y)+2*Math.sin(.027*x-.033*y)
   for(const [a,b] of [[136,152],[505,403],[660,78]]){
    const d=((x-a)/72)**2+((y-b)/19)**2
    t+=23*Math.exp(-d)
   }
   const phase=t*.45+Math.sin(.09*t)+.16*Math.sin(x*.19+t)
   c=38+3*Math.sin(phase)+2*Math.sin(.081*t)+bands[Math.floor(t)+64]*2
   if(Math.cos(phase)>.94)c-=5
   c=Math.round(c/3)*3
  }else{
   const ply=(y-618)/12+.043*Math.sin(.031*x+y*.02)
   const i=Math.floor(ply)
   c=ply-i<.14?21:(i%2?47:34)+bands[(x>>3)+120*i+300]*2
  }
  pixels.data.set([c-1,c+1,c+3,255],4*(y*w+x))
 }
 ctx.putImageData(pixels,0,0)
 const map=new T.CanvasTexture(canvas)
 map.colorSpace=T.SRGBColorSpace
 map.anisotropy=8
 map.name='Black painted plywood'
 for(const name of ['MCCKBlackPlywood','BerthEquipmentBase','WaterTankPlywood','HoldingTankPlywood','SumpMountPlywood']){
  const mesh=boat.getObjectByName(name),g=mesh.geometry
  g.computeBoundingBox()
  const {min,max}=g.boundingBox,{position:p,uv}=g.attributes
  for(const {start,count,materialIndex} of g.groups){
   for(let i=start;i<start+count;i++){
    const x=(p.getX(i)-min.x)/(max.x-min.x),z=(p.getY(i)-min.y)/(max.y-min.y)
    const depth=(p.getZ(i)-min.z)/(max.z-min.z)
    const u=materialIndex?(x+z)/2:x
    uv.setXY(i,.01+.98*u,1-(materialIndex?618+132*depth:16+560*z)/h)
   }
  }
  mesh.material=mesh.material.clone()
  mesh.material.color.setHex(0xffffff)
  mesh.material.roughness=.72
  mesh.material.map=map
 }
}
const genDeck=engineBedY+.0301
const genShift=.15
group('Onan • MCCK generator')
{
 const paint='e3dfcf',trim='c9c6b9',iron='414140',rubber='252c30'
 const shaft=(a,b,y,z,r,c)=>rod([a,y,z],[b,y,z],r,c)
 // Black-painted plywood spans the inner beds, with reliefs for the
 // two inboard V8 feet. Its underside bears directly on both stringers.
 const edge=[[.122+genShift,.408],[.692,.408],[.711,.35],[.885,.35],[.904,.408],[1.12+genShift,.408]]
 const outline=edge.concat([...edge].reverse().map(([x,d])=>[x,-d]))
 const sheet=new T.Shape(outline.map(([x,d])=>new T.Vector2(x,-d)))
 const ply=new T.ExtrudeGeometry(sheet,{depth:genDeck-engineBedY-.002,bevelThickness:.001,bevelSize:.001,bevelSegments:2})
 add(ply,blackPly,0,engineBedY+.001,0,'MCCKBlackPlywood').rotation.x=-P/2
 // Onan MCCK operator manual, Fig. 2. Heights measured from the plywood.
 const movingStart=root.children.length,y=genDeck
 box(.618,y+.002,0,.924,.004,.47,trim,.0018,'MCCKDripPan')
 for(const s of S){
  box(.618,y+.012,s*.233,.924,.022,.004,paint,.0015)
  box(.618+s*.46,y+.012,0,.004,.022,.463,paint,.0015)
  for(const x of [.166,.403,1.067])rod([x,y,s*.394],[x,y+.002,s*.394],.009,F)
  // Folded hold-downs hook over the pan rim at each end.
  for(const end of S){
   const at=d=>.618+end*(.46+d),z=s*.15
   box(at(.019),y+.002,z,.032,.004,.044,C,.001,'MCCKClamp'+s+'_'+end)
   box(at(.005),y+.012,z,.004,.024,.044,C,.001)
   box(at(-.004),y+.025,z,.022,.004,.044,C,.001)
   rod([at(.021),y+.004,z],[at(.021),y+.006,z],.01,F)
   add(new T.CylinderGeometry(.007,.007,.006,6),C,at(.021),y+.009,z)
  }
 }
 for(const [x,end] of [[.296,'Engine'],[.945,'Generator']]){
  const cone=end==='Generator'
  box(x,-.069,0,.079,.015,.418,trim,.005,'MCCK'+end+'Bridge')
  // Raised cradle between the bridge and the casting.
  box(x,-.057,0,.07,.012,.112,paint,.003)
  for(const s of S){
   const z=s*.174,id='MCCK'+end+(s<0?'Port':'Starboard')
   const disc=(a,b,r,c,name='',n=32)=>add(new T.CylinderGeometry(r,r,b-a,n),c,x,y+(a+b)/2,z,id+name)
   box(x,y+.007,z,.116,.006,.086,paint,.003,id+'Foot')
   for(const dx of [-.047,.047]){
    rod([x+dx,y+.01,z],[x+dx,y+.012,z],.009,F)
    add(new T.CylinderGeometry(.0065,.0065,.005,6),C,x+dx,y+.0145,z)
   }
   disc(.01,.016,.038,iron,'Cup')
   const profile=cone?[[35,16],[36,18],[36,22],[33,24],[22,53],[21,57],[21,62]]:
    [[29,16],[31,18],[31,23],[29,25],[29,53],[31,55],[31,60],[29,62]]
   const section=[[7,16],...profile,[7,62],[7,16]].map(([r,h])=>new T.Vector2(r/1000,h/1000))
   add(new T.LatheGeometry(section,32),rubber,x,y,z,id+'Cushion')
   disc(.062,.067,.026,F,'Cap')
   disc(.067,.071,.022,C,'Seat')
   disc(.086,.1,.006,F,'Stud')
   disc(.086,.089,.015,rubber,'Stop')
   disc(cone?.0906:.089,.094,.018,C,'Snubber')
   disc(.094,.103,.009,C,'Bolt',6)
   if(cone&&s<0)pipe([[x,y+.095,z],[x+.032,y+.09,z-.014],[x+.062,y+.063,z-.023],[x+.074,y+.008,z-.021]],.0035,'aa835c')
  }
 }
 // Ventilated generator end and control cabinet.
 shaft(.622,1.081,.098,0,.156,paint).name='MCCKAlternator'
 for(const x of [.667,.717,.986,1.038])shaft(x,x+.012,.098,0,.16,trim)
 shaft(1.081,1.095,.098,0,.128,paint)
 for(let i=0;i<32;i++){
  const a=i*P/16
  box(1.012,.098+.156*Math.cos(a),.156*Math.sin(a),.034,.003,.013,iron,.001).rotation.x=a
 }
 box(.825,.248,.042,.266,.184,.253,paint,.015,'MCCKControls')
 box(.825,.339,.042,.272,.012,.26,trim,.005)
 box(.825,.347,.042,.261,.007,.249,W,.003)
 box(.825,.352,.052,.197,.004,.091,rubber)
 box(.82,.355,.074,.147,.002,.009,'bd993e')
 function badge(word,x,y,z,size,color){
  for(const [i,ch] of [...word].entries())for(const stroke of glyph[ch].split(' ')){
   let last
   for(const digit of stroke){
    const n=parseInt(digit,16)
    const p=[x+(i-(word.length-1)/2)*3.6*size+(n%3-1)*size,y,z+(Math.floor(n/3)-2)*size]
    if(last)rod(last,p,size*.28,color)
    last=p
   }
  }
 }
 badge('ONAN',.826,.353,-.048,.009,R)
 badge('MCCK',.826,.355,.036,.006,W)
 for(const s of S){
  box(.825,.231,.042+s*.128,.227,.074,.008,K,.003)
  for(let j=0;j<5;j++){
   const x=.741+j*.042
   rod([x,.231,.042+s*.128],[x,.231,.042+s*.143],.013,j===0?R:C)
   rod([x,.231,.042+s*.143],[x,.231,.042+s*.152],.008,j===0?R:B)
  }
 }
 // Opposed cylinder heads, water jackets and spark leads.
 box(.469,.096,0,.387,.31,.288,paint,.04)
 for(const s of S){
  box(.477,.141,s*.173,.247,.222,.116,trim,.02)
  box(.477,.141,s*.234,.25,.228,.04,paint,.015)
  for(const x of [.38,.477,.574])for(const y of [.055,.227])
   rod([x,y,s*.25],[x,y,s*.262],.009,C)
  for(let j=0;j<5;j++)box(.414+.031*j,.14,s*.255,.009,.106,.009,trim,.004)
  rod([.472,.239,s*.182],[.472,.287,s*.182],.015,W)
  pipe([[.472,.278,s*.182],[.477,.304,s*.182],[.596,.31,s*.15],[.646,.241,s*.095]],.006,rubber)
 }
 // Exposed ring gear, crank hub and belt drive, viewed from the transom.
 shaft(.224,.304,.114,0,.154,paint).name='MCCKFlywheel'
 shaft(.215,.232,.114,0,.16,iron)
 shaft(.209,.216,.114,0,.147,trim)
 for(let j=0;j<84;j++){
  const a=j*P/42
  box(.223,.114+.162*Math.cos(a),.162*Math.sin(a),.02,.009,.007,C).rotation.x=a
 }
 for(let j=0;j<6;j++){
  const a=j*P/3
  shaft(.201,.215,.114+.108*Math.cos(a),.108*Math.sin(a),.009,iron)
  box(.205,.114+.084*Math.cos(a),.084*Math.sin(a),.01,.104,.014,paint,.004).rotation.x=a
 }
 shaft(.171,.216,.114,0,.042,trim)
 shaft(.161,.18,.114,0,.047,iron)
 shaft(.149,.163,.114,0,.018,C)
 // Raw-water pump sits alongside the flywheel. The auxiliary pump feeds its upper barb.
 const py=.196,pz=-.204
 shaft(.181,.32,py,pz,.044,brass).name='MCCKSeawaterPump'
 shaft(.17,.185,py,pz,.051,paint)
 shaft(.16,.18,py,pz,.047,iron)
 shaft(.156,.161,py,pz,.032,trim)
 shaft(.148,.158,py,pz,.011,brass)
 for(let j=0;j<3;j++)shaft(.152,.158,py+.021*Math.cos(j*2*P/3),pz+.021*Math.sin(j*2*P/3),.004,K)
 box(.311,.169,-.161,.036,.086,.104,trim,.007)
 const angle=Math.atan2(pz,py-.114)
 const belt=seq(24,t=>angle+P/2+t*P).map(a=>[.17,.114+.047*Math.cos(a),.047*Math.sin(a)])
 belt.push(...seq(24,t=>angle-P/2+t*P).map(a=>[.17,py+.047*Math.cos(a),pz+.047*Math.sin(a)]))
 for(let i=0;i<belt.length;i++)rod(belt[i],belt[(i+1)%belt.length],.005,rubber)
 rod([.265,.228,pz],[.265,.268,pz],.016,brass)
 rod([.265,.268,pz],[.265,.268,-.251],.014,brass).name='OnanWaterInlet'
 pipe([[.282,.16,pz],[.285,.124,pz],[.319,.094,-.17],[.341,.1,-.123]],.013,rubber)
 // Electric fuel pump below the control end, with a small rigid line to the carburetor.
 box(.815,.172,.177,.146,.154,.018,trim,.006)
 rod([.815,.069,.216],[.815,.195,.216],.037,paint).name='MCCKFuelPump'
 for(const y of [.075,.177])rod([.815,y,.216],[.815,y+.008,.216],.039,C)
 rod([.761,.166,.216],[.884,.166,.216],.011,brass).name='MCCKFuelInlet'
 box(.474,.288,0,.079,.072,.099,iron,.008)
 pipe([[.767,.166,.216],[.725,.166,.216],[.68,.219,.219],[.651,.319,.211],[.609,.323,.088],[.542,.302,.04],[.491,.299,.04]],.005,brass)
 pipe([[.377,.215,-.179],[.372,.299,-.179],[.319,.33,-.162],[.304,.33,0],[.319,.33,.162],[.372,.299,.179],[.377,.215,.179]],.039,paint)
 for(const s of S)rod([.314,.33,s*.127],[.316,.33,s*.139],.041,trim)
 rod([.462,.243,0],[.462,.332,0],.042,trim)
 rod([.462,.327,0],[.462,.399,0],.093,iron)
 for(const y of [.328,.392])rod([.462,y,0],[.462,y+.008,0],.097,rubber)
 rod([.462,.4,0],[.462,.408,0],.094,C)
 rod([.462,.408,0],[.462,.421,0],.009,brass)
 box(.462,.421,0,.009,.008,.044,C,.003)
 rod([.587,.235,-.185],[.587,.347,-.185],.052,paint)
 rod([.587,.347,-.185],[.587,.362,-.185],.036,C)
 pipe([[.587,.34,-.15],[.56,.383,-.131],[.391,.381,-.128],[.311,.353,-.112]],.012,rubber)
 // Translate the pan, clamps and machinery together. The V8 reliefs
 // and transom fittings remain in hull coordinates.
 for(const part of root.children.slice(movingStart))part.position.x+=genShift
 // The existing forward fitting in the aft starboard pair.
 const z=hull(.59)[2][2]
 rod([.59,.19,z-.093],[.59,.19,z+.05],.036,C).name='OnanDischargePort'
 rod([.59,.19,z+.006],[.59,.19,z+.046],.054,C,.049)
 rod([.59,.19,z+.05],[.59,.19,z+.054],.035,B)
 add(new T.TorusGeometry(.041,.005,10,40),C,.59,.19,z+.05)
 const elbowStart=root.children.length
 rod([.32,.329,.16],[.32,.329,.258],.031,trim)
 pipe([[.32,.329,.245],[.329,.329,.278],[.349,.324,.297],[.379,.316,.298]],.029,iron).name='MCCKMixingElbow'
 rod([.316,.343,.271],[.316,.383,.271],.015,brass)
 pipe([[.375,.275,.179],[.389,.333,.195],[.387,.399,.244],[.328,.406,.271],[.316,.376,.271]],.013,rubber)
 rod([.316,.381,.271],[.316,.39,.271],.015,C)
 for(const part of root.children.slice(elbowStart))part.position.x+=genShift
}
group('Holding tank • 30 US gal')
const wasteX=5.52, top=tankTop,wasteY=top-5.5*inch
box(wasteX,wasteY,0,37.5*inch,11*inch,18.5*inch,'e6d7b5',.015,'Holding tank 37.5 x 18.5 x 11 in')
bilgePly('HoldingTankPlywood',5.015,6.016,wasteDeck,.346)
for(let x of [5.225,5.824]){
 box(x,top+.003,0,.032,.006,.482,K)
 for(let s of S)box(x,wasteY,s*(9.25*inch+.0035),.032,11*inch,.007,K)
}
rod([5.538,top,0],[5.538,top+.006,0],.069,H)
rod([5.538,top+.006,0],[5.538,top+.01,0],.058,W)
for(let i=0;i<6;i++){
 let x=5.538+.061*Math.cos(i*P/3),z=.061*Math.sin(i*P/3)
 rod([x,top+.006,z],[x,top+.009,z],.0035,K)
}
group('Sanitation • port inlet, vent and bow pump-out')
{
 // Estimated high port-side vent fitting below the low-clearance lid.
 const x=5.915,z=-9.25*inch,y=-.031
 rod([x,y,z+.006],[x,y,z-.016],.022,H).name='WasteVentBoss'
 rod([x,y,z-.014],[x,y,z-.043],.012,H)
 tankVent('WasteVent',[[x,y,z+.001],[x,y,z-.027],[x,y,-.304],
  [x,-.029,-.46],[x,-.015,-.522],[5.946,.023,-.598],[5.994,.027,-.613],
  [6.037,.028,-.614],[6.131,.029,-.633]],W,false)
 // Stop the trace under the sole until the outlet is identified.
}
{
 const port=-9.25*inch, inlet=-.1403
 rod([5.737,inlet,port+.004],[5.737,inlet,port-.048],.034,H).name='PortToiletInlet'
 // Starboard-facing discharge and exposed quarter bend down through the shower pan.
 { const x=5.737,drop=-.525
 pipe([[x,inlet,port-.032],[x,inlet,-.36],[x,-.116,-.462],[x,-.074,drop],[x,.025,drop]],.024,'f1e9cb').name='ToiletDischarge'
 for(let z of [-.292,-.311])rod([x,inlet,z],[x,inlet,z-.011],.026,C)
 rod([x,.195,-.652],[x,.195,-.613],.037,W)
 rod([x,.195,-.615],[x,.195,-.579],.028,'e5dfcb')
 for(const z of [-.611,-.596])rod([x,.195,z],[x,.195,z+.009],.029,C)
 pipe(seq(24,t=>[x,.14+.055*Math.cos(t*P/2),-.58+.055*Math.sin(t*P/2)]),.024,W).name='CrownElbow'
 rod([x,.024,drop],[x,.14,drop],.024,W).name='CrownDrop'
 rod([x,.104,drop],[x,.111,drop],.041,C)
 rod([x,.111,drop],[x,.116,drop],.032,B)
 rod([x,.116,drop],[x,.139,drop],.028,W) }

 // Port side deck beside the cleat. Run aft beneath the bunk to an
 // estimated low pickup on the forward end of the holding tank.
 const x=7.697,[,h,w]=hull(x)[4],y=h+.27*w/1.68,z=.106-w
 const end=wasteX+18.75*inch,low=pickupY
 rod([end-.005,low,-.119],[end+.054,low,-.119],.033,H).name='WastePickup'
 pipe([[end+.038,low,-.119],[6.158,low,-.119],[6.51,-.151,-.111],[6.94,-.112,-.139],
       [7.233,-.024,-.194],[7.399,.129,-.311],[7.47,.277,-.522],[7.531,.365,-.842],
       [7.582,.452,z],[7.65,.762,z],[x,y-.187,z],[x,y-.051,z]],.024,'e7ddbc').name='BowPumpOutHose'
 for(let d of [.067,.087])rod([end+d,low,-.119],[end+d+.011,low,-.119],.026,C)
 for(let d of [.094,.115])rod([x,y-d,z],[x,y-d-.011,z],.026,C)
 rod([x,y-.082,z],[x,y+.003,z],.028,C)
 // Follow the local slope of the side deck.
 const cap=new T.Group()
 cap.name='WasteDeckFitting'
 root.add(cap)
 for(const [base,height,r,c] of [[-.008,.01,.05,B],[.002,.006,.049,C],[.008,.002,.037,K],[.01,.005,.034,C]])
  cap.add(rod([0,base,0],[0,base+height,0],r,c))
 cap.add(box(0,.015,0,.041,.002,.005,B,.001))
 for(let i=0;i<3;i++){
  const u=.043*Math.cos(i*2*P/3),v=.043*Math.sin(i*2*P/3)
  cap.add(rod([u,.008,v],[u,.009,v],.0026,K))
 }
 cap.position.set(x,y,z)
 cap.rotation.z=-.055
}
group('Cockpit shade • removable')
{
 // x, hem height, transverse crown. Flatten the cloth into the door header track.
 const stations=[[.69,2.172,.071],[.705,2.19,.073],[.739,2.197,.073],
  [1.09,2.226,.066],[1.45,2.268,.061],[1.58,2.277,.058],
  [1.632,2.271,.054],[1.674,2.248,.047],[1.706,2.208,.04],
  [1.807+headerShift*.65,2.068,.015],[1.898+headerShift,1.975,0]]
 const cloth=stations.map(([x,y,c])=>seq(32,u=>[x,y+c*Math.sin(P*u),mix(-.741,1.298,u)]))
 grid(cloth,N).name='CockpitCanvas'
 for(const edge of [0,32]){
  const hem=cloth.map(r=>r[edge])
  grid(hem.map(([x,y,z],i)=>[[x,y,z],[x,y-(i===10?.007:.032),z]]),N)
  pipe(hem,.006,N)
 }
 for(const i of [0,5,9]){
  const bow=cloth[i].map(([x,y,z])=>[x,y-.012,z])
  pipe(bow,.012,i===9?N:C)
 }
 box(1.905+headerShift,1.975,.2785,.026,.025,2.065,C,.005).name='ShadeHeaderTrack'
 rod(cloth.at(-1)[0],cloth.at(-1)[32],.009,N)
 function brace(name,foot,end){
  const at=t=>V(...foot).lerp(V(...end),t).toArray()
  rod(foot,end,.012).name=name
  for(const t of [0,.934])rod(at(t),at(t+.065),.016)
  for(const [x,y,z] of [foot,end])rod([x,y,z-.021],[x,y,z+.021],.009)
 }
 // Clamp both port stays to the aft tube on the door side of the ladder.
 for(const [t,i] of [[.7,0],[.995,5]]){
  const rail=u=>[ladderX(u)-.06,ladderY(u),-.801]
  rod(rail(t-.014),rail(t+.014),.019)
  const [x,y,z]=rail(t)
  rod([x,y,z],[x,y,z+.037],.012)
  brace('PortShadeStay'+i,[x,y,z+.035],[cloth[i][0][0],cloth[i][0][1]-.012,-.741])
 }
 // The starboard lower foot sits on the rolled ledge, the upper one on the coaming.
 rod([1.496,2.015,1.359],[1.496,2.03,1.359],.029)
 rod([1.496,2.027,1.359],[1.496,2.051,1.359],.014)
 brace('StarboardShadeStay0',[1.496,2.049,1.359],[.69,2.16,1.298])
 rod([1.87,2.177,1.376],[1.87,2.177,1.355],.027)
 rod([1.87,2.177,1.358],[1.87,2.177,1.342],.013)
 brace('StarboardShadeStay5',[1.87,2.177,1.349],[1.58,2.265,1.298])
}
group('Starboard • horn pair')
for(let i=0;i<2;i++){
 let x=3.496+.062*i,y=2.504+i*.115
 let pt=d=>[x+d,y-.151*d,1.508]
 rod(pt(-.059),pt(.006),.052,C,.058)
 rod(pt(0),pt(.352),.013,C)
 rod(pt(.323),pt(.41),.014,C,.027)
 rod(pt(.41),pt(.47),.027,C,.054)
 rod(pt(.47),pt(.473),.048,B)
 for(let d of [0,.262])rod(pt(d),[x+d,y-.151*d,1.355],.017,C)
}
box(3.708,2.531,1.504,.049,.144,.012,C).rotation.z=-.145
group('Toilet • Raritan Crown Head')
{
 // Marine bowl, facing aft. The two-piece motor shroud sits on the head pan.
 const x=5.77,z=-.774,china='fffdf6',pin=5.963
 box(5.824,.111,z,.324,.014,.273,H,.006)
 box(5.824,.184,z,.321,.145,.242,'c5bfb3',.016)
 for(const side of S){
  box(5.824,.187,z+side*.0695,.327,.15,.137,W,.023,'CrownShroud')
  for(const end of S){
   const a=5.824+.131*end,b=z+side*.116
   rod([a,.252,b],[a,.263,b],.009,C)
  }
 }
 rod([5.918,.258,z-.105],[5.918,.276,z-.105],.025,C)
 rod([5.918,.276,z-.105],[5.918,.285,z-.105],.019,K)
 // Rear flush inlet drops straight through the pan, separate from the side waste elbow.
 const rear=crownFeedX
 rod([rear,.104,z],[rear,.109,z],.022,C)
 rod([rear,.109,z],[rear,.116,z],.015,B)
 rod([rear,.115,z],[rear,.147,z],.013,brass)
 rod([rear,.127,z],[rear,.136,z],.014,'3985ac')
 pipe([[rear,.143,z],[rear,.186,z],[rear,.366,z],[rear,.401,z],
  [rear-.009,.424,z],[rear-.032,.434,z],[5.947,.434,z]],.011,'e1dbc9').name='CrownRearInlet'
 rod([5.936,.434,z],[5.977,.434,z],.016,W)
 rod([5.97,.434,z],[5.977,.434,z],.017,C)
 rod([5.795,.259,z],[5.795,.27,z],.11,H)
 rod([5.795,.27,z],[5.795,.281,z],.107,china)
 // One continuous ceramic section around the rolled rim and down into the throat.
 const profile=[[.031,.268],[.079,.268],[.087,.274],[.088,.295],[.095,.321],
  [.115,.352],[.14,.385],[.152,.411],[.155,.444],[.163,.451],[.165,.458],
  [.165,.479],[.163,.488],[.157,.492],[.136,.492],[.131,.487],[.131,.463],
  [.137,.456],[.138,.436],[.132,.413],[.12,.392],[.094,.36],[.068,.343],
  [.044,.333],[.031,.322],[.027,.306],[.027,.268],[.031,.268]]
 const bowl=add(new T.LatheGeometry(profile.map(v=>new T.Vector2(...v)),96),china,x,0,z,'CrownBowl')
 bowl.scale.x=1.09
 bowl.material=bowl.material.clone()
 bowl.material.roughness=.21
 rod([x,.283,z],[x,.29,z],.028,B)
 box(5.953,.469,z,.096,.045,.188,china,.017,'CrownHingeDeck')
 for(const side of S){
  const b=z+side*.071
  box(pin,.5,b,.034,.021,.028,W,.008)
  rod([pin,.51,b-.013],[pin,.51,b+.013],.01,C)
 }
 movable('CrownSeat',[pin,.51,z],'rz',-1.68,()=>{
  const ring=new T.Shape(),hole=new T.Path()
  ring.absellipse(0,0,.177,.161,0,2*P,false)
  hole.absellipse(-.005,0,.132,.109,0,2*P,true)
  ring.holes.push(hole)
  const seat=new T.ExtrudeGeometry(ring,{depth:.015,curveSegments:48,bevelSegments:5,bevelSize:.004,bevelThickness:.004})
  add(seat.rotateX(P/2),W,x,.52,z,'CrownSeatRing')
  for(const side of S){
   const b=z+side*.048
   box(pin-.022,.511,b,.046,.017,.022,W,.006)
   rod([pin,.51,b-.011],[pin,.51,b+.011],.01,W)
   for(const end of S)box(x+end*.103,.4965,z+side*.106,.026,.009,.015,H,.004)
  }
 })
}

group('Sliding glass door')
movable('SalonDoor',[doorX(1.2805)-.016,1.2805,.36],'z',-.783,()=>{
 glazing(-.036,.761,-.016).name='SlidingPane'
 doorBar(1.25,.021,-.016,.033,.208,.024,B)
 for(let z of [-.016,.741])doorBar(1.2805,z,-.016,.023,1.295,.022,C)
})
// Centered swim ladder, local origin at its two hinge pins.
group('SwimPivot')
export const pivot=root
pivot.position.set(pinX,pinY,0)
const railRadius=.13,reach=.264
const topTreadY=rackTop+.005-pinY-treadThickness/2
for(const z of swimRails){
 const elbow=seq(24,t=>[reach-railRadius+railRadius*Math.sin(t*P/2),railRadius*(1-Math.cos(t*P/2)),z])
 const tube=new T.CurvePath()
 const points=[[0,0,z],...elbow,[reach,topTreadY,z]]
 for(let i=1;i<points.length;i++)tube.add(new T.LineCurve3(V(...points[i-1]),V(...points[i])))
 add(new T.TubeGeometry(tube,108,.014,16),C)
 rod([0,0,z-.017],[0,0,z+.017],.017,'89959e')
 for(const y of [lowerTreadY-pinY,topTreadY]){
  rod([reach,y-.018,z],[reach,y-.012,z],.017,C)
  rod([reach,y+.012,z],[reach,y+.015,z],.013,'312823')
 }
}
for(const [name,y] of [['Lower',lowerTreadY-pinY],['Top',topTreadY]]){
 box(reach,y,0,.086,treadThickness,.454,oiledTeak,.004,'SwimTread'+name)
 for(const j of [-1,0,1])box(reach+j*.019,y-.0125,0,.003,.001,.37,'432716',.0004)
}
const eyeY=lowerTreadY-pinY+treadThickness/2
box(reach,eyeY+.002,0,.025,.004,.034,C,.001)
add(new T.TorusGeometry(.009,.0025,10,32),C,reach,eyeY+.011,0,'SwimLatchEye').rotation.y=P/2
// Release the hook before rotating the ladder. Reversing the clip seats it last.
export const ladderClip=new T.AnimationClip('Deploy swim ladder',1.4,[
 new T.QuaternionKeyframeTrack('SwimRetainer.quaternion',[0,.2,1.4],[0,1.48,1.48].flatMap(t=>new T.Quaternion().setFromAxisAngle(V(1,0,0),t).toArray())),
 new T.QuaternionKeyframeTrack('SwimPivot.quaternion',[0,.2,.5,.8,1.1,1.4],[0,0,.146,.5,.854,1].flatMap(t=>new T.Quaternion().setFromAxisAngle(V(0,0,1),P*t).toArray()))
])

group('Navigation • mirrored sidelights')
for(let s of S){
 let x=7.196,[,h,b]=hull(x)[4],y=h+b*.27/1.68,z=s*(b-.09)
 rod([x,y-.004,z],[x,y+.013,z],.05,C).name=(s<0?'Port':'Starboard')+'SidelightBase'
 let lens=rod([x,y+.013,z],[x,y+.056,z],.041,s<0?'dc122a':'028450',.034)
 lens.name=s<0?'Port red':'Starboard green'
 rod([x,y+.056,z],[x,y+.064,z],.037,C)
}
export {hull}

function openingClip({g,axis,amount,offset}){
 if(offset?.isVector3)return new T.AnimationClip('Open '+g.name,.75,[
  new T.VectorKeyframeTrack(g.name+'.position',[0,.75],[0,0,0,...offset.toArray()])])
 const articulated=openings.find(a=>a.g===g&&(a.tambour||a.rope))
 if(articulated){
  const times=seq(32,u=>u*.75)
  const samples=g.children.map(()=>({p:[],q:[]}))
  for(const time of times){
   articulated.pose(time/.75)
   g.children.forEach((m,i)=>{
    samples[i].p.push(...m.position.toArray())
    samples[i].q.push(...m.quaternion.toArray())
   })
  }
  articulated.pose(0)
  return new T.AnimationClip('Open '+g.name,.75,g.children.flatMap((m,i)=>[
   new T.VectorKeyframeTrack(m.name+'.position',times,samples[i].p),
   new T.QuaternionKeyframeTrack(m.name+'.quaternion',times,samples[i].q)]))
 }
 if(g===accordion.g)return accordionClip()
 if(g===portCover.g){
  const times=[0,.19,.5,1],pos=[],rot=[]
  for(const t of times){
   portCover.pose(t)
   pos.push(...g.position.toArray());rot.push(...g.quaternion.toArray())
  }
  portCover.pose(0)
  return new T.AnimationClip('Open '+g.name,.75,[
   new T.VectorKeyframeTrack(g.name+'.position',times.map(t=>t*.75),pos),
   new T.QuaternionKeyframeTrack(g.name+'.quaternion',times.map(t=>t*.75),rot)])
 }
 const blind=openings.find(a=>a.g===g&&a.blind)
 if(blind){
  const initial=g.children.map(m=>m.position.toArray())
  blind.pose(1)
  const tracks=g.children.map((m,i)=>new T.VectorKeyframeTrack(m.name+'.position',[0,.75],[...initial[i],...m.position.toArray()]))
  blind.pose(0)
  return new T.AnimationClip('Retract '+g.name,.75,tracks)
 }
 const rotate=axis.startsWith('r'),k=axis.at(-1)
 const track=rotate?new T.QuaternionKeyframeTrack(g.name+'.quaternion',[0,.75],[0,0,0,1,...new T.Quaternion().setFromAxisAngle(V(0,0,0).setComponent('xyz'.indexOf(k),1),amount).toArray()]):new T.VectorKeyframeTrack(g.name+'.position',[0,.75],[...g.position.toArray(),...g.position.clone().setComponent('xyz'.indexOf(k),g.position[k]+amount).toArray()])
 const tracks=[track]
 if(g===tableTop)tracks.push(new T.VectorKeyframeTrack(middlePosts.name+'.position',[0,.75],
  [...middlePosts.position.toArray(),...middlePosts.position.clone().add(V(0,-drop/2,0)).toArray()]))
 if(g===berthHatch.g)tracks.push(new T.VectorKeyframeTrack('BerthBedding.scale',[0,.001],[1,1,1,0,0,0],T.InterpolateDiscrete))
 return new T.AnimationClip('Open '+g.name,.75,tracks)
}
export const clips=openings.map(openingClip)
// Swing across the face of the wall. The clapper lags the shell and
// rebounds independently. Both tracks finish exactly at rest.
const ringTimes=seq(96,u=>u*2.4)
export const bellClip=new T.AnimationClip('Ring cockpit bell',2.4,
 [['BellSwing',.36,9.4],['ClapperSwing',-.59,12.6]].map(([name,amplitude,rate])=>
  new T.QuaternionKeyframeTrack(name+'.quaternion',ringTimes,ringTimes.flatMap(t=>{
   const angle=amplitude*Math.sin(rate*t)*Math.exp(-1.22*t)*(1-t/2.4)
   return new T.Quaternion().setFromAxisAngle(V(0,0,1),angle).toArray()
  }))))
clips.push(bellClip)
// Owner identified the pair. Assignment and hidden paths are estimates.
for(let s of S){
 const port=s<0,z=port?-1.262:-1.124
 group((port?'Port':'Starboard')+' • fuel fill (estimated)')
 // Flush chrome bezels follow the angled transom below the seat.
 const pt=(d,v=0,w=0)=>fasciaPoint(.946,z+w,d,v)
 rod(pt(-.042),pt(.002),.041,C).name=(port?'Port':'Starboard')+'FuelBezel'
 rod(pt(.002),pt(.004),.029,K)
 rod(pt(.004),pt(.006),.024,'87969d')
 rod(pt(.006,-.011,-.012),pt(.006,.011,.012),.003,B)
 for(let a of [0,2*P/3,4*P/3]){
  const v=.035*Math.sin(a),w=.035*Math.cos(a)
  rod(pt(.002,v,w),pt(.003,v,w),.0025,K)
 }
 // Paired port-side run. Only the starboard fill crosses, above the tanks.
 const route=[pt(-.036),[.105,.912,z],[.218,.863,port?-1.277:-1.168],
   [.315,.704,port?-1.287:-1.213],[.437,.548,port?-1.316:-1.253],
   [.633,.522,port?-1.341:-1.278],[1.12,.513,port?-1.341:-1.278],
   ...(port?[[1.326,.512,-1.339],[fillX,.502,-1.30],[fillX,.498,-1.23]]:
            [[1.57,.512,-1.267],[crossoverX,.511,-1.15],[crossoverX,.506,-.59],
             [crossoverX,.493,0],[crossoverX,.509,.317],[1.62,.512,.413],[1.49,.515,.42],[1.414,.504,.42]])]
 const w=port?-1.194:.42
 route.push([fillX,.485,w],[fillX,.448,w])
 const fill=pipe(route,.024,'343c43')
 fill.name=port?'Port fill hose':'Starboard crossover fill hose'
 rod([fillX,.448,w],[fillX,.477,w],.037,brass).name=(port?'Port':'Starboard')+'FillNeck'
 
 const path=fill.geometry.parameters.path
 for(const d of [.045,.066])rod(...[d,d+.008].map(k=>path.getPointAt(k/path.getLength()).toArray()),.027,C)
 for(const d of [.068,.085])rod(...[d,d+.008].map(k=>path.getPointAt(1-k/path.getLength()).toArray()),.027,C)
}
// Owner marked the port coaming. The tank inlet and concealed bends are inferred.
group('Fresh water fill and vent • estimated')
{
 const x=1.68,y=capHeight(x),z=-1.498
 const cap=new T.Group()
 cap.name='Water deck fill'
 cap.position.set(x,y,z)
 cap.rotation.z=Math.atan2(.031,heelX-.169)
 const start=root.children.length
 rod([0,-.065,0],[0,.003,0],.024,C)
 rod([0,-.002,0],[0,.006,0],.049,C)
 rod([0,.006,0],[0,.007,0],.037,K)
 rod([0,.007,0],[0,.009,0],.033,'637887')
 add(new T.TorusGeometry(.043,.0015,8,48),C,0,.006,0).rotation.x=P/2
 box(0,.01,0,.042,.003,.006,K,.001)
 for(let s of S)rod([s*.042,.006,0],[s*.042,.007,0],.003,K)
 for(let m of root.children.slice(start))cap.add(m)
 root.add(cap)
 // Stay forward of both port bins until below the lower liner.
 const line=[[x+.002,y-.046,z],[1.68,1.26,-1.496],[1.634,1.151,-1.49],
 [1.542,1.043,-1.488],[1.395,.868,-1.483],[1.316,.701,-1.49],
 [1.302,.506,-1.481],[1.368,.337,-1.432],
 [1.525,.19,-1.397],[1.708,.007,-1.393],[1.825,-.049,-1.31],[1.858,-.061,-1.144],
 // Cross behind the raised webs, then use the slot between tank and bed.
 [1.858,-.061,-.65],[1.858,-.061,-.44],[1.89,-.061,-.35],[1.96,-.061,-.321],
 [2.06,-.061,-.321],[2.47,-.061,-.321],[2.61,-.061,-.321],[3.18,-.077,-.321],[3.389,-.095,-.321],
 [tankFore+.084,-.099,-.311],[tankFore+.129,-.111,-.255],[tankFore+.153,-.225,-.227],
 [tankFore+.146,-.303,-.198],[tankFore+.116,-.311,-.15],
 [tankFore+.065,-.311,-.115],[tankFore-.005,-.311,-.115]]
 pipe(line,.023,W).name='Freshwater supply from deck'
 // Illustrative outlet on the port riser immediately below the deck fill.
 const skin=boat.getObjectByName('PortWindowStep1')
 skin.updateMatrixWorld(true)
 const hit=new T.Raycaster(V(1.779,y-.083,-2),V(0,0,1)).intersectObject(skin)[0]
 const n=hit.face.normal.clone().transformDirection(skin.matrixWorld)
 if(n.z>0)n.negate()
 const at=d=>hit.point.clone().addScaledVector(n,d).toArray()
 rod(at(-.068),at(0),.011,brass).name='FreshwaterVentTail'
 rod(at(-.003),at(.002),.021,B)
 rod(at(.002),at(.007),.019,C)
 rod(at(.007),at(.019),.012,K)
 rod(at(.019),at(.024),.016,C,.014).name='FreshwaterVentCap'
 // The upper tank port is confirmed. Follow the fill inboard of the stringer,
 // then along the forward side of its climb through the port coaming.
 const vent=[[tankFore-.005,-.05,-.115],[tankFore+.055,-.05,-.115],
  [tankFore+.089,-.047,-.176],[tankFore+.076,-.045,-.276],
  [3.389,-.042,-.321],[3.18,-.025,-.321],[2.61,-.011,-.321],
  [2.47,-.011,-.321],[2.06,-.011,-.321],[1.984,-.011,-.321],[1.93,-.011,-.35],
  [1.915,-.011,-.44],[1.915,-.011,-.66],[1.915,-.011,-1.146],[1.89,.004,-1.316],[1.76,.041,-1.397],
  [1.59,.22,-1.398],[1.431,.367,-1.432],[1.364,.52,-1.479],
  [1.38,.705,-1.49],[1.457,.868,-1.483],[1.607,1.043,-1.488],
  [1.701,1.151,-1.49],[1.754,1.249,-1.479],[1.779,1.304,-1.478],
  at(-.066),at(-.024)]
 pipe(vent,.014,W).name='FreshwaterVentHose'
 for(const d of [-.056,-.037])rod(at(d),at(d+.007),.016,C)

}

group('Slatted shelf • full locker width')
// Transverse battens tie each set of short slats to the uncut boards.
for(const v of [.064,.26,.456])box(.305,.8815,v,.336,.018,.024,'99613d',.002)
for(let j=0;j<7;j++){
 let x=.156+j*.0515
 const spans=j<2?[[-1.08,monitorStations[0]-.071],[monitorStations[0]+.071,monitorStations[1]-.071],[monitorStations[1]+.071,.655]]:[[-1.08,.655]]
 for(const [a,b] of spans)box(x,.90,(a+b)/2,.041,.019,b-a,j%2?'aa7147':'99613d',.003)

 for(let z of [-1.069,.644])rod([x,.9095,z],[x,.911,z],.003,C)
}
// Isolate the two feeds together with their endpoints for the cable view.
group('Battery leads • selector and cases')
root.add(...batteryParts)
distribution("battery")
const entry=[.18,.798,.67]
for(const s of S){
 add(new T.TorusGeometry(.034,.006,12,48),B,.18,.798,.67+s*.012,'EntryLip'+(s<0?'Inner':'Outer'))
}
add(new T.CylinderGeometry(.031,.031,.022,48,1,true),K,...entry,'EntrySleeve').rotateX(P/2)
for(const [i,s] of S.entries()){
 const x=.18+s*.012,post=.163+i*.326-.108, lug=selector.x+25*selector.unit+s*.02
 const red=i?'bd302b':'dc4937'
 rod([lug,selector.y,1.46],[lug,selector.y,1.488],.014,K)
 rod([lug,selector.y,1.487],[lug,selector.y,1.495],.009,'bc9558')
 // Drop into the engine room before turning aft below the sole.
 // Rise in the open gap between the tub and the boarding wall.
 const path=[[lug,selector.y,1.485],[lug,selector.y-.032,1.487],[lug,.748,1.481],[lug,.614,1.478],
  [lug-.012,.535,1.456],[lug-.072,.49,1.39],[.658+s*.014,.473,1.24],
  [.452+s*.014,.472,1.031],[x+.08,.472,.824],[x+.019,.502,.761],
  [x,.555,.741],[x,.62,.739],[x,.712,.739],[x,.776,.732],[x,.798,.704],
  [x,.798,.67],[x,.798,.632],[x,.798,post+.07],[x+.014,.808,post+.025],
  [.223,.822,post],[.262,.822,post]]
 add(new T.TubeGeometry(new T.CatmullRomCurve3(path.map(p=>V(...p))),240,.0085,10),red).name='SelectorFeed'+(i+1)
 rod([.231,.822,post],[.257,.822,post],.011,'942721')
}
// Generator seawater circuit. Positive Z is outboard on starboard.
group('Generator cooling • sea strainer and pump')
{
 const x=fuelAft-.091,z=1.185, bronze='b0884e', shell='b8d6dc', hose='ae4a39'
 const bottom=skinIntake('Generator',x,z)
 const axis=(h,r,c)=>rod([x,h[0],z],[x,h[1],z],r,c)
 ballValve('Generator',x,z,bottom,-.19,true)
 clips.push(openingClip(openings.at(-1)))
 axis([-.09,.144],.017,'dedbd0').name='IntakeRiser'
 for(const y of [.113,.131])axis([y,y+.008],.019,C)
 axis([.137,.183],.025,bronze)
 // Pale bowl, screened basket and ribbed inspection lid on a mounting bracket.
 box(x+.075,.263,z,.013,.223,.154,W,.004)
 box(x+.085,.263,z,.012,.223,.154,W,.003)
 box(x,.162,z,.163,.012,.15,W,.004)
 axis([.17,.305],.064,shell).name='SeaStrainer'
 axis([.304,.321],.07,K)
 axis([.321,.349],.076,C)
 axis([.349,.352],.065,'85a4af')
 box(x,.359,z,.122,.012,.014,C,.004).rotation.y=.62
 for(let i=0;i<16;i++){
  const a=i*P/8,pt=(r,y)=>[x+r*Math.sin(a),y,z+r*Math.cos(a)]
  rod(pt(.075,.325),pt(.075,.348),.004,H)
  rod(pt(.021,.353),pt(.063,.353),.0017,C)
 }
 axis([.352,.356],.021,C)
 rod([x,.266,z-.056],[x,.266,z-.101],.022,bronze)
 // Pump feet sit on the same bed as both tanks.
 const px=1.42,py=bedY+.094
 box(1.514,bedY+.008,0,.324,.016,.176,K,.004,'GeneratorPumpPlate')
 for(const s of S){
  for(const u of [1.446,1.612]){
   box(u,bedY+.03,.037*s,.035,.03,.049,B,.003)
   rod([u,bedY+.016,.071*s],[u,bedY+.024,.071*s],.006,C)
  }
 }
 rod([px+.04,py,0],[1.653,py,0],.056,'304951').name='GeneratorPumpMotor'
 for(const u of [1.481,1.617,1.633])rod([u,py,0],[u+.008,py,0],.058,C)
 box(1.555,py+.055,0,.089,.035,.072,K,.008)
 rod([px-.04,py,0],[px+.05,py,0],.064,bronze).name='GeneratorPumpHead'
 rod([px-.056,py,0],[px-.04,py,0],.049,C)
 rod([px,py,.045],[px,py,.077],.019,bronze)
 rod([px+.01,py,.074],[px-.049,py,.074],.017,bronze)
 rod([px-.076,py,0],[px-.055,py,0],.019,bronze)
 function waterLine(name,points,color,r=.013){
  const curve=new T.CatmullRomCurve3(points.map(p=>V(...p)))
  add(new T.TubeGeometry(curve,128,r,14),color).name=name
  for(const d of [.014,.032,curve.getLength()-.032,curve.getLength()-.014]){
   rod(curve.getPointAt((d-.003)/curve.getLength()).toArray(),curve.getPointAt((d+.003)/curve.getLength()).toArray(),r+.002,C)
  }
 }
 // Run beside the inner edges of the engine beds to clear the V8 feet.
 // Across the level bed the intake stays forward of the wet hose.
 const supply=genDeck+.021,wetY=genDeck+.042
 waterLine('StrainerToPump',[[x,.266,z-.096],[x,.266,1.031],[1.245,.237,.986],
  [1.253,.15,.961],[1.254,-.062,.939],[1.254,supply+.009,.895],
  [1.254,supply,.817],[1.254,supply,.49],[1.254,supply,.25],
  [1.261,py-.021,.129],[1.292,py,.084],[1.33,py,.074],[px-.047,py,.074]],hose)
 waterLine('PumpToOnan',[[px-.074,py,0],[1.31,py,0],[1.293,py-.019,-.054],
  [1.29,supply,-.153],[1.222,supply,-.32],[1.105,supply,-.377],
  [.994,supply,-.38],[.926,supply,-.362],[.856,supply,-.318],[.745,supply,-.318],
  [.656,supply,-.37],[.577,supply,-.379],
  [.485,-.099,-.348],[.426,.052,-.301],[.415,.206,-.293],
  [.415,.256,-.281],[.415,.268,-.244]],hose)
 // Wet exhaust drops into a waterlift beside the starboard engine.
 const outlet=hull(.59)[2][2],mx=.929,mz=1.295
 const drum=(a,b,r,c)=>rod([mx,a,mz],[mx,b,mz],r,c)
 box(mx,-.181,mz,.289,.028,.261,K,.009)
 for(const s of S)for(const t of S){
  const a=mx+s*.118,b=mz+t*.106
  rod([a,hull(a)[0][1]+b*.265/.922,b],[a,-.194,b],.015,K)
  rod([a,-.168,b],[a,-.159,b],.009,C)
 }
 drum(-.167,-.141,.118,'53585b')
 drum(-.141,.084,.111,'31373a').name='OnanWaterlift'
 drum(.084,.099,.116,'53585b')
 for(const h of [-.057,.059])drum(h,h+.012,.113,C)
 // The wet hose rounds the pulleys and enters the forward-inboard side.
 const inlet=r=>[mx+.71*r,wetY-.013+.008*(r-.169),mz-.7042*r],exit=h=>[mx-.023,h,mz+.055]
 rod(inlet(.094),inlet(.124),.039,K)
 rod(inlet(.12),inlet(.182),.03,K).name='WaterliftInlet'
 rod(exit(.09),exit(.147),.03,K).name='WaterliftOutlet'
 // Descend immediately after the elbow, maintaining fall into the side inlet.
 waterLine('OnanWetExhaust',[[.522,.318,.298],[.569,.298,.294],
  [.59,.24,.29],[.597,.04,.303],[.605,-.04,.326],[.622,wetY+.021,.353],
  [.646,wetY+.004,.354],[.675,wetY,.34],[.728,wetY-.002,.31],
  [.863,wetY-.004,.31],[.939,wetY-.005,.33],[1.047,wetY-.006,.338],
  [1.117,wetY-.007,.36],[1.163,wetY-.008,.529],
  [1.163,wetY-.01,.945],[1.126,wetY-.011,1.081],
  inlet(.235),inlet(.215),inlet(.169)],'282d30',.026)
 waterLine('OnanDischarge',[exit(.136),exit(.152),[mx-.051,.177,mz+.055],
  [.796,.182,1.335],[.674,.185,1.336],[.616,.187,1.346],[.59,.19,outlet-.081]],'282d30',.026)

 // Rubber-lined clips on short tabs, located from the hose centre lines.
 for(const [name,side] of [['PumpToOnan',-1],['OnanWetExhaust',1]]){
  const {path,radius}=root.getObjectByName(name).geometry.parameters
  for(const station of [.68,1.016]){
   const p=path.getSpacedPoints(1200).find(q=>side*q.z>.3&&side*(q.x-station)>=0)
   const base=p.y-radius-.003
   box(p.x,genDeck+.002,p.z-side*.016,.024,.004,.06,C,.002)
   box(p.x,(base+genDeck+.003)/2,p.z,.018,base-genDeck-.003,.019,K,.001)
   rod([p.x,genDeck+.004,p.z-side*.039],[p.x,genDeck+.009,p.z-side*.039],.006,F)
   for(const [w,r,c] of [[.01,.003,B],[.006,.004,C]])
    rod([p.x-w,p.y,p.z],[p.x+w,p.y,p.z],radius+r,c)
  }
 }

}

group('Berth equipment • water heater and AC')
{
 const base=.092, hx=7.55,hz=.11
 const ventX=footX-.014,ventWidth=.329
 box(ventX,.313,ventZ,.024,.291,ventWidth,C).name='ReturnFrame'
 box(ventX-.014,.313,ventZ,.009,.264,.3,K).name='BerthReturn'
 for(let i=0;i<16;i++)box(ventX-.021,.192+i*.016,ventZ,.009,.006,.295,C)
 const enamel='e1e4e3',blue='3277a4',dark='25292b'
 // Offset from the triangulated skin in 3D. A lateral inset alone
 // would leave too little room for the plywood at the rising bow.
 const equipmentStart=root.children.length
 const rise=.0146,top=base+rise,thick=.025
 const shell=boat.children[0].children.filter(m=>m.geometry.type==='BufferGeometry')
 const ray=new T.Raycaster()
 const clearance=inch+.001, bottom=top-thick, facets=[]
 for(const {geometry:g} of shell){
  const p=g.attributes.position
  const vertex=i=>V().fromBufferAttribute(p,g.index?g.index.getX(i):i)
  for(let i=0;i<(g.index?.count??p.count);i+=3){
   const tri=new T.Triangle(vertex(i),vertex(i+1),vertex(i+2))
   const bounds=new T.Box3().setFromPoints([tri.a,tri.b,tri.c]).expandByScalar(clearance)
   if(bounds.max.x>6.16 && bounds.min.y<=top && bounds.max.y>=bottom)facets.push({tri,bounds})
  }
 }
 // The hull flares outward above the lower face throughout this bay.
 function edge(x,sign){
  const local=facets.filter(({bounds:b})=>b.min.x<=x && x<=b.max.x)
  ray.set(V(x,bottom,0),V(0,0,sign))
  let lo=0,hi=Math.abs(ray.intersectObjects(shell,false)[0]?.point.z??0)
  const point=V(x,bottom,0),nearest=V()
  for(let i=0;i<19;i++){
   const w=(lo+hi)/2
   point.z=sign*w
   if(local.some(({tri,bounds})=>bounds.containsPoint(point)&&tri.closestPointToPoint(point,nearest).distanceTo(point)<clearance))hi=w
   else lo=w
  }
  return sign*lo
 }
 const portAt=x=>{
  const i=bed.findIndex(p=>p[0]>=x)
  if(i<0)return bed.at(-1)[1]
  if(!i)return bed[1][1]
  const [a,b]=bed[i-1],[u,v]=bed[i]
  return mix(b,v,(x-a)/(u-a))
 }
 const aft=bed[0][0]+.006,inside=x=>portAt(x)+.006
 const stations=[...new Set([...bed.slice(2).map(p=>p[0]),...seq(440,t=>mix(aft,8.36,t))])].sort((a,b)=>a-b)
 const pad=[]
 for(const x of stations){
  const w=edge(x,1)
  if(w<.015)break
  pad.push([x,w]);pad.unshift([x,Math.max(edge(x,-1),inside(x))])
 }
 // One open-sided service notch in the aft edge.
 const round=(x,z,a)=>seq(12,t=>[x+.03*Math.cos(a+t*P/2),z+.03*Math.sin(a+t*P/2)])
 pad.splice(pad.length/2,0,[aft,-.112],...round(aft+.122,-.082,-P/2),
  ...round(aft+.122,.377,0),[aft,.407])
 const board=new T.Shape(pad.map(p=>new T.Vector2(...p)))
 const finishEquipmentBase=captureLayer('EquipmentBase')
 const holes=[[7.774,.456,.022],...[hz-.138,hz+.138].map(z=>[hx-.27,z,.015])]
 for(const [x,z,r] of holes){
  const cut=new T.Path()
  cut.absarc(x,z,r,0,2*P,true)
  board.holes.push(cut)
  const collar=new T.TorusGeometry(r,.003,8,36)
  add(collar,K,x,base,z).rotation.x=P/2
 }
 const geo=new T.ExtrudeGeometry(board,{depth:thick,bevelEnabled:false,curveSegments:24})
 add(geo,blackPly,0,base,0,'BerthEquipmentBase').rotation.x=P/2
 finishEquipmentBase()
 panelPrinters.push(printPlywood)
 if(typeof document!=='undefined')printPlywood(document.createElement('canvas'))
 // Upright tank with black caps, service panel and plumbing on the aft face.
 const finishHeater=captureLayer('Heater')
 const heater=(a,b,r,c)=>rod([hx,a,hz],[hx,b,hz],r,c)
 heater(base,.111,.207,dark)
 heater(.111,.449,.204,enamel).name='BerthWaterHeater'
 heater(.449,.467,.21,dark)
 box(hx-.205,.282,hz,.029,.232,.115,B,.013)
 box(hx-.221,.28,hz,.004,.158,.092,blue)
 box(hx-.224,.286,hz,.003,.119,.084,W)
 for(let i=0;i<5;i++)box(hx-.226,.32-i*.011,hz,.002,.004,.064,blue)
 for(const side of S){
  const u=hz+.138*side
  rod([hx-.141,.258,u],[hx-.196,.258,u],.018,brass)
  rod([hx-.188,.258,u],[hx-.208,.258,u],.014,side>0?R:blue)
  pipe([[hx-.202,.258,u],[hx-.243,.258,u],[hx-.27,.19,u],[hx-.27,base,u]],.009,side>0?R:blue).name=side>0?'HeaterHotPort':'HeaterColdPort'
 }
 pipe([[hx-.197,.378,.184],[hx-.233,.398,.269],[hx-.23,.406,.47],[hx,.412,.518],[hx+.22,.376,.478],[hx+.224,.087,.456]],.013,B)
 finishHeater()
 const acStart=root.children.length
 // Marine Air Vector Compact drawing M1020036L, standard VCP/M16K.
 // Local X is depth from intake, +Z is the blower end of the pan.
 const depth=12*inch,width=20.25*inch,half=width/2,height=13.63*inch
 const panH=2*inch,motorEnd=depth+4*inch,cap=base+height
 box(depth/2,base+.003,0,depth,.006,width,C,.002,'BerthACPan')
 for(const sign of S){
  box(depth/2,base+panH/2,sign*(half-.002),depth,panH,.004,C,.001)
  box(depth/2+sign*(depth/2-.002),base+panH/2,0,.004,panH,width-.008,C,.001)
  for(const x of [.046,.258]){
   box(x,base+.027,sign*(half+.003),.026,.054,.004,C)
   box(x,base+.002,sign*(half+.014),.026,.004,.023,C)
   rod([x,base+.004,sign*(half+.016)],[x,base+.009,sign*(half+.016)],.005,K)
  }
 }
 // Finned evaporator and folded metal shroud with enclosed condenser.
 box(.057,.276,.085,.111,.292,.323,dark,.004,'BerthACCoil')
 for(let i=0;i<62;i++)box(-.001,.279,-.066+i*.005,.004,.27,.0018,C)
 for(const sign of S)box(.068,.28,.085+sign*.163,.136,.301,.009,enamel,.002)
 box(.068,cap-.006,.085,.136,.012,.337,enamel,.003,'VectorShroud')
 box(.121,.278,.085,.022,.289,.321,enamel,.005)
 // Centrifugal scroll, square top discharge and outboard motor.
 const fanY=.243,fanZ=.137
 const shaft=(a,b,r,c)=>rod([a,fanY,fanZ],[b,fanY,fanZ],r,c)
 shaft(.13,.145,.118,C)
 shaft(.145,.302,.113,enamel).name='VectorBlower'
 box(.223,.342,.089,.154,.132,.145,enamel,.014)
 box(.223,.409,.089,.164,.008,.155,C,.003)
 box(.223,.414,.089,.14,.002,.132,dark,0,'BlowerOutlet')
 shaft(.302,.315,.064,C)
 shaft(.315,motorEnd-.008,.056,K).name='BlowerMotor'
 for(const x of [.319,.37,motorEnd-.014])shaft(x,x+.005,.057,C)
 shaft(motorEnd-.008,motorEnd-.003,.054,enamel)
 shaft(motorEnd-.003,motorEnd,.018,C)
 for(let i=0;i<8;i++){
  const a=i*P/4
  box(motorEnd-.002,fanY+.04*Math.cos(a),fanZ+.04*Math.sin(a),.003,.009,.021,dark,.001).rotation.x=a
 }
 // Rotary compressor on three rubber mounts and a separate electrical box.
 const cx=.231,cz=-.15
 const drum=(a,b,r,c)=>rod([cx,a,cz],[cx,b,cz],r,c)
 for(let i=0;i<3;i++){
  const a=i*2*P/3,x=cx-.077*Math.cos(a),u=cz+.077*Math.sin(a)
  rod([x,.098,u],[x,.122,u],.012,dark)
  rod([x,.122,u],[x,.13,u],.006,C)
  rod([cx,.119,cz],[x,.119,u],.007,C)
 }
 drum(.115,.128,.07,dark)
 drum(.128,.35,.066,'353c40').name='BerthACCompressor'
 drum(.34,.345,.067,K)
 add(new T.SphereGeometry(.066,32,16),'353c40',cx,.35,cz).scale.y=.295
 box(cx,.38,cz,.068,.031,.052,dark,.012)
 box(.056,.275,-.17,.102,.261,.158,enamel,.007,'VectorElectricalBox')
 box(.109,.275,-.17,.005,.252,.149,C,.002)
 for(const s of S)for(const t of S)rod([.111,.275+s*.112,-.17+t*.063],[.115,.275+s*.112,-.17+t*.063],.003,K)
 const copper='b57950'
 rod([.14,.163,-.207],[.14,.318,-.207],.021,brass)
 pipe([[cx,.35,-.187],[cx,.401,-.187],[.143,.401,-.187],[.14,.318,-.207]],.008,copper)
 pipe([[.14,.163,-.207],[.14,.15,-.194],[.14,.165,-.124],[.14,.36,-.12],[.128,.37,-.074]],.007,copper)
 pipe([[.204,.348,-.112],[.204,.381,-.112],[.16,.391,-.101],[.13,.391,-.07]],.006,copper)
 for(const y of [.164,.393])rod([.13,y,-.047],[.212,y,-.047],.012,brass)

 // Keep the original lateral alignment and move the whole tray forward
 // along the boat axis, independent of the angled coil and fixed grille.
 const angle=P/3,cos=Math.cos(angle),sin=Math.sin(angle)
 const rimX=ventX+.012,rimZ=ventZ+ventWidth/2
 const outerX=6.211+acShift,outerZ=rimZ+(6*inch+.003-(outerX-rimX)*cos)/sin
 const unit=new T.Group()
 unit.name='BerthAirConditioner'
 for(const m of root.children.slice(acStart))unit.add(m)
 unit.rotation.y=-angle
 unit.position.set(outerX+5*inch+.2225*sin,0,outerZ-.2225*cos)
 root.add(unit)
 for(const m of root.children.slice(equipmentStart))m.position.y+=rise

 // The pump and gravity drain are distinct from the generator circuit.
 group('AC plumbing • cooling supply and condensate')
 const at=(x,y,z)=>unit.localToWorld(V(x,y,z)).toArray()
 function line(name,path,r,color){
  const curve=new T.CatmullRomCurve3(path.map(p=>V(...p)))
  add(new T.TubeGeometry(curve,240,r,12),color).name=name
  for(const d of [.024,.04,curve.getLength()-.035,curve.getLength()-.018])
   rod(curve.getPointAt((d-.003)/curve.getLength()).toArray(),curve.getPointAt((d+.003)/curve.getLength()).toArray(),r+.002,C)
 }
 line('ACCoolingSupply',[[4.837,-.246+sumpLift,-.076],[4.84,-.246+sumpLift,-.049],[4.852,-.243+sumpLift,-.007],
  [4.889,-.179,.069],[4.924,-.159,.144],[4.947,-.146,.214],[4.971,-.14,.259],[5.003,-.14,.265],[5.125,-.14,.265],
  [5.93,-.14,.265],[6.036,-.14,.265],[6.134,-.14,.265],[6.324,-.077,.142],
  [6.513,-.019,.102],[6.556,.049,.098],[6.562,.107,.098],
  [6.606,.158,.099],[6.81,.182,.118],[6.984,.194,.157],
  at(-.072,.188,-.299),at(.05,.191,-.311),at(.294,.187,-.31),
  at(.35,.183,-.24),at(.358,.175,-.098),at(.319,.169,-.048),at(.193,.164,-.047)],.015,'e1d6b6')
 // Estimated starboard discharge, normal to the hull beside the berth.
 ray.set(V(6.84,.235,0),V(0,0,1))
 const hit=ray.intersectObjects(shell,false)[0]
 const normal=hit.face.normal.clone()
 if(normal.z<0)normal.negate()
 const port=d=>hit.point.clone().addScaledVector(normal,d).toArray()
 rod(port(-.092),port(.009),.019,brass)
 rod(port(-.011),port(.008),.034,C,.031).name='ACCoolingOutlet'
 rod(port(.008),port(.0095),.021,B)
 rod(port(.0095),port(.01),.014,'11151a')
 const rim=add(new T.TorusGeometry(.024,.003,10,40),C,...port(.008))
 rim.quaternion.setFromUnitVectors(V(0,0,1),normal)
 // Straight off the upper condenser port, then aft to the hull fitting.
 line('ACCoolingDischarge',[at(.193,.393,-.047),at(.3,.389,-.047),at(.436,.377,-.043),
  [7.109,.352,.906],[7.053,.311,1.094],[6.887,.278,1.21],
  port(-.137),port(-.081)],.015,'e1d6b6')
 // Only the cooling supply and the gravity drain use the shared notch.
 rod(at(.085,.121,half-.005),at(.085,.121,half+.032),.014,H).name='ACPanDrainFitting'
 rod(at(.085,.121,half+.003),at(.085,.121,half+.008),.017,C)

 line('ACCondensateDrain',[at(.085,.121,half+.021),at(.085,.12,half+.038),
  [6.608,.133,.608],[6.564,.131,.57],[6.532,.129,.49],
  [6.522,.126,.397],[6.531,.115,.354],[6.531,.076,.345],
  [6.497,.009,.343],[6.302,-.048,.336],[6.173,-.086,.318],
  [6.093,-.096,.302],[6.036,-.102,.302],[5.916,-.115,.302],[5.103,-.179,.302],
  [5.003,-.186,.302],[4.948,-.192,.287],[4.855,-.207,.254],[4.71,-.226,.26],
  [4.658,-.238,.247],[4.645,-.301+sumpLift,.219]],.011,'f1e6c5')
}

// Each sink drains athwartships at its own basin station.
group('Sinks and drains • galley and head')
root.add(...sinkParts)
for(const side of S){
 const galley=side>0, name=galley?'Galley':'Head'
 const {x,z}=root.getObjectByName(galley?'GalleyBasin':'HeadBowl').position
 const y=galley?.923-basinDepth:headBottom
 const skin=boat.children[0].children.filter(m=>m.name.endsWith('CreamHull2'))
 const hit=new T.Raycaster(V(x,.19,0),V(0,0,side)).intersectObjects(skin,false)[0]
 const outlet=d=>[x,hit.point.y,hit.point.z+d*side]
 rod([x,y-.015,z],[x,y-.004,z],.031,C)
 rod([x,y-.079,z],[x,y-.01,z],.018,C)
 // Vertical at the tailpiece, horizontal into the through-hull barb.
 const curve=new T.CubicBezierCurve3(V(x,y-.061,z),V(x,y-.29,z),
  V(...outlet(-.24)),V(...outlet(-.048)))
 add(new T.TubeGeometry(curve,96,.016,12),'ded8bc').name=name+'SinkDrain'
 rod(outlet(-.067),outlet(.008),.019,brass)
 rod(outlet(-.006),outlet(.014),.033,C).name=name+'DrainPort'
 rod(outlet(.014),outlet(.017),.019,B)
 for(const d of [.012,.026,curve.getLength()-.015,curve.getLength()-.029])
  rod(...[-.004,.004].map(v=>curve.getPointAt((d+v)/curve.getLength()).toArray()),.0185,C)
}

group('Fuel selectors • pickups and engine filters')
{
 const side=s=>s<0?'Port':'Starboard'
 const bronze='b98d4f',red='ab4936'
 function line(name,points){
  const curve=new T.CatmullRomCurve3(points.map(p=>V(...p)))
  add(new T.TubeGeometry(curve,100,.009,12),red).name=name
  const length=curve.getLength()
  for(const d of [.017,length-.017]){
   rod(...[-.004,.004].map(v=>curve.getPointAt((d+v)/length).toArray()),.011,C)
  }
 }
 box(1.328,.404,0,.012,.148,fuelGap,C,.005,'FuelSelectorPanel')
 for(const s of S){
  const z=s*.049,name=side(s)
  box(1.35,.404,s*.098,.055,.148,.008,C,.002)
  for(const y of [.343,.464])rod([1.317,y,s*.089],[1.325,y,s*.089],.005,K)
  box(1.318,.417,z,.009,.102,.083,B,.005)
  box(1.357,.396,z,.05,.093,.043,bronze,.006,name+'SelectorBody')
  rod([1.293,.418,z],[1.342,.418,z],.026,bronze)
  rod([1.286,.418,z],[1.295,.418,z],.022,K)
  rod([1.28,.418,z],[1.294,.418,z],.009,C)
  box(1.283,.418,z+s*.017,.012,.011,.041,R,.004,name+'SelectorHandle')
  for(const t of S)box(1.312,.418,z+t*.033,.003,.004,.009,W)
  box(1.312,.45,z,.003,.009,.004,W)
  for(const y of [.37,.427])rod([1.375,y,z],[1.403,y,z],.012,bronze)
  // Two pickup elbows per tank. Keep the crossover feeds at different heights.
  for(const cross of [false,true]){
   const x=cross?(s<0?1.554:1.576):1.467
   const pickup=name+(cross?'Cross':'Direct')
   const w=s*(cross?.932:.632)
   rod([fillX,.447,w],[fillX,.49,w],.016,bronze).name=pickup
   rod([fillX,.484,w],[fillX+.039,.484,w],.012,bronze).name=pickup+'Elbow'
   const h=s<0?.407:.343
   const bend=cross?[[x,.481,s*.11],[x,.466,s*.074],[x,h,s*.019],[x-.021,h,-s*.04],[1.479,.37,-z]]:
    [[x,.482,s*.108],[x-.008,.455,s*.064],[1.437,.427,z]]
   line(pickup+'Feed',[[fillX+.033,.484,w],[x-.014,.484,w-.022*s],[x,.482,w-.081*s],[x,.476,s*.31],[x,.477,s*.24],...bend,[1.395,cross?.37:.427,cross?-z:z]])
  }
  // Both MerCruisers carry the separator at their forward starboard corner.
  const f=.713*s+.412
  box(.941,.16,f-.065,.124,.057,.151,K,.004)
  box(1.019,.193,f,.104,.039,.093,K,.009,name+'FilterHead')
  rod([1.019,.047,f],[1.019,.176,f],.045,W).name=name+'FuelFilter'
  for(const [y,c] of [[.05,C],[.09,'426589'],[.161,B]])rod([1.019,y,f],[1.019,y+.009,f],.046,c)
  for(const t of S)rod([1.019,.21,f+t*.032],[1.019,.218,f+t*.032],.006,C)
  rod([1.063,.193,f],[1.104,.193,f],.012,bronze).name=name+'FilterInlet'
  rod([1.357,.36,z],[1.357,.323,z],.013,bronze)
  rod([1.357,.326,z],[1.295,.326,z],.012,bronze).name=name+'SelectorOutlet'
  line(name+'ToFilter',[[1.304,.326,z],[1.253,.326,z],[1.214,.323,s*.104],
   [1.187,.313,s*.205],...(s>0?[[1.179,.312,.53],[1.173,.311,.94]]:[]),
   [1.132,.274,f-.031*s],[1.124,.211,f],[1.096,.193,f]])
 }
}

group('Onan • starboard fuel supply')
{
 const z=.344
 rod([fillX,.446,z],[fillX,.489,z],.016,brass).name='MCCKPickup'
 rod([fillX,.483,z],[fillX-.039,.483,z],.011,brass)
 const fuel=pipe([[fillX-.033,.483,z],[1.29,.479,z],[1.24,.458,.327],[1.165,.416,.277],
   [1.139,.317,.223],[1.107,.182,.216],[1.072,.166,.216],[1.028,.166,.216]],.008,'ab4936')
 fuel.name='MCCKFuelFeed'
 for(const x of [1.044,1.058])rod([x,.166,.216],[x+.007,.166,.216],.01,C)
}

// Four independent control runs. The shift interrupter and the lower
// cable belong to each engine, downstream of its remote shift cable.
group('Controls • twin shift and throttle')
{
 const red='c84532',ink='202732',bronze='d1a25a',metal='89939b'
 // Two parallel control units are carried by stamped side plates.
 const firstControl=root.children.length
 const bx=binnacleX+helmAdvance,by=mountY+dashLift,bz=binnacleZ
 const plate='a79368',steel='7b828b'
 const socket=(s,t)=>[bx,by-.185,bz+s*(.018+t*.009)]
 box(bx,by-.012,bz,.11,.006,.113,ink,.002,'MorseRetainer')
 for(const s of S){
  const side=s<0?'Port':'Starboard',z=bz+s*.046
  const shape=new T.Shape([[-.043,-.014],[.043,-.014],[.035,-.161],[.032,-.169],[-.032,-.169],[-.036,-.161]].map(p=>new T.Vector2(...p)))
  for(const u of [-1,1])for(const h of [.027,.111,.126,.159]){
   const hole=new T.Path();hole.absarc(u*.028,-h,.003,0,2*P,true);shape.holes.push(hole)
  }
  add(new T.ExtrudeGeometry(shape,{depth:.0024,bevelEnabled:false,curveSegments:6}),plate,bx,by,z-.0012,side+'MorsePlate')
  for(const t of S){
   rod([bx+t*.013,by-.046,z],[bx+t*.01,by-.114,z],.0037,plate)
   rod([bx+t*.045,by,z+s*.004],[bx+t*.045,by-.025,z+s*.004],.003,C)
   add(new T.CylinderGeometry(.005,.005,.005,6),steel,bx+t*.045,by-.018,z+s*.004)
  }
  box(bx,by-.025,bz+s*.019,.057,.046,.034,steel,.006,side+'MorseDrive')
  box(bx,by+.014,bz+s*.019,.036,.04,.029,ink,.003)
  rod([bx,by-.039,bz+s*.002],[bx,by-.039,z+s*.005],.006,plate)
  for(const t of S){
   const [x,y,w]=socket(s,t),id=side+(t===1?'MorseShift':'MorseThrottle')
   const u=bx+t*.013
   rod([u,by-.039,w],[x,by-.083,w],.0055,t===1?ink:plate)
   rod([bx,by-.04,w],[u,by-.039,w],.007,ink)
   rod([x,by-.082,w-.006],[x,by-.082,w+.006],.004,plate)
   rod([x,by-.083,w],[x,by-.14,w],.003,C)
   rod([x,by-.086,w],[x,by-.095,w],.004,ink)
   box(x,by-.15,w,.046,.037,.017,ink,.003,id+'Clamp')
   rod([x,by-.163,w],[x,y,w],.0065,C).name=id+'Ferrule'
  }
  for(const h of [.141,.159])rod([bx,by-h,bz],[bx,by-h,z+s*.005],.004,steel)
 }
 const mountPivot=V(bx,by,bz)
 rakeControl(firstControl,mountPivot)
 function cable(name,points,color,r=.005){
  const path=new T.CatmullRomCurve3(points.map(p=>V(...p)))
  const m=add(new T.TubeGeometry(path,Math.ceil(path.getLength()*65),r,10),color,0,0,0,name)
  return path
 }
 function band(path,d,r,c){
  const p=u=>path.getPointAt(u/path.getLength()).toArray()
  rod(p(d),p(d+.014),r,c)
 }
 // Use the gap outboard of the companionway bulkhead (z > 1.435).
 const passX=1.766,passY=.392,passZ=1.50
 for(const x of [passX-.018,passX+.018])
  add(new T.TorusGeometry(.027,.005,10,36),B,x,passY,passZ,'ControlGrommet').rotation.y=P/2
 add(new T.CylinderGeometry(.028,.028,.036,32,1,true),K,passX,passY,passZ).rotation.z=P/2
 box(passX,passY,1.453,.032,.046,.04,C,.003)
 for(const s of S){
  const side=s<0?'Port':'Starboard',z=.713*s
  const p=(x,y,d)=>[x,y,z+d]
  // Mount the plate vertically against each engine's starboard riser.
  // Rotate the entire flat linkage together so its studs face starboard.
  const plateStart=root.children.length
  const pin=(x,d,y,r,c=C)=>rod(p(x,y,d),p(x,y+.009,d),r,c)
  // Angle feet fasten the stamped bracket to the riser.
  for(const x of [.38,.475]){
   box(...p(x,.398,.316),.028,.037,.062,metal,.003)
   for(const d of [.292,.34])pin(x,d,.421,.006)
  }
  box(...p(.456,.419,.316),.252,.008,.121,ink,.004,side+'ShiftPlate')
  for(const d of [.257,.375])box(...p(.456,.429,d),.249,.015,.004,metal,.001)
  // Rocker, pivot, clevis studs, barrel retainers and threaded ends.
  box(...p(.545,.435,.316),.024,.008,.101,metal,.003,side+'ShiftLever')
  pin(.545,.316,.439,.012,bronze)
  pin(.545,.316,.448,.007)
  for(const d of [.284,.348]){
   box(...p(.393,.435,d),.026,.025,.029,metal,.003)
   rod(p(.343,.447,d),p(.405,.447,d),.0075,ink)
   rod(p(.405,.447,d),p(.54,.447,d),.0035,C)
   rod(p(.482,.447,d),p(.545,.447,d),.0065,metal)
   pin(.393,d,.444,.01,bronze)
   pin(.393,d,.453,.006)
   pin(.545,d,.439,.009,bronze)
   pin(.545,d,.448,.007)
   rod(p(.535,.457,d),p(.557,.457,d),.0014,C)
  }
  box(...p(.455,.434,.315),.046,.019,.019,B,.002,side+'InterruptSwitch')
  rod(p(.44,.445,.314),p(.505,.445,.323),.003,C)
  pin(.505,.323,.441,.007,K)
  for(const t of S)rod(p(.505,.436,.323),p(.538,.436,.323+t*.02),.0045,metal)
  const spring=seq(125,t=>p(.351+t*.069,.437+.005*Math.sin(t*24*P),.317+.005*Math.cos(t*24*P)))
  add(new T.TubeGeometry(new T.CatmullRomCurve3(spring.map(a=>V(...a))),144,.0013,7),C)
  for(const x of [.351,.42])pin(x,.317,.425,.005)
  const mount=new T.Group()
  mount.name=side+'ShiftAssembly'
  mount.add(...root.children.slice(plateStart))
  mount.rotation.x=P/2
  mount.position.set(0,.416+z+.316,z+.18-.419)
  root.add(mount)
  const barrel=d=>p(.343,.416+.316-d,.208)
  for(const x of [.38,.475])box(...p(x,.373,.219),.027,.018,.091,metal,.004)
  // Carburetor throttle linkage on the port side of each flame arrestor.
  box(...p(.561,.342,-.143),.153,.026,.053,metal,.004,side+'ThrottleBracket')
  rod(p(.607,.33,-.108),p(.607,.33,-.17),.012,K)
  rod(p(.607,.33,-.163),p(.594,.379,-.163),.007,metal)
  box(...p(.503,.361,-.163),.021,.038,.018,K,.002)
  rod(p(.594,.379,-.163),p(.45,.379,-.163),.0035,C)
  for(const x of [.594,.503])rod(p(x,.379,-.175),p(x,.379,-.151),.008,bronze)
  for(const t of S){
   const shift=t===1,col=shift?(s>0?'3576ae':ink):red,dy=s*.008,dz=t*.008
   // Descend at the Morse ferrules, sweep aft at the helm sole,
   // then enter the starboard wing and drop behind the panel.
   const corner=shifterAft+helmAdvance,drop=panelAft-.075+dz
   const h=passY-dz,w=passZ+dy,level=2.041-dz
   const start=rakePoint(V(...socket(s,t)),mountPivot).toArray()
   const trunk=[start,[start[0]+.027,start[1]-.032,start[2]],
    [3.971+dz,2.21,start[2]],[3.957+dz,2.125-dz,start[2]],
    [3.916,level+.026,1.213+dy],[3.85,level+.003,1.213+dy],
    [3.725,level,1.213+dy],[corner+.175,level,1.228+dy],
    [corner+.094+dy,level,1.269+dy],[corner+.047+dy,level,1.333],
    [corner-.022+dy,level,1.396+dy],[corner-.14,level,1.424+dy],
    [3.03,level,1.424+dy],[2.61,level,1.424+dy],
    [drop+.15,level,1.424+dy],[drop+.062,level-.01,1.42+dy],
    [drop+.012,1.993,1.412+dy],[drop,1.874,1.410+dy],[drop,1.608,1.444+dy],
    [drop,1.39,1.47+dy],[drop,1.31,w],[drop,1.081,w],[drop,.701,w],
    [drop-.049,.513-dz,w],[2.047,h+.028,w],[1.91,h,w],[passX,h,w],[1.66,h,w]]
   // Carry the full bundle aft before peeling off at each V8.
   const aft=.123-dy*1.5
   const route=[...trunk,[1.45,h,1.454+dy],[1.17,h,1.436+dy],[.72,h,1.436+dy],
    [.396,h,1.436+dy],[.208-dy,h,1.389+dy],[aft,h,1.287]]
   if(s<0)for(const [lateral,y] of [[1.08,.355],[.84,.333],[.675,.32],[.52,.305],[.435,.258],[.22,.258],[0,.258],[-.17,.26],[-.28,.32]])route.push([aft,y-dz,lateral])
   if(shift)route.push(p(aft+.024,.38,.349),p(.218,.389,.245),p(.283,.385,.21),barrel(.348))
   else route.push(p(aft+.009,.4,.355),p(.181,.42,.253),p(.219,.415,.128),p(.235,.411,-.046),
    p(.277,.416,-.143),p(.362,.402,-.163),p(.412,.379,-.163),p(.45,.379,-.163))
   const run=cable(side+(shift?'RemoteShift':'RemoteThrottle'),route,col)
   for(const gap of [.04,run.getLength()-.045])band(run,gap,.007,s<0?'4b94c1':'e3ab44')
   band(run,run.getLength()-.016,.0065,C)
  }
  // MerCruiser 90-860172011 p.97, V6/V8 fig. 74901. Both engines
  // turn to their own starboard side. Coordinates are visual estimates.
  const lower=cable(side+'DriveShift',[
    p(-.21,-.113,.078),p(-.111,-.102,.091),p(.036,-.068,.103),
    p(.113,-.101,.152),p(.22,-.119,.183),p(.301,-.173,.212),
    p(.385,-.213,.229),p(.433,-.239,.229),p(.399,-.288,.244),
    p(.297,-.249,.247),p(.178,-.146,.247),p(.114,.038,.241),
    p(.081,.174,.25),p(.073,.265,.205),p(.102,.372,.212),
    p(.157,.427,.196),p(.226,.446,.2),p(.28,.448,.208),barrel(.284)],'3a4857',.0055)
  band(lower,lower.getLength()-.029,.0075,C)
  for(let j=0;j<8;j++)band(lower,.017+j*.012,.0105+(j%2)*.0025,K)
 }
}

// Photo reference, port of the port 350. No inferred bank or AC runs.
group('Battery charger • Professional Mariner NEWPRO 20/35')
{
 const x=.845,z=-1.229,top=.178,blue='83a9b7',rim='638897',dark='172833'
 // Estimated support from port stringer. Long axis runs fore and aft.
 box(x,-.01,-1.201,.34,.02,.3,K,.006,'ChargerShelf')
 for(const u of [-.12,.12]){
  box(x+u,(engineBedY-.02)/2,-1.05,.024,-.02-engineBedY,.026,K,.002)
  rod([x+u,-.096,-1.059],[x+u,-.018,-1.307],.009,K)
 }
 box(x,.089,z,.305,.178,.203,blue,.004,'NewproCase')
 box(x-.123,.09,z,.002,.177,.204,rim)
 box(x-.126,top,z,.003,.001,.199,rim)
 for(const a of [-1,1])for(const b of [-1,1]){
  const u=x+a*.159,v=z+b*.074
  box(u,.003,v,.023,.006,.029,rim,.002)
  rod([u,.005,v],[u,.009,v],.005,C)
 }
 // Combine the perforation faces on the lid and folded sidewalls.
 const verts=[]
 function vent(u,v,side){
  const point=(a,b)=>side?[x+u+a,v+b,z+side*.1018]:[x+u+a,top+.0003,z+v+b]
  const at=i=>point(.0024*Math.cos(i*P/6),.0024*Math.sin(i*P/6))
  for(let i=0;i<12;i++)verts.push(...point(0,0),...at(i),...at(i+1))
 }
 for(let i=0;i<14;i++){
  for(let j=0;j<10;j++)for(const s of S)vent(.019+i*.0086,s*(.012+j*.0084),0)
  for(let j=0;j<16;j++)for(const s of S)vent(.019+i*.0086,.025+j*.0084,s)
 }
 const holes=new T.BufferGeometry()
 holes.setAttribute('position',new T.Float32BufferAttribute(verts,3))
 holes.computeVertexNormals()
 add(holes,dark,0,0,0,'NewproVents')
 // DC ammeter and enamel data plate, read looking aft.
 const mx=x-.024
 box(mx,top+.002,z,.042,.005,.069,dark,.002,'NewproAmmeter')
 box(mx,top+.005,z,.035,.002,.061,'efe6cc',.0009)
 const dial=(a,r)=>[mx+.023-r*Math.cos(a),top+.0064,z-r*Math.sin(a)]
 for(let i=0;i<=35;i++){
  const a=(i/35-.5)*1.36
  rod(dial(a,.035),dial(a,i%5?.033:.030),.00035,K)
 }
 rod(dial(-.64,.009),dial(-.64,.034),.00065,R)
 box(x-.082,top+.001,z,.059,.002,.15,'22548c',.001,'NewproLabel')
 function print(str,u,h){
  for(const [i,ch] of [...str].entries())for(const stroke of (glyph[ch]||'').split(' ')){
   let last
   for(const digit of stroke){
    const n=parseInt(digit,16),point=[x+u+(Math.floor(n/3)-2)*h,top+.0024,z-((i-(str.length-1)/2)*3.55+n%3-1)*h]
    if(last)rod(last,point,.255*h,W)
    last=point
   }
  }
 }
 print('PROFESSIONAL MARINER',-.102,.00155)
 print('NEWPRO 20/35',-.088,.0025)
 print('35 AMP 12V',-.072,.00225)
 print('3 BANK',-.06,.00145)
 for(const d of [-.064,-.049]){
  rod([x-.151,.117,z+d],[x-.161,.117,z+d],.007,K)
  pipe([[x-.16,.117,z+d],[x-.186,.116,z+d],[x-.205,.098,z+d-.007],[x-.218,.07,z+d-.014]],.004,'df702e').name='UntracedLead'
 }
}

// Upper starboard cabinet. The concealed elbow and branch length are estimates.
group('AC air supply • blower to galley splitter')
{
 const {y,z,w,h}=galleyAir,wall=berthWall+.057,faceX=2*riserX-wall-.006
 const black='222325',rubber='1b1d20'
 box(wall+.003,y,z,.006,h+.038,w+.024,black,.002,'SplitterFlange')
 box((wall+.006+faceX)/2,y,z,faceX-wall-.006,h,w,black,.006,'GalleySplitter')
 for(const s of S)for(const t of S){
  const a=y+s*(h/2+.009),b=z+t*(w/2-.006)
  rod([wall+.006,a,b],[wall+.01,a,b],.0045,C)
 }
 for(const dy of [-.086,.086])
  rod([wall+.074,y+dy,z-w/2],[wall+.074,y+dy,z-w/2-.004],.004,C)
 // Mold shallow corrugations into the flex itself.
 function flex(name,points,r){
  const path=new T.CatmullRomCurve3(points.map(a=>V(...a)))
  const n=Math.round(path.getLength()/.016)*6,segments=24
  const geo=new T.TubeGeometry(path,n,r,segments),p=geo.attributes.position
  for(let i=0;i<=n;i++){
   const center=path.getPointAt(i/n)
   for(let j=0;j<=segments;j++){
    const k=i*(segments+1)+j
    const v=V().fromBufferAttribute(p,k).sub(center)
    v.multiplyScalar(1+.0028/r*Math.cos(2*P*(i/6-j/segments))).add(center)
    // The low-profile outlet transitions to round flex beyond the scroll.
    if(name==='BlowerDuct'){
     const t=T.MathUtils.smoothstep(i/n*path.getLength(),.125,.29)
     v.sub(center).multiplyScalar(mix(.8,1,t)).add(center)
     v.y=center.y+(v.y-center.y)*mix(.39,1,t)
    }
    p.setXYZ(k,v.x,v.y,v.z)
   }
  }
  geo.computeVertexNormals()
  add(geo,rubber,0,0,0,name)
 }
 const outlet=boat.getObjectByName('BlowerOutlet')
 const start=outlet.getWorldPosition(V())
 // Low clearance below the berth. Turn aft before rising at the hull.
 const boot=box(start.x,start.y+.004,start.z,.158,.069,.158,black,.013,'BlowerElbow')
 boot.rotation.y=outlet.parent.rotation.y
 const inlet=z+w/2
 flex('BlowerDuct',[start.toArray(),[6.785,.432,.707],[6.714,.38,.833],
  [6.604,.345,1.003],[6.481,.345,1.02],[6.38,.345,1.037],
  [6.273,.395,1.106],[riserX,.524,1.138],[riserX,.705,riserZ],
  [riserX,.896,riserZ],[riserX,1.031,riserZ],[riserX,1.123,1.14],
  [riserX,1.161,1.093],[riserX,y,inlet]],ductRadius)
 rod([riserX,y,inlet],[riserX,y,inlet+.018],ductRadius+.003,black)
 rod([riserX,y,inlet+.018],[riserX,y,inlet+.026],ductRadius+.004,C)
 // Turn forward and move inboard to clear the sloping headliner.
 const bx=riserX,by=y+h/2
 const {x:fx,y:fy,z:fz,r,depth}=cabinOutlet
 flex('SplitterBranch',[[bx,by,z],[bx,by+.029,z],[bx+.026,1.407,z-.009],
  [6.335,1.41,.945],[6.474,fy,fz],[6.57,fy,fz],[fx-depth,fy,fz]],r)
 rod([bx,by,z],[bx,by+.012,z],.05,black)
 rod([bx,by+.012,z],[bx,by+.019,z],.05,C)
 // Revolve a stepped plastic flange and socket around the forward axis.
 const beige='dfcba7',lip='c6af8b'
 function ring(profile,color,name){
  const shape=profile.map(([radius,offset])=>new T.Vector2(radius,offset))
  add(new T.LatheGeometry([...shape,shape[0]],64),color,fx,fy,fz,name).rotation.z=-P/2
 }
 ring([[.043,-.035],[.049,-.035],[.049,.001],[.066,.001],[.067,.004],
  [.066,.008],[.063,.011],[.052,.011],[.048,.008],[.043,.008]],beige,'StateroomVent')
 ring([[.043,.007],[.049,.007],[.049,.012],[.047,.015],[.043,.015]],lip,'VentLouverRing')
 rod([fx-depth,fy,fz],[fx-depth+.001,fy,fz],.044,'242221')
 for(let i=-3;i<=3;i++){
  const h=i*.011,half=Math.sqrt(.044**2-h**2)
  box(fx+.007,fy+h,fz,.015,.0035,2*half,beige,.0015,'StateroomVane').rotation.z=-.32
 }
}


// Estimated domestic distribution. Clear the frame tops in the space under
// the fixed sole. The low transverse run stays in the open sump bay.
group('Domestic plumbing • freshwater, hot water and shower')
root.add(boat.getObjectByName('HousePressureLine'),boat.getObjectByName('CrownRearInlet'))
{
 const cold='418cb7',hot='c94837',level=crownFeedY
 function hose(name,path,color,r=.009){
  const curve=new T.CatmullRomCurve3(path.map(v=>V(...v)))
  const mesh=add(new T.TubeGeometry(curve,Math.max(48,Math.ceil(curve.getLength()*32)),r,10),color)
  mesh.name=name
  for(const u of [0,1]){
   const p=curve.getPoint(u),d=curve.getTangent(u).multiplyScalar(u?-.014:.014)
   rod(p.toArray(),p.add(d).toArray(),r+.002,brass)
  }
 }
 // Shore water enters aft of the outlet. The concealed run is inferred.
 const inlet=(a,b,r,c)=>rod([.709,.863,a],[.709,.863,b],r,c)
 inlet(-1.492,-1.45,.014,brass).name='ShoreWaterTail'
 inlet(-1.459,-1.451,.055,K)
 inlet(-1.451,-1.444,.052,C).name='ShoreWaterInlet'
 for(const a of S)for(const b of S){
  const x=.709+a*.03,y=.863+b*.03
  rod([x,y,-1.445],[x,y,-1.441],.0035,K)
 }
 inlet(-1.444,-1.427,.031,C)
 inlet(-1.427,-1.408,.025,K)
 for(let j=0;j<16;j++){
  const t=j*P/8,x=.709+.025*Math.cos(t),y=.863+.025*Math.sin(t)
  rod([x,y,-1.426],[x,y,-1.41],.0025,B)
 }
 inlet(-1.409,-1.404,.019,brass)
 inlet(-1.405,-1.403,.014,B)
 inlet(-1.404,-1.402,.01,K)
 // Use a point on the pump discharge, including its installed lateral offset.
 const discharge=boat.getObjectByName('HousePressureLine')
 const path=discharge.geometry.parameters.path
 const joint=discharge.localToWorld(path.getPoint(.25))
 const along=path.getTangent(.25)
 const end=t=>joint.clone().addScaledVector(along,t).toArray()
 rod(end(-.023),end(.023),.015,brass).name='ShoreWaterTee'
 const spur=d=>[joint.x,joint.y,joint.z-d]
 rod(spur(0),spur(.034),.014,brass).name='ShoreWaterBranch'
 hose('ShoreWaterSupply',[[.709,.863,-1.484],[.74,.863,-1.503],[.94,.85,-1.503],
  [1.151,.806,-1.5],[1.247,.687,-1.493],[1.25,.492,-1.48],[1.316,.32,-1.43],
  [1.472,.167,-1.396],[1.66,-.032,-1.39],[1.78,-.101,-1.31],[1.795,-.111,-1.144],
  [1.795,-.111,-.65],[1.795,-.111,-.44],[1.835,-.111,-.35],[1.92,-.111,-.321],
  [2.06,-.111,-.321],[2.47,-.111,-.321],[2.61,-.111,-.321],[3.18,-.125,-.321],[3.415,-.143,-.321],
  [3.591,-.152,-.303],[joint.x,-.154,-.232],[joint.x,-.265,-.103],
  spur(.195),spur(.08),spur(.024)],cold,.01)
 // The Crown Head branches from the cold crossover inside the sump bay.
 const tee=4.64,ty=-.035,tz=-.155,port=crownFeedZ,rear=crownFeedX
 rod([tee,ty,tz-.034],[tee,ty,tz+.034],.014,brass).name='CrownFreshTee'
 rod([tee,ty,tz],[tee-.04,ty,tz],.014,brass).name='CrownTeeBranch'
 rod([tee-.04,ty,tz],[tee-.03,ty,tz],.015,'3985ac')
 const feed=[[tee,ty,tz],[tee-.053,ty,tz],[4.531,ty,-.18],[4.509,ty,-.236],
  [4.509,-.027,-.328],[4.509,-.027,-.467],[4.509,level,-.58],[4.509,level,-.68],
  [4.535,level,-.749],[4.606,level,port],[4.75,level,port],
  [4.95,level,port],[5.12,level,port],[5.79,level,port],[rear-.079,level,port],
  ...seq(16,t=>[rear-.055+.055*Math.sin(t*P/2),level+.055*(1-Math.cos(t*P/2)),port]),
  [rear,.096,port],[rear,.117,port],[rear,.138,port]]
 pipe(feed,.011,cold).name='CrownFreshSupply'
 const outlet=tankFore+.461
 hose('ColdMain',[[outlet,-.113,.463],[outlet,-.075,.485],[outlet+.022,.005,.49],
  [outlet+.055,level,.49],[3.95,level,.49],[4.02,level,.49],[4.21,-.035,.49],[tee,ty,.49]],cold)
 for(const side of S){
  const warm=side>0,c=warm?hot:cold,k=warm?'Hot':'Cold'
  const x=warm?4.705:tee,z=warm?-.315:-.275,offset=side*.023
  hose(k+'Crossover',[[x,ty,.49],[x,ty,.32],[x,ty,tz+.07],[x,ty,tz],[x,ty,tz-.07],[x,ty,-.231],
   [x,-.02,z+.025],[x,.014,z],[x+.045,level,z],[4.88,level,z],[5.03,level,z],[5.18,level,z]],c)
  // The pair stays above the holding tank and turns under the heater platform.
  const end=warm?.248:-.028
  hose('Heater'+k,[[5.18,level,z],[5.54,level,z],[5.94,level,z],[6.1,level,z],
   [6.27,warm?.029:-.012,z+.042],[6.58,warm?.034:-.006,warm?-.16:-.228],[6.97,.038,end],
   [7.18,.04,end],[7.25,.042,end],[7.277,.065,end],[7.28,.1066,end]],c)
  // Branch downward before crossing the separate toilet feed.
  const ax=5.18+offset
  hose('Vanity'+k,[[ax,level,z],[ax,-.016,z-.025],[ax,-.032,-.57],[ax,-.032,-.9],
   [ax,-.021,-1.165],[ax,.025,-1.265],[5.164+2*offset,.152,-1.288],[5.164+2*offset,.57,-1.288],[5.164+offset,.68,-1.288],
   [5.164+offset,.83,-1.288],[5.164,.87,-1.288]],c)
  const u=5.245+offset
  hose('Galley'+k,[[x,-.035,.49],[x,-.035,.57],[x,-.035,.68+offset],
   [x+.075,-.035,.748+offset],[4.91,level,.748+offset],[5.03,level,.748+offset],
   [u-.055,level,.82],[u,-.022,.958],[u,-.022,1.095],[u,.053,1.222],[u+offset,.178,1.24],
   [u+offset,.56,1.24],[u,.77,1.24],[u,.898,1.24],[5.245,.928,1.24]],c)
  for(const [a,b,d] of [[x,-.035,.49],[ax,level,z]]){
   rod([a,b-.012,d],[a,b+.012,d],.013,brass)
  }
 }
 // Assume the vanity mixer also feeds the handheld shower via a diverter.
 rod([5.164,.845,-1.288],[5.164,.876,-1.288],.029,C)
 rod([5.245,.906,1.24],[5.245,.932,1.24],.029,C)
 hose('ShowerMixed',[[5.164,.852,-1.288],[5.12,.823,-1.305],[5.016,.766,-1.3],
  [4.961,.719,-1.206],[4.956,.719,-1.074]],'8cabb4')
 rod([4.956,.719,-1.101],[4.956,.719,-1.072],.024,C)
 // Gravity drain passes above the port longitudinal, aft of the pan.
 const dx=4.921,dz=-.608
 rod([dx,.078,dz],[dx,.105,dz],.041,C).name='ShowerStrainer'
 rod([dx,.105,dz],[dx,.106,dz],.033,K)
 for(let i=-3;i<=3;i++) {
  const w=2*Math.sqrt(.032**2-(i*.008)**2)
  box(dx,.1065,dz+i*.008,w,.002,.004,C,.001)
 }
 hose('ShowerToSump',[[dx,.086,dz],[dx,.02,dz],[4.893,-.035,dz],[4.762,-.067,-.58],
  [4.721,-.093,-.444],[4.704,-.109,-.342],[4.694,-.156,-.248],
  [4.702,-.185,-.156],[4.742,-.219,-.099],[4.746,-.239,-.067],
  [4.722,-.301+sumpLift,-.06]],'e6ddc0',.016)
}

// Alpha One Gen I water tube and seawater-cooled GM V8, Design I style.
// Transverse offsets below are from each crank centre, positive starboard.
for(const s of S){
 const id=s<0?'Port':'Starboard',z=.713*s
 group(id+' • V8 cooling and wet exhaust')
 const point=([x,y,d])=>[x,y,z+d]
 const tube=(a,b,r,c=K)=>rod(point(a),point(b),r,c)
 const rubber='161b20',iron='252c32',copper='ad7342'
 function hose(name,pts,r=.016,c=rubber){
  const curve=new T.CatmullRomCurve3(pts.map(p=>V(...point(p))))
  const length=curve.getLength()
  add(new T.TubeGeometry(curve,Math.max(24,pts.length*6),r,14),c,0,0,0,id+name)
  for(const distance of [.014,length-.014]){
   const p=offset=>curve.getPointAt((distance+offset)/length).toArray()
   rod(p(-.004),p(.004),r+.0018,C)
   if(/Thermostat|Feed|Circulation/.test(name)){
    const tangent=curve.getTangentAt(distance/length)
    const normal=V(0,1,0).projectOnPlane(tangent).normalize()
    const centre=V(...p(0)).addScaledVector(normal,r+.003)
    const screw=V().crossVectors(tangent,normal)
    const tip=u=>centre.clone().addScaledVector(screw,u).toArray()
    rod(tip(-.008),tip(.008),.0036,C)
    rod(tip(.008),tip(.011),.003,F)
   }
  }
 }
 // Port of the drive bellows. The hose turns up to the shield tube.
 hose('BellWaterHose',[[-.233,-.143,-.061],[-.208,-.143,-.066],[-.183,-.125,-.079],
  [-.146,-.066,-.086],[-.113,-.01,-.087],[-.084,.008,-.087]],.013)
 tube([-.1,.008,-.087],[.058,.008,-.087],.014,brass).name=id+'ShieldWaterTube'
 box(.013,.008,z-.087,.016,.059,.074,iron,.007,id+'WaterTubeCover')
 tube([.019,.008,-.087],[.031,.008,-.087],.021,B)
 for(const t of S)tube([.021,.008,-.087+t*.029],[.028,.008,-.087+t*.029],.005,C)
 const feed=[[.047,.008,-.087],[.079,.008,-.087],[.088,-.005,-.149],[.083,-.014,-.237],
  [.114,-.012,-.302],[.242,-.009,-.302],[.417,-.009,-.247]]
 // MerCruiser Design II (16413 family). Both versions have the same visible
 // bridge under the installed hoses. The check balls are not visible.
 const cast='20252b',tilt=.16
 const cross=(h,d)=>[.95+Math.tan(tilt)*d,h,d]
 const inletPort=cross(.283,-.076)
 const rise=[[.775,-.009,-.247],[.808,-.009,-.252],[.822,.008,-.33],[.817,.026,-.381],
  [.817,.069,-.407],[.827,.143,-.412],[.821,.259,-.386],[.826,.298,-.316],
  [.87,.323,-.268],[.911,.329,-.217],[.936,.285,-.152],[.932,.283,-.108],inletPort]
 if(s>0){
  // The cooler barrel carries incoming drive water. The two small ports
  // are the separate hydraulic return from the assist to the reservoir.
  const barrel=(a,b,r,c)=>tube([a,-.009,-.247],[b,-.009,-.247],r,c)
  barrel(.46,.785,.014,copper).name='SteeringCoolerWaterCore'
  barrel(.501,.743,.027,'34454a').name='StarboardSteeringCooler'
  for(const x of [.501,.743])barrel(x-.008,x+.008,.029,copper)
  for(const x of [.54,.704]){
   barrel(x-.006,x+.006,.029,C)
   const port=(y,h,r,c)=>tube([x,y,-.247],[x,h,-.247],r,c)
   port(-.033,-.045,.011,brass)
   port(-.045,-.069,.008,brass).name=x<.6?'AssistBarb':'ReservoirBarb'
   port(-.049,-.053,.0095,brass)
  }
  hose('WaterToCooler',[...feed,[.473,-.009,-.247]])
  hose('CoolerToThermostat',rise)
  hose('AssistReturn',[[.147,.284,.169],[.126,.315,.169],[.101,.321,0],[.096,.289,-.181],
   [.108,.169,-.247],[.105,.092,-.29],[.146,.063,-.302],[.255,.026,-.319],
   [.336,-.053,-.302],[.481,-.094,-.269],[.526,-.094,-.25],[.54,-.079,-.247],[.54,-.064,-.247]],.007,'343940')
  hose('ReservoirReturn',[[.704,-.064,-.247],[.704,-.083,-.247],[.724,-.102,-.25],[.797,-.093,-.266],[.848,-.052,-.282],[.868,.001,-.298],[.877,.036,-.307],[.932,.054,-.29],[.955,.109,-.24]],.007,'343940')
 }else hose('DriveToThermostat',[...feed.slice(0,2),[.087,.042,-.162],[.094,.129,-.22],
  [.107,.152,-.308],[.143,.147,-.387],[.251,.145,-.414],[.485,.144,-.413],
  [.743,.143,-.412],...rise.slice(5)])
 // The rear neck sits on the intake. A low, clipped two-ear lid spans
 // the transverse bolts. The taller forward casting carries two outlet pairs.
 box(.854,.226,z,.11,.048,.113,cast,.012)
 tube([.852,.233,0],[.852,.326,0],.042,cast).name=id+'ThermostatHousing'
 box(.901,.293,z,.112,.068,.076,cast,.015)
 const rim=[[-.036,-.021],[-.019,-.052],[.017,-.052],[.038,-.021],
  [.038,.021],[.017,.052],[-.019,.052],[-.036,.021]]
 function lid(y,height,color,name){
  const shape=new T.Shape(rim.map(([x,d])=>new T.Vector2(x,-d)))
  const geo=new T.ExtrudeGeometry(shape,{depth:height,bevelSize:.0015,bevelThickness:.001,bevelSegments:2})
  add(geo,color,.852,y,z,id+name).rotation.x=-P/2
 }
 lid(.316,.009,iron,'NeckFlange')
 lid(.327,.002,'685f50','ThermostatGasket')
 lid(.331,.007,cast,'ThermostatCover')
 for(const t of S){
  const d=t*.039
  tube([.852,.338,d],[.852,.341,d],.011,F)
  add(new T.CylinderGeometry(.0085,.0085,.008,6),'787572',.852,.345,z+d,id+(t<0?'Left':'Right')+'CoverBolt')
 }
 box(.95,.313,z,.057,.104,.084,cast,.008,id+'ThermostatBridge').rotation.y=tilt
 box(.95,.355,z,.061,.028,.093,cast,.006).rotation.y=tilt
 tube(cross(.283,-.035),cross(.283,.035),.029,cast)
 tube(cross(.283,-.03),cross(.283,-.092),.019,cast).name=id+'RawWaterNeck'
 tube(cross(.283,.03),cross(.283,.092),.025,cast).name=id+'PumpNeck'
 tube([.896,.295,.031],[.896,.295,.056],.012,brass)
 tube([.896,.295,.055],[.896,.295,.068],.005,copper)
 tube([1.010,.115,0],[1.010,.115,.102],.033,K)
 hose('CirculationHose',[cross(.283,.076),cross(.283,.11),[.987,.269,.149],
  [1.008,.222,.163],[1.01,.149,.143],[1.010,.115,.094]],.026)
 for(const t of S){
  const bank=t<0?'Left':'Right'
  tube([.833,.302,t*.024],[.866,.34,t*.082],.018,cast).name=id+bank+'ManifoldNeck'
  tube([.876,.115,t*.349],[.931,.115,t*.349],.019,K)
  hose(bank+'ManifoldFeed',[[.859,.332,t*.07],[.873,.348,t*.109],[.883,.362,t*.17],
   [.985,.344,t*.234],[1.008,.307,t*.318],[.979,.231,t*.359],[.965,.144,t*.359],[.921,.115,t*.349]],.017)
  tube(cross(.351,t*.032),cross(.351,t*.079),.015,cast).name=id+bank+'ElbowNeck'
  tube([.623,.323,t*.316],[.692,.323,t*.316],.018,K)
  hose(bank+'ElbowFeed',[cross(.351,t*.061),cross(.351,t*.111),[.953,.403,t*.203],
   [.895,.395,t*.29],[.813,.372,t*.315],[.741,.335,t*.316],[.681,.323,t*.316]],.016)
  // Mixed exhaust descends on either side of the flywheel before the Y.
  pipe([[.309,.353,t*.316],[.238,.325,t*.316],[.234,.234,t*.303],
   [.218,.173,t*.232],[.19,.095,t*.221],[.187,-.106,t*.221],
   [.17,-.19,t*.19],[.14,-.231,t*.091],[.12,-.231,0]].map(point),.039,iron).name=id+bank+'ExhaustLeg'
  for(const h of [.034,.061])tube([.189,h,t*.221],[.189,h+.011,t*.221],.041,C)
 }
 tube([.135,-.231,0],[-.094,-.231,0],.052,iron).name=id+'ExhaustY'
 box(.016,-.231,z,.018,.13,.15,K,.014)
}

// Painted laminate and metal fittings keep their own finishes. The cabin's
// wood tones tint one repeating grain map, including moving doors and trim.
function printJoinery(canvas){
 const w=canvas.width=768,h=canvas.height=384
 const ctx=canvas.getContext('2d'),pixels=ctx.createImageData(w,h)
 let seed=817
 const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 const fibres=Array.from({length:h},()=>Math.floor(random()*5)-2)
 for(let x=0;x<w;x++)for(let y=0;y<h;y++){
  const a=2*P*x/w,b=2*P*y/h
  const t=y+3*Math.sin(a+3*b)+1.4*Math.sin(3*a-5*b)+.45*Math.sin(7*a+2*b)
    +19*Math.exp(7*(Math.cos(a-2)-1)+23*(Math.cos(b-3)-1))
  const phase=2*P*t/h
  const ring=Math.cos(phase*29+1.3*Math.sin(phase*6)+.2*Math.sin(a*4))
  const value=218+10*Math.sin(phase*7)+10*ring+6*fibres[(Math.floor(t)+h)%h]-(ring>.93?22:0)
  const c=6*Math.round(value/6)
  pixels.data.set([c,c,c,255],4*(y*w+x))
 }
 ctx.putImageData(pixels,0,0)
 const map=new T.CanvasTexture(canvas)
 map.name='Cabin wood grain'
 map.wrapS=map.wrapT=T.RepeatWrapping
 map.anisotropy=8
 map.colorSpace=T.SRGBColorSpace
 const tones=new Set([D,'574937','896745','63351f','ac6e43','784527','40271b','945a34',
  '714738','61432e','75432e','804c36','784632','834d36','99613d','aa7147','896044'])
 const finishes=new Map()
 for(const layer of [1,3,7,8,9,10,11,12,15,35,4,30])boat.children[layer].traverse(mesh=>{
  if(!mesh.isMesh||mesh.material.map)return
  const tread=/^(Helm|Swim)Tread/.test(mesh.name)
  if(!tread&&(layer===4||layer===30||!tones.has(mesh.material.color.getHexString())))return
  const g=mesh.geometry,{position:p,uv}=g.attributes
  const finish=mesh.material
  if(!finishes.has(finish)){
   const mat=finish.clone()
   mat.map=map
   mat.color.multiplyScalar(1.42)
   mat.roughness=tread?.34:.43
   finishes.set(finish,mat)
  }
  mesh.material=finishes.get(finish)
  if(!uv)g.setAttribute('uv',new T.BufferAttribute(new Float32Array(p.count*2),2))
  const coords=g.attributes.uv
  g.computeBoundingBox()
  const size=g.boundingBox.getSize(V()).toArray()
  const [long,wide,short]=[0,1,2].sort((i,j)=>size[j]-size[i])
  const u=random(),v=random()
  const put=(i,a,b)=>coords.setXY(i,u+a/(tread?.62:.92),v+b/(tread?.245:.46))
  // Run grain along the longest local dimension. Fold it around the
  // narrow return so both the broad and thin faces have visible grain.
  for(let i=0;i<p.count;i++){
   const at=k=>p.getComponent(i,k)
   put(i,at(long)+at(short)*.25,at(wide)+at(short))
  }
  if(!g.isExtrudeGeometry&&g.type!=='ExtrudeGeometry')return
  // Follow actual arc length around curved edging, including bevels.
  const opt=g.parameters.options,bevel=opt.bevelEnabled===false?0:opt.bevelSegments??3
  const stride=6*((opt.steps??1)+2*bevel)
  for(const {start,count,materialIndex} of g.groups)if(materialIndex===1){
   let run=0
   for(let i=start;i<start+count;i+=stride){
    const j=i+6*bevel,next=run+Math.hypot(p.getX(j+1)-p.getX(j),p.getY(j+1)-p.getY(j))
    for(let k=i;k<i+stride;k++){
     const q=(k-i)%6
     put(k,q===1||q===3||q===4?next:run,p.getZ(k))
    }
    run=next
   }
  }
 })
}
panelPrinters.push(printJoinery)
if(typeof document!=='undefined')printJoinery(document.createElement('canvas'))

// Fine molded diamond grip. Keep the smooth gelcoat at the perimeter,
// around hardware and inside the two recessed swim ladder channels.
{
 const grip=new T.MeshStandardMaterial({color:0xe4e2d8,roughness:.89,side:T.DoubleSide})
 grip.name='Molded diamond non-skid'
 for(const normal of [false,true]){
  function print(canvas){
   const n=64
   canvas.width=canvas.height=n
   const ctx=canvas.getContext('2d'),pixels=ctx.createImageData(n,n)
   const dist=t=>Math.abs(t-Math.round(t))
   const ridge=(x,y)=>T.MathUtils.smoothstep(Math.min(dist((x+y)/16),dist((x-y)/16)),.015,.185)
   for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const h=ridge(x,y),c=198+34*h
    const a=.64*(ridge(x-1,y)-ridge(x+1,y)),b=.64*(ridge(x,y+1)-ridge(x,y-1))
    const k=127/Math.hypot(a,b,1)
    pixels.data.set(normal?[128+k*a,128+k*b,128+k,255]:[c,c-2,c-11,255],4*(y*n+x))
   }
   ctx.putImageData(pixels,0,0)
   const map=new T.CanvasTexture(canvas)
   map.wrapS=map.wrapT=T.RepeatWrapping
   map.anisotropy=8
   if(normal)grip.normalMap=map
   else{map.colorSpace=T.SRGBColorSpace;grip.color.setHex(0xffffff);grip.map=map}
  }
  panelPrinters.push(print)
  if(typeof document!=='undefined')print(document.createElement('canvas'))
 }
 function finish(mesh){
  mesh.material=grip
  const g=mesh.geometry,p=g.attributes.position,uv=new T.BufferAttribute(new Float32Array(p.count*2),2)
  g.setAttribute("uv",uv)
  mesh.updateMatrix()
  for(let i=0;i<p.count;i++){
   const v=V().fromBufferAttribute(p,i).applyMatrix4(mesh.matrix)
   uv.setXY(i,v.x/.032,v.z/.032)
  }
 }
 function pad(name,x0,x1,z0,z1,y,r){
  if(z1<z0)[z0,z1]=[z1,z0]
  const q=new T.Shape()
  q.moveTo(x0+r,z0)
  q.lineTo(x1-r,z0);q.quadraticCurveTo(x1,z0,x1,z0+r)
  q.lineTo(x1,z1-r);q.quadraticCurveTo(x1,z1,x1-r,z1)
  q.lineTo(x0+r,z1);q.quadraticCurveTo(x0,z1,x0,z1-r)
  q.lineTo(x0,z0+r);q.quadraticCurveTo(x0,z0,x0+r,z0)
  const g=new T.ExtrudeGeometry(q,{depth:.0009,curveSegments:8,bevelEnabled:false})
  finish(add(g.rotateX(P/2),W,0,y+.0009,0,name+'GripPad'))
 }
 const previous=root
 // Separate inset fields leave the step edge and vertical riser smooth.
 root=boat.children[4]
 {
  const border=.045,benchEdge=benchFront+border
  // Trace the landing between the sockets. Tangent fillets blend the
  // straight margins into circular reliefs around the four mounting feet.
  {
   const landing=new T.Shape(),aft=ceilingAft+border,fore=landingEdge-border
   const inboard=benchPort-border,corner=.028,relief=socketRadius+.041,fillet=.015
   const center=name=>boat.getObjectByName(name+'Socket').position
   const left=center('OuterShort'),right=center('OuterGrab')
   const mid=(left.x+right.x)/2,join=.025
   const dip=left.z+Math.sqrt((relief+join)**2-(mid-left.x)**2)
   // Travel from the bench toward the wing on the aft side, returning forward.
   function sideArc(name,edge,sign){
    const {x,z}=center(name),cx=edge+sign*fillet
    const dy=Math.sqrt((relief+fillet)**2-(cx-x)**2)
    const a=Math.atan2(dy,cx-x)
    const inner=name.startsWith('Inner')
    const start=inner||sign===1?sign*a:Math.atan2(dip-z,mid-x)
    const end=inner||sign===-1?-sign*a:Math.atan2(dip-z,mid-x)
    if(inner||sign===1){
     landing.lineTo(edge,z+sign*dy)
     landing.absarc(cx,z+sign*dy,fillet,sign===1?P:0,start+P,false)
    }
    landing.absarc(x,z,relief,start,end,true)
    if(inner||sign===-1)
     landing.absarc(cx,z-sign*dy,fillet,end+P,sign===1?P:0,false)
   }
   landing.moveTo(aft,inboard-corner)
   sideArc('InnerShort',aft,1)
   sideArc('OuterShort',aft,1)
   landing.absarc(mid,dip,join,Math.atan2(left.z-dip,left.x-mid),Math.atan2(right.z-dip,right.x-mid),false)
   sideArc('OuterGrab',fore,-1)
   sideArc('InnerGrab',fore,-1)
   landing.lineTo(fore,inboard-corner)
   landing.quadraticCurveTo(fore,inboard,fore-corner,inboard)
   landing.lineTo(aft+corner,inboard)
   landing.quadraticCurveTo(aft,inboard,aft,inboard-corner)
   const tread=new T.ExtrudeGeometry(landing,{depth:.0009,curveSegments:16,bevelEnabled:false})
   finish(add(tread.rotateX(P/2),W,0,plinthTop+.0009,0,'HelmLandingGripPad'))
  }
  const consoleEdge=lowerHelmX+helmAdvance-border,controlEdge=shifterAft+helmAdvance-border
  const q=new T.Shape()
  const corners=[[landingEdge+border,-1.26],[consoleEdge,-1.26],[consoleEdge,1.082-border],
   [controlEdge,1.082-border],[controlEdge,1.26],[benchEdge,1.26],
   [benchEdge,benchPort-border],[landingEdge+border,benchPort-border]]
  const n=corners.length
  for(let i=0;i<n;i++){
   const [x,z]=corners[i]
   const toward=([a,b])=>[x+.032*Math.sign(a-x),z+.032*Math.sign(b-z)]
   const start=toward(corners[(i+n-1)%n])
   if(i)q.lineTo(...start)
   else q.moveTo(...start)
   q.quadraticCurveTo(x,z,...toward(corners[(i+1)%n]))
  }
  q.closePath()
  for(const z of helmSeatZ){
   const ring=new T.Path()
   ring.absarc(helmSeatX,z,helmFootRadius+border,0,2*P,true)
   q.holes.push(ring)
  }
  const panel=new T.ExtrudeGeometry(q,{depth:.0009,curveSegments:36,bevelEnabled:false})
  finish(add(panel.rotateX(P/2),W,0,salonCeiling.position.y+.091/2+.0009,0,'HelmSoleNonSkid'))
 }
 root=boat.children[2]
 for(const id of ['BoardingTread','StarboardStepTread'])finish(boat.getObjectByName(id))
 pad('CenterSwim',-.862,-.478,-.141,.141,.209,.035)
 for(const s of S){
  const side=s<0?'Port':'Starboard'
  pad(side+'Swim',-.862,-.602,s*.273,s*1.255,.209,.042)
  pad(side+'LowerStep',-.516,-.324,s*.612,s*1.308,.502,.029)
 }
 root=boat.children[1]
 // Cockpit sole. Leave the door track, joints and bench plinth smooth.
 for(const s of S)pad(s<0?'PortSole':'StarboardSole',.624,1.67,s*(serviceEdge+.033),s*(lockerFace-.034),.649,.021)
 pad('BoardingSole',landingEnd+.04,.554,.721,lockerFace-.04,.649,.034)
 pad('BenchSole',benchFace+.021,.594-.021,-1.31,.678,.649,.014)
 // Rounded returns at the circular pulls maintain a smooth finger recess.
 // Project UVs while closed, then carry the field on the moving cover.
 for(const {panel,a,b,z,width,pulls} of cockpitPanels){
  const q=new T.Shape(),margin=.045,r=.033
  const x0=a+margin,x1=b-margin,z0=z-width/2+margin,z1=z+width/2-margin
  q.moveTo(x0+r,z0)
  q.lineTo(x1-r,z0);q.quadraticCurveTo(x1,z0,x1,z0+r)
  for(const pull of pulls){
   const cx=b-.092,relief=.076,fillet=.021,fx=x1-fillet
   const offset=Math.sqrt((relief+fillet)**2-(fx-cx)**2)
   const angle=Math.atan2(offset,fx-cx)
   q.lineTo(x1,pull-offset)
   q.absarc(fx,pull-offset,fillet,0,P-angle,false)
   q.absarc(cx,pull,relief,-angle,angle,true)
   q.absarc(fx,pull+offset,fillet,angle-P,0,false)
  }
  q.lineTo(x1,z1-r);q.quadraticCurveTo(x1,z1,x1-r,z1)
  q.lineTo(x0+r,z1);q.quadraticCurveTo(x0,z1,x0,z1-r)
  q.lineTo(x0,z0+r);q.quadraticCurveTo(x0,z0,x0+r,z0)
  const g=new T.ExtrudeGeometry(q,{depth:.0009,curveSegments:16,bevelEnabled:false})
  const mesh=add(g.rotateX(P/2),W,0,.6529,0,panel.name+'NonSkid')
  finish(mesh)
  panel.add(mesh)
  mesh.position.sub(panel.position)
 }
 // Round the ends of each strip in the local cross-section of the cap.
 // Match every station of the molding instead of bridging its changes in slope.
 function strip(name,rows,start,end,inset,r){
  const cuts=[...rows.map(a=>a[0]).filter(x=>x>start&&x<end),
   ...seq(8,t=>start+r*(1-Math.cos(P*t/2))),...seq(8,t=>end-r*(1-Math.cos(P*t/2)))].sort((a,b)=>a-b)
  const profile=cuts.map(x=>{
   const i=rows.findIndex(row=>row[0]>=x),a=rows[i-1],b=rows[i]
   const value=k=>mix(a[k],b[k],(x-a[0])/(b[0]-a[0]))
   const d=Math.max(0,r-Math.min(x-start,end-x))
   const offset=inset+r-Math.sqrt(Math.max(0,r*r-d*d))
   const s=Math.sign(value(2)),z=value(2)+s*offset,w=value(3)-s*offset
   if(s*(w-z)<.001)throw Error(name+' insufficient width at '+x)
   return [[x,value(1)+.0008,z],[x,value(1)+.0008,w]]
  })
  const panel=grid(profile,W)
  panel.name=name+'GripPad'
  finish(panel)
 }
 const treadRows=[.08,...lockerRun].map(x=>[x,ledgeHeight(x),lockerFace,lockerFoot(x)])
 strip('PortLocker',treadRows.map(([x,y,a,b])=>[x,y,-a,-b]),.103,heelX-.014,.011,.005)
 strip('StarboardLocker',treadRows,landingEnd+.023,heelX-.014,.012,.008)
 for(const side of ['Port','Starboard']){
  const rows=[]
  const read=id=>boat.getObjectByName(side+id).geometry.attributes.position
  const cap=read('CoamingCap'),roll=read('CoamingRoll'),step=read('WindowStep2')
  for(let i=0;i<cap.count;i+=2)rows.push([cap.getX(i),cap.getY(i),cap.getZ(i+1),roll.getZ(i*4+6)])
  for(let i=2;i<step.count;i+=2)rows.push([step.getX(i),step.getY(i),step.getZ(i+1),step.getZ(i)])
  // The port strip stops before the 98 mm water fill flange.
  strip(side+'Cap',rows,.222,heelX-.02,.015,.015)
  strip(side+'WindowStep',rows,1.353,side==='Port'?1.585:1.935,.013,.009)
  if(side==='Port')strip('PortCapForward',rows,1.775,1.935,.015,.015)
 }
 // Trim each source triangle in its own plane. Distances to the two
 // sides interpolate with the surface, including across station diagonals.
 root=boat.children[3]
 function patch(name,sources,s,ranges,limits,r=.022){
  const vertices=[]
  function trim(poly,distance){
   const out=[]
   for(let i=0;i<poly.length;i++){
    const a=poly[i],b=poly[(i+1)%poly.length],u=distance(a),v=distance(b)
    if(u>=0)out.push(a)
    if((u<0)!==(v<0))out.push(a.map((value,k)=>mix(value,b[k],u/(u-v))))
   }
   return out
  }
  for(const mesh of sources){
   const {index,attributes:{position:p}}=mesh.geometry
   const pts=Array.from({length:p.count},(_,i)=>{
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i)*s
    const [lo,hi]=limits(x,z,i)
    return [x,y,z,z-lo,hi-z]
   })
   for(let i=0;i<index.count;i+=3){
    // Only the last two columns of each pulpit row form the top.
    if(mesh.name.endsWith("PulpitDeck")&&[0,1,2].some(j=>index.getX(i+j)%4<2))continue
    const tri=[0,1,2].map(j=>pts[index.getX(i+j)])
    if(tri.every(v=>v[3]<0)||tri.every(v=>v[4]<0))continue
    for(const [start,end] of ranges){
     if(tri.every(v=>v[0]<=start)||tri.every(v=>v[0]>=end))continue
     let poly=trim(trim(tri,v=>v[0]-start),v=>end-v[0])
     for(const side of [3,4]){
      poly=trim(poly,v=>v[side])
      // Quarter-round ends measured in the longitudinal and edge axes.
      for(let j=1;j<6&&poly.length;j++){
       const a=j*P/12,u=Math.cos(a),w=Math.sin(a)
       poly=trim(poly,v=>u*(v[0]-start-r)+w*(v[side]-r)+r)
       poly=trim(poly,v=>u*(end-v[0]-r)+w*(v[side]-r)+r)
      }
     }
     for(let j=2;j<poly.length;j++){
      const [a,b,c]=[poly[0],poly[j-1],poly[j]]
      const area=(b[0]-a[0])*(c[2]-a[2])-(b[2]-a[2])*(c[0]-a[0])
      if(Math.abs(area)<1e-12)continue
      for(const [x,y,z] of area*s<0?[a,b,c]:[a,c,b])vertices.push(x,y+.00085,s*z)
     }
    }
   }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  g.computeVertexNormals()
  finish(add(g,W,0,0,0,name+'NonSkid'))
 }
 const field=[forwardRoof[0],...forwardRoof.slice(3),forwardRoof[1]]
 const station=(rows,x,k)=>{
  const j=rows.findIndex(a=>a[0]>=x)
  if(j<0)return rows.at(-1)[k]
  if(!j)return rows[0][k]
  const a=rows[j-1],b=rows[j]
  return mix(a[k],b[k],(x-a[0])/(b[0]-a[0]))
 }
 const deckLines=shoulders.map(([x])=>deckFoot(x,1))
 for(const s of S){
  const side=s<0?'Port':'Starboard'
  // End each panel outside the full mounting footprint, including
  // rotated shoes and overhanging cleat horns. Merge adjacent breaks.
  function clearRuns(start,end,ids){
   const cuts=ids.map(id=>{
    const part=boat.getObjectByName(id)
    part.updateWorldMatrix(true,true)
    const b=new T.Box3().setFromObject(part,true)
    return [b.min.x-.045,b.max.x+.045]
   }).sort((a,b)=>a[0]-b[0])
   const runs=[]
   for(const [lo,hi] of cuts){
    if(lo-start>.085)runs.push([start,lo])
    start=Math.max(start,hi)
   }
   if(end-start>.085)runs.push([start,end])
   return runs
  }
  const fittings=['AftWindowCleat','SpringCleat','BowCleat','SidelightBase',
   ...seq(4,t=>'BowPost'+Math.round(t*4)+'Base')].map(id=>side+id)
  if(s<0)fittings.push('WasteDeckFitting')
  patch(side+'SideDeck',[boat.getObjectByName(side+'SideDeck')],s,
   clearRuns(2.612,8.395,fittings),
   x=>{
    const foot=x<6.164?cabinWidth(x,sheer(x)-.002)-.009*sillWiden(x):station(deckLines,x,2)
    return [foot+.022,halfDeck(x)-.023]
   },.015)
  patch(side+'BowFace',field,s,[[6.315,8.078]],
   x=>[.492,station(shoulders,x,2)-.039],.035)
  // Upper walking cheek between the shoulder roll and the lower crease.
  const cheek=boat.getObjectByName(side+'BowSlope')
  patch(side+'BowSlope',[cheek],s,[[6.35,8.168]],(x,z,i)=>{
   const p=cheek.geometry.attributes.position,j=i-i%2
   const a=p.getZ(j)*s,b=p.getZ(j+1)*s
   const t=.014/Math.hypot(b-a,p.getY(j)-p.getY(j+1))
   return [mix(a,b,t),mix(b,a,t)]
  },.006)
  patch(side+'Pulpit',[boat.getObjectByName(side+'PulpitDeck')],s,
   clearRuns(8.251,9.703,s<0?[side+'BowPost5Base','KeeperLanyard']:[side+'BowPost5Base']),
   x=>[.136,station(nose,x,2)-.026],.009)
 }
 patch('ForedeckCenter',[forwardRoof[0],boat.getObjectByName('BowHatchRecess')],1,
  [[6.292,hatchX-.377]],()=>[-.226,.226],.032)
 patch('BowRamp',[forwardRoof[1]],1,[[8.12,8.2]],x=>{
  const w=station(shoulders,x,2)-.045
  return [-w,w]
 },.023)
 root=previous
}

// Resolve after camera masks or offline textures are ready. Keep the viewer
// flat for indexed visibility controls and nest only the downloadable model.
let layout
export function prepareLayers(){
 if(layout)return layout
 // Keep the model's stable layer indices independent of sidebar order.
 // Preserve the original 49 camera masks, including isolated views. Additional
 // switches inherit their assembly's original exclusion only on camera changes.
 const owner=boat.children.map((_,i)=>i)
 const extra={}
 // In the offline exporter the panel canvases are printed after construction.
 for(const name of ['DCPrint','ACPrint']){
  const m=boat.getObjectByName(name)
  if(m&&!layerParts.get('Distribution').includes(m))layerParts.get('Distribution').push(m)
 }
 layerParts.get('ShorePower').push(boat.getObjectByName('ShorePowerInlet'))
 for(const [key,title] of Object.entries({
  Bench:'Aft bench, seat and hinges',EquipmentBase:'Forward equipment platform',
  SternLight:'Stern navigation light',Searchlight:'Spotlight and antenna',
  Distribution:'Salon AC and DC breaker panels',ShorePower:'Shore power inlet and locker outlet',
  SalonPump:'Salon bilge pump and float switch',AftPump:'Aft bilge pump and discharge',
  ClimateIntake:'AC intake valve, strainer and pump',SpareValve:'Unused sump valve',
  Heater:'Water heater and fittings',PortLube:'Port gear lube reservoir and feed',
  StarboardLube:'Starboard gear lube reservoir and feed',
  PortTrim:'Port trim tab and actuator',StarboardTrim:'Starboard trim tab and actuator'
 })){
  const items=layerParts.get(key),source=boat.children.indexOf(items[0].parent)
  if(source<0||items.some(m=>m.parent!==boat.children[source]))throw Error('Invalid layer '+key)
  const layer=new T.Group()
  layer.name=title
  extra[key]=boat.children.length
  owner.push(source)
  layer.add(...items)
  boat.add(layer)
 }
 // Window sill texture belongs to the deck. The aft cap stays in the cockpit.
 for(const side of ['Port','Starboard']){
  for(const suffix of ['WindowStepGripPad','CapForwardGripPad']){
   const m=boat.getObjectByName(side+suffix)
   if(m)boat.children[3].add(m)
  }
 }
 const labels={30:'Swim ladder · recessed hinges',1:'Cockpit, coamings and hatches',2:'Swim platform, boarding steps and rack',
  3:'Deck, rails and salon windows',4:'Flybridge, ladder and upper grab rails',
  7:'Cabin sole, overheads and companionway',8:'Port dinette and microwave cabinet',
  9:'Starboard settee, speakers and cubbies',12:'Stateroom and forward berth',
  13:'Stringers, bulkheads and limber holes',14:'Shower sump, float and PAR pump',
  31:'Port and starboard sidelights',36:'Batteries, selector and cables',
  37:'Generator intake, cooling and exhaust',38:'Air conditioner and return grille'}
 // Keep all the moving hatch surfaces on their parent. Isolated hose views
 // can now suppress the drive castings and trim planes independently.
 const lubeLayers=[extra.PortLube,extra.StarboardLube]
 const structure=[0,3,13,17,extra.EquipmentBase],interior=[7,8,9,10,11,12,28,29,extra.Distribution]
 const engines=[19,47,21,48],drives=[20,extra.PortLube,22,extra.StarboardLube,43]
 const generator=[23,37,42],fuel=[16,32,33,41]
 const electrical=[extra.Distribution,36,44,extra.ShorePower],lighting=[31,extra.SternLight,extra.Searchlight,27]
 const water=[15,34,extra.Heater,46,40],waste=[28,24,25]
 const drainage=[extra.SalonPump,extra.AftPump,14,extra.SpareValve],climate=[38,extra.ClimateIntake,39,45]
 const trim=[extra.PortTrim,extra.StarboardTrim]
 const categories=[
  ['Hull, decks and structure',[0,3,13,extra.EquipmentBase,...trim]],
  ['Cockpit and stern',[1,17,extra.Bench,35,26,2,30]],
  ['Flybridge',[4,5,6]],
  ['Cabin and furnishings', [7,8,9,10,11,12,29]],
  ['Engines and cooling',engines],
  ['Drives and controls',drives],
  ['Generator',generator],
  ['Fuel tanks and lines',fuel],
  ['Electrical',electrical],
  ['Lighting, horns and safety',[...lighting,18]],
  ['Fresh water and drains',water],
  ['Toilet and holding tank',waste],
  ['Bilge pumps and sump',drainage],
  ['Air conditioning',climate]
 ]
 const presetIds={
  'Complete boat':owner.map((_,i)=>i),Interior:interior,Structure:[...structure,1,2,4],
  Mechanical:[...engines,...drives,...trim,...generator],Electrical:[...electrical,...lighting],
  Plumbing:[...water,...waste,...drainage,...climate,37,47,48],Fuel:[...fuel,42],
  'Bilge & sump':drainage,'Air conditioning':climate,'Fresh water':water,
  'Engines & drives':[...engines,...drives,...trim],Generator:generator
 }
 const ids=categories.flatMap(([,list])=>list)
 if(ids.length!==owner.length||new Set(ids).size!==owner.length||ids.some(id=>!boat.children[id]))throw Error('Invalid layer directory')
 const names=boat.children.map((node,id)=>labels[id]||node.name)
 return layout={owner,extra,categories,names,presetIds,lubeLayers}
}

import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Box3,Vector3} from 'three'
import fs from 'node:fs'
import {loadImage,createCanvas} from '@napi-rs/canvas'
global.self=globalThis
global.createImageBitmap=async blob=>loadImage(Buffer.from(await blob.arrayBuffer()))
let loaded=(await new GLTFLoader().parseAsync(new Uint8Array(fs.readFileSync('../outputs/Santego3067.glb')).buffer,''))
let scene=loaded.scene
scene.updateMatrixWorld(true)
import assert from 'node:assert/strict'
const rootNode=scene.children[0],folders=rootNode.children
assert.equal(folders.length,14)
const groups=folders.flatMap(folder=>folder.children).sort((a,b)=>a.userData.layerId-b.userData.layerId)
assert.equal(groups.length,64)
const box=new Box3().setFromObject(groups[15].children[0])
groups.forEach((g,id)=>{assert.equal(g.userData.layerId,id);assert(g.children.length)})
assert.equal(Object.keys(rootNode.userData.layerPresets).length,12)
for(const [id,name] of [[49,'AftBench'],[50,'BerthEquipmentBase'],[53,'ACPrint'],[53,'DCPrint'],[54,'ShorePowerCover'],[55,'DinetteBilgePump'],[56,'AftBilgePump'],[57,'ACWaterPump'],[58,'UnusedBallValve'],[59,'BerthWaterHeater'],[60,'PortLubeBraid'],[61,'StarboardLubeFeed'],[62,'PortTrimPlane'],[63,'StarboardTrimPlane']])assert(groups[id].getObjectByName(name),name)
for(let [i,dims] of [[15,[33,15.5,22.5]],[24,[37.5,11,18.5]]]){
 const bounds=new Box3().setFromObject(groups[i].children[0])
 const size=bounds.getSize(new Vector3()).multiplyScalar(1/.0254)
 assert(size.distanceTo(new Vector3(...dims))<.0001)
 assert(Math.abs(bounds.getCenter(new Vector3()).z)<1e-6)
 console.log(groups[i].name,size.toArray(),bounds.min.x,bounds.max.x)
}
let count=0
scene.traverse(m=>{if(m.isMesh){count++;assert(m.geometry.attributes.position.array.every(Number.isFinite))}})
console.log(count,'valid meshes')
import {AnimationMixer,LoopOnce} from 'three'
assert.equal(loaded.animations.length,69)
for(const name of ["BatterySelectorPlate","ShorePowerInlet","ShorePowerCover"]) assert.ok(scene.getObjectByName(name),name)
let hinge=scene.getObjectByName('SwimPivot')
const treads=hinge.children.filter(m=>m.name.startsWith('SwimTread'))
assert.equal(treads.length,2)
const foldedTop=new Box3().setFromObject(hinge.getObjectByName('SwimTreadTop'),true).max.y
const foldedRack=new Box3().setFromObject(scene.getObjectByName('FenderRack'),true).max.y
assert(Math.abs(foldedTop-foldedRack)<.0001)
const hook=scene.getObjectByName('SwimRetainer')
assert(new Box3().setFromObject(hook,true).intersectsBox(new Box3().setFromObject(hinge.getObjectByName('SwimLatchEye'),true)))
let mixer=new AnimationMixer(scene),action=mixer.clipAction(loaded.animations[0])
action.clampWhenFinished=true
action.setLoop(LoopOnce,1).play()
for(let j=0;j<=40;j++){
 if(j)mixer.update(1.4/40)
 let b=new Box3().setFromObject(hinge,true)
 for(const name of ['SwimHandrail','StarboardBoardingStep'])assert(b.max.z<new Box3().setFromObject(scene.getObjectByName(name),true).min.z)
 assert(Math.abs(b.min.z+b.max.z)<1e-5)
 if(j<=5)assert(Math.abs(hinge.rotation.z)<1e-5)
 if(j>=6){
  assert(hook.rotation.x>1.47)
  assert(!new Box3().setFromObject(hook,true).intersectsBox(new Box3().setFromObject(hinge.getObjectByName('SwimLatchEye'),true)))
 }
 if(j===0)assert(b.min.y>.174 && b.min.y<.19)
 if(j===40)assert(b.min.y<-.28&&b.max.x<-.78)
 for(let m of hinge.children){
  let a=m.geometry.attributes.position
  for(let i=0;i<a.count;i++){
   let q=new Vector3().fromBufferAttribute(a,i).applyMatrix4(m.matrixWorld)
   if(q.y<=.209 && q.x>=-.925){
    assert(Math.abs(Math.abs(q.z)-.206)<.025 && q.x<-.577)
    assert(q.y>(q.x<-.893?.174:.169))
   }
  }
 }
}
for(const side of [-1,1]){
 const down=z=>new Raycaster(new Vector3(-.857,.35,z),new Vector3(0,-1,0)).intersectObject(groups[2])[0]
 const floor=down(side*.206),lip=down(side*.25)
 assert(floor.object.name.endsWith('LadderChannel'))
 assert(Math.abs(lip.point.y-floor.point.y-.04)<1e-5)
}
console.log('Twin channels, hinge clearance and ladder travel checked')
import {openings,boat,helmSetback} from './boat.mjs'
for(let a of openings){
 let node=scene.getObjectByName(a.g.name),clip=loaded.animations.find(c=>c.name===(a.blind?'Retract ':'Open ')+a.g.name)
 assert(node&&clip)
 let action=mixer.clipAction(clip)
 action.clampWhenFinished=true
 action.setLoop(LoopOnce,1).play()
 mixer.update(.76)
 let k=a.axis.at(-1)
 if(a.side){
  assert.equal(node.scale.y,1)
  assert(Math.abs(node.position.y-a.amount)<1e-5)
  a.pose(1);assert(a.g.visible && a.g.position.y===a.amount)
  a.pose(0);assert(a.g.visible && a.g.position.y===0)
 }else if(a.aftGlass){assert(node.position.distanceTo(a.offset)<1e-6)}else if(a.blind){assert(node.children[13].position.y>-.09) }else if(a.g.name==='PortFuel'){
  assert(Math.abs(node.position.x-.934)<1e-5 && Math.abs(node.rotation.z-1.48)<1e-5)
 }else if(a.bedding){
  assert(scene.getObjectByName("BerthBedding").scale.y===0 && Math.abs(node.rotation.x-a.amount)<.001)
 }else if(a.rope){
  node.updateWorldMatrix(true,true)
  const released=new Box3().setFromObject(node,true)
  assert(released.max.z<.81 && released.min.y<.76)
  const end=()=>a.g.children.at(-1).localToWorld(new Vector3(0,0,.015))
  const eye=boat.getObjectByName('BoardingLatchEye')
  for(let i=0;i<=32;i++){
   a.pose(i/32)
   const tip=end()
   if(!i)assert(tip.distanceTo(eye.position)<.003)
   if(tip.y<.78)assert(tip.x<-.30)
  }
  a.pose(0)
  console.log('Gate releases from outboard eye, clears the step and reconnects')
 }else if(a.tambour){
  assert.equal(node.children.length,a.g.name==="BerthTambour"?33:21)
  a.pose(1)
  node.children.forEach((m,i)=>{
   assert(m.position.distanceTo(a.g.children[i].position)<1e-5)
   assert(m.quaternion.angleTo(a.g.children[i].quaternion)<.001)
  })
  a.pose(0)
 }else if(a.table){
  node.updateWorldMatrix(true,true)
  const top=new Box3().setFromObject(node.getObjectByName('DinetteLaminate'),true)
  const base=new Box3().setFromObject(scene.getObjectByName('PortSeatDeck'),true)
  assert(Math.abs(top.max.y-base.max.y)<1e-5)
  assert(Math.abs(scene.getObjectByName('TableSleeves').position.y+.068-a.amount/2)<1e-5)
 }else if(a.pose){
  assert(node.getObjectByName('LeadingEdge').position.z<.15)
  assert(node.getObjectByName('Pleat0').position.z<.005)
  assert(node.getObjectByName('Pleat0').rotation.y*node.getObjectByName('Pleat1').rotation.y<0)
 }else if(a.axis.length===2){
  const q=node.quaternion.clone().normalize()
  assert(Math.abs(q[k]-Math.sin(a.amount/2))<1e-5&&Math.abs(q.w-Math.cos(a.amount/2))<1e-5)
 }else assert(Math.abs(node.position[k]-a.g.position[k]-a.amount)<1e-5)
 action.stop()
}
for(let i of [32,33]){
 let m=boat.children[i].children.find(m=>m.name.includes('hose'))
 let p=m.geometry.parameters.path
 let start=p.getPoint(0),end=p.getPoint(1)
 const bezel=boat.getObjectByName(i===32?'PortFuelBezel':'StarboardFuelBezel')
 assert(start.z< -1.12&&start.x<.1&&new Box3().setFromObject(bezel,true).containsPoint(start))
 assert(new Box3().setFromObject(boat.getObjectByName(i===32?'PortFuelTank':'StarboardFuelTank')).containsPoint(end))
}
console.log(openings.length,'access animations and both tank connections checked')
for(let i of [32,33]){
 let path=boat.children[i].children.find(m=>m.name.includes('hose')).geometry.parameters.path
 let samples=path.getSpacedPoints(500)
 assert(samples.every(p=>p.x>=1.22||p.z< -1.12))
 if(i===33){
  let crossing=samples.find(p=>p.z>=0)
  assert(crossing.x>1.23&&crossing.x<1.85&&crossing.y-.024>.463)
  console.log('Crossover',crossing.toArray())
 }
}
// First cushion of each aft return ends on the companionway edge.
const steps=groups[7].children.filter(m=>m.isMesh&&Math.abs(m.position.z-.365)<1e-5&&m.position.x<2.45)
assert.equal(steps.length,3)
for(const step of steps){
 const limits=new Box3().setFromObject(step,true)
 for(const [group,seatEdge,stepEdge] of [[8,'max','min'],[9,'min','max']]){
  const seat=new Box3().setFromObject(groups[group].getObjectByName(group===8?'PortSeat0':'StarboardSeat0'),true)
  assert(Math.abs(seat[seatEdge].z-limits[stepEdge].z)<.001)
 }
}
console.log('Salon stair edges meet both aft seat returns')
const fill=groups[34].children[1],pts=fill.geometry.attributes.position
for(const [index,target] of [[0,new Vector3(1.682,1.372,-1.498)],[pts.count-11,new Vector3(box.max.x,-.311,-.115)]]){
 const p=new Vector3()
 for(let j=0;j<10;j++)p.add(new Vector3().fromBufferAttribute(pts,index+j))
 assert(p.multiplyScalar(.1).distanceTo(target)<.008)
}
console.log('Freshwater hose endpoints verified')
const edge=groups[4].getObjectByName('Continuous_bridge_trim')
const bounds=new Box3().setFromObject(edge)
assert(Math.abs(bounds.max.z+bounds.min.z)<1e-5)
assert(bounds.max.z>1.58 && bounds.max.x>5.48 && Math.abs(bounds.min.x-1.375)<.01)
console.log('Continuous port, bow and starboard trim checked')
for(const side of [-1,1]){
 const plane=scene.getObjectByName(side<0?'PortTrimPlane':'StarboardTrimPlane')
 const ends=[-.216,.216].map(z=>plane.localToWorld(new Vector3(-.011,0,z*side)))
 assert(ends[1].y>ends[0].y)
 for(const p of ends)assert(Math.abs(p.y+.61-.265/.922*Math.abs(p.z)-.008)<.001)
}
console.log('Both hinges follow the V bottom')
const seat=new Box3().setFromObject(scene.getObjectByName('AftBench'),true)
assert(seat.min.z>-1.35 && seat.max.z<.70)
for(const key of ['BatteryCaseA','BatteryCaseB']) {
 const battery=new Box3().setFromObject(scene.getObjectByName(key))
 assert(battery.min.z>0 && battery.max.y<new Box3().setFromObject(groups[35]).min.y)
}
assert.equal(scene.getObjectByName('Stern_white').getWorldPosition(new Vector3()).z,0)
console.log('Bench port gap in mm',Math.round((seat.min.z+1.35)*1000))
const base=scene.getObjectByName('AftBench')
for(const name of ['FixedAftBack','BenchSupportPort','BenchSupportStarboard']){
 const part=scene.getObjectByName(name)
 assert(part.parent===base.parent)
}
const bottom=new Box3().setFromObject(scene.getObjectByName('LockerFloor'))
const board=new Box3().setFromObject(scene.getObjectByName('SeatBoard'))
assert(Math.abs(.649-bottom.max.y-2*.0254)<1e-5)
assert(Math.abs(board.min.y-bottom.max.y-.4598)<1e-5)
const shelf=new Box3().setFromObject(groups[35])
assert(shelf.min.z < -1.068 && shelf.max.z > .644)
const tub=new Box3(new Vector3(.1,bottom.min.y,-1.106),new Vector3(.569,.65,.681))
for(const g of groups.slice(17,24))g.traverse(m=>{
 if(!m.isMesh)return
 if(/^(Port|Starboard)Lube(Feed|Grommet)$/.test(m.name)){
  const station=m.name.startsWith('Port')?.16:.36
  const p=m.geometry.attributes.position
  for(let j=0;j<p.count;j++){
   const v=new Vector3().fromBufferAttribute(p,j).applyMatrix4(m.matrixWorld)
   if(tub.containsPoint(v))assert(Math.hypot(v.x-.201,v.z-station)<(m.name.endsWith('Feed')?.012:.015))
  }
 }else assert(!new Box3().setFromObject(m,true).intersectsBox(tub),g.name)
})
console.log('Fixed back and sides, 2 inches below sole, full shelf and engine-room clearance checked')
for(const [prefix,total] of [['BenchSupport',2],['HelmSide',2],['ChairSide',4]]){
 let found=0
 scene.traverse(m=>{if(m.name.startsWith(prefix)){
  found++
  const size=new Box3().setFromObject(m,true).getSize(new Vector3())
  assert(size.x>.41 && size.y>.45 && size.z<.07)
 }})
 assert.equal(found,total)
}
console.log('Eight upholstered triangular sides checked')
const bowl=new Box3().setFromObject(scene.getObjectByName('GalleyBasin'),true)
assert(Math.abs(bowl.max.y-bowl.min.y-12*.0254)<1e-5)
let dialCount=0
scene.traverse(m=>{
 if(m.name.startsWith('GalleyDial')){
  assert(new Vector3(0,1,0).applyQuaternion(m.quaternion).z<0)
  dialCount++
 }
})
assert.equal(dialCount,4)
const dc=scene.getObjectByName('DC_panel'),ac=scene.getObjectByName('AC_panel')
assert(dc.position.x>ac.position.x && dc.position.z===ac.position.z)
assert.equal(dc.parent.children.filter(m=>m.name.startsWith('ACC')).length,5)
for(const [side,count,end] of [['Port',3,4.771],['Starboard',4,5.59]]){
 assert.equal(openings.filter(a=>a.g.name.startsWith(side+"Locker")).length,count)
 for(let i=1;i<=count;i++)assert.equal(scene.getObjectByName(side+"Locker"+i).children.filter(m=>m.name.startsWith("TeakBand")).length,1)
 const first=new Box3().setFromObject(scene.getObjectByName(side+'Locker1'),true)
 const last=new Box3().setFromObject(scene.getObjectByName(side+'Locker'+count),true)
 assert(Math.abs(first.min.x-2.59)<.003 && Math.abs(last.max.x-end)<.003)
}
assert(Math.abs(scene.getObjectByName('BerthDoor').position.x-6.101)<1e-5)
console.log('Window ends, forward locker limits and transverse berth doorway checked')
for(const [name,width] of [['AftEngine',2.4328],['PortFuel',1.2124],['StarboardFuel',1.2124]]){
 const bb=new Box3().setFromObject(scene.getObjectByName(name),true)
 assert(Math.abs(bb.max.z-bb.min.z-width)<1e-5)
}
for(const part of ['GrabRail','HelmRail','MainBowLeg0','MainBowLeg3','Stay0','Stay3','AftBend','UpperStay','BowHinge0','BowHinge3','StayHinge0','StayHinge3']){
 const [a,b]=['Port','Starboard'].map(side=>new Box3().setFromObject(scene.getObjectByName(side+part),true))
 assert(Math.abs(a.min.z+b.max.z)<1e-5 && Math.abs(a.max.x-b.max.x)<1e-5)
}
console.log('Hatch widths and mirrored bridge rails and supports checked')
for(const side of ['Port','Starboard']){
 let end
 for(const part of ['Reveal','Flare','Roll','Cap']){
  const pos=scene.getObjectByName(side+'Coaming'+part).geometry.attributes.position
  const width=part==='Roll'?8:2
  const point=j=>new Vector3().fromBufferAttribute(pos,j)
  if(end){assert.equal(end.length,pos.count/width);for(let j=0;j<end.length;j++)assert(point(j*width).equals(end[j]))}
  end=Array.from({length:pos.count/width},(_,j)=>point((j+1)*width-1))
  if(part==='Cap')end=[end.at(-1),point(pos.count-2)]
 }
 for(let i=4;i<=9;i++){
  const pos=scene.getObjectByName(side+'Return'+i).geometry.attributes.position
  const point=j=>new Vector3().fromBufferAttribute(pos,i===7?[0,18,8,26][j]:j)
  if(end) assert(point(0).equals(end[0]) && point(1).equals(end[1]))
  assert(Math.abs(point(0).z)>1.378)
  assert(Math.abs(point(3).z-point(2).z)>.02 && point(3).x>point(1).x)
  end=[point(2),point(3)]
 }
}
console.log('Both cockpit caps meet the stern and cabin without breaks')
for(let i=0;i<2;i++){
 const p=scene.getObjectByName('SelectorFeed'+(i+1)).geometry.attributes.position
 let passed=false
 for(let j=0;j<p.count;j++){
  const v=new Vector3().fromBufferAttribute(p,j)
  if(j<11)assert(v.distanceTo(new Vector3(.7861+.04*i,.849,1.485))<.009)
  if(j>=p.count-11)assert(v.distanceTo(new Vector3(.262,.822,.055+i*.326))<.009)
  if(Math.abs(v.z-.67)<.012){
   passed=true
   assert(Math.hypot(v.x-.18,v.y-.798)<.03)
  }
 }
 assert(passed)
}
console.log('Both selector feeds clear the locker opening and reach separate positive boots')
const cover=scene.getObjectByName('WaterCover')
const hatchBounds=new Box3().setFromObject(cover.getObjectByName('WaterCarpet'),true)
for(const end of ['Aft','Forward']){
 const foot=scene.getObjectByName('TableFoot'+end)
 const bb=new Box3().setFromObject(foot,true)
 assert(foot.parent===cover && Math.abs(bb.min.y-hatchBounds.max.y)<.001)
 for(const axis of ['x','z'])assert(bb.min[axis]>hatchBounds.min[axis] && bb.max[axis]<hatchBounds.max[axis])
}
const motorBounds=new Box3().setFromObject(scene.getObjectByName('ShurfloMotor'),true)
assert(box.min.x>hatchBounds.min.x && box.max.x<motorBounds.min.x && motorBounds.max.x<hatchBounds.max.x)
console.log('Water hatch contains both feet and spans the tank and forward pump')
import {Triangle} from 'three'
// Check the lift footprint against the port lounge, including the shortened forward return.
const panel=cover.children[0],triangles=[]
function planar(mesh,i){
 const v=new Vector3().fromBufferAttribute(mesh.geometry.attributes.position,i).applyMatrix4(mesh.matrixWorld)
 return v.setY(0)
}
for(let j=0;j<panel.geometry.attributes.position.count;j+=3){
 const t=new Triangle(...[0,1,2].map(k=>planar(panel,j+k)))
 if(t.getArea()>1e-8)triangles.push(t)
}
const hatchSize=hatchBounds.getSize(new Vector3())
assert(Math.abs(triangles.reduce((sum,t)=>sum+t.getArea(),0)-2*hatchSize.x*hatchSize.z)<1e-6,
 'The upper and lower faces of the table hatch must fill the complete rectangle')
const distance=p=>Math.min(...triangles.map(t=>t.closestPointToPoint(p,new Vector3()).distanceTo(p)))
let clearance=Infinity
groups[8].traverse(m=>{
 if(!m.isMesh)return
 for(let j=0;j<m.geometry.attributes.position.count;j++){
  const p=planar(m,j)
  if(p.x>2.38&&p.x<4.05&&p.z>-.56)clearance=Math.min(clearance,distance(p))
 }
})
console.log('Port couch clearance (mm)',clearance*1000)
assert(clearance>.01&&Number.isFinite(clearance))
for(const name of ['TableFootAft','TableFootForward','ShurfloMotor']){
 const mesh=scene.getObjectByName(name)
 for(let j=0;j<mesh.geometry.attributes.position.count;j++)assert(distance(planar(mesh,j))<1e-6,name)
}
const wasteBounds=new Box3().setFromObject(groups[24].children[0],true)
const inletBounds=new Box3().setFromObject(scene.getObjectByName('PortToiletInlet'),true)
assert(inletBounds.min.z<wasteBounds.min.z&&inletBounds.max.z>wasteBounds.min.z&&inletBounds.max.y<wasteBounds.max.y)
const hose=boat.getObjectByName('BowPumpOutHose').geometry.parameters.path
assert(new Box3().setFromObject(scene.getObjectByName('WastePickup'),true).containsPoint(hose.getPoint(0)))
assert(hose.getPoint(1).distanceTo(scene.getObjectByName('WasteDeckFitting').position)<.055)
assert(scene.getObjectByName('BowEye'))
console.log('Port inlet, pump-out endpoints and bow eye checked')
const railBounds=name=>new Box3().setFromObject(scene.getObjectByName(name),true)
const spacing=railBounds('StarboardGrabRail').min.z-railBounds('PortGrabRail').max.z
assert(Math.abs(spacing-.556)<.0001)
for(const side of ['Port','Starboard']){
 const path=boat.getObjectByName(side+'BowRail').geometry.parameters.path
 for(const v of path.getPoints(250))if(v.x>8.8)assert(Math.abs(v.y-1.991)<.0001)
}
const recessBounds=railBounds('BowHatchRecess')
assert(recessBounds.max.y-recessBounds.min.y>.12)
assert(Math.abs(recessBounds.max.y-(1.316+(8.22-7.021)*.143+.0508))<.0001)
assert(scene.getObjectByName('SearchlightHousing'))
console.log('Level bow return, inset and clear rail spacing checked',spacing)
// Sample the outside of each cable through the full sole thickness.
for (const name of ['SelectorFeed1','SelectorFeed2']){
 const vertices=scene.getObjectByName(name).geometry.attributes.position
 let gapSamples=0
 for(let i=0;i<vertices.count;i++){
  const {x,y,z}=new Vector3().fromBufferAttribute(vertices,i)
  if(y>=.581&&y<=.649&&z<1.462){
   assert(x<.21&&x>.012&&z>.681&&z<.792)
   gapSamples++
  }
  if(x>.22&&z<1.462&&z>.681)assert(y<.581)
 }
 assert(gapSamples>0)
}
console.log('Both cable jackets pass inside the wall gap, clear of the aft deck')
for(const [side,index,seats,backs] of [['Port',8,6,12],['Starboard',9,5,7]]){
 const parts=groups[index].children
 assert.equal(groups[index].getObjectByName(side+'Cushions').children.filter(p=>p.name.startsWith(side+'Seat')).length,seats)
 assert.equal(parts.filter(p=>p.name.startsWith(side+'Back')).length,backs)
 const shelf=groups[index].getObjectByName(side+'CornerShelf')
 assert(shelf && new Box3().setFromObject(shelf).getSize(new Vector3()).x>.6)
}
console.log('Salon corner shelves and individual seat and back cushions verified')
const tanks=['PortFuelTank','StarboardFuelTank'].map(name=>new Box3().setFromObject(scene.getObjectByName(name),true))
assert(Math.abs(tanks[1].min.z-tanks[0].max.z-8*.0254)<.00001)
for(const tank of tanks){
 const size=tank.getSize(new Vector3()).divideScalar(.0254)
 assert(Math.abs(size.y-24)<.001)
 assert(Math.abs(size.x*size.y*size.z/231-80)<.001)
 assert(Math.abs(tank.max.x-1.728)<.00001 && tank.max.x<1.746)
 console.log('Nominal 80 US gal, dimensions in inches',size.toArray())
}
const coolingBounds=name=>new Box3().setFromObject(scene.getObjectByName(name),true)
const basket=coolingBounds('SeaStrainer'),intake=coolingBounds('GeneratorThroughHull')
assert(basket.max.x<tanks[1].min.x && basket.min.z>1.1 && basket.max.z<tanks[1].max.z && basket.min.y>intake.max.y)
for(const axis of ['x','z'])assert(Math.abs(basket.getCenter(new Vector3())[axis]-intake.getCenter(new Vector3())[axis])<.001)
const bed=coolingBounds('FuelTankPlatform')
for(const b of [...tanks,coolingBounds('GeneratorPumpPlate')]){
 assert(Math.abs(b.min.y-bed.max.y)<.00001)
 for(const axis of ['x','z'])assert(b.min[axis]>=bed.min[axis]-.00001 && b.max[axis]<=bed.max[axis]+.00001)
}
for(const name of ['GeneratorPumpHead','GeneratorPumpMotor']){
 const b=coolingBounds(name)
 assert(b.min.z>tanks[0].max.z && b.max.z<tanks[1].min.z)
}
for(const name of ['StrainerToPump','PumpToOnan']){
 const path=boat.children[37].getObjectByName(name).geometry.parameters.path
 for(const p of path.getSpacedPoints(300))assert(tanks.every(t=>t.distanceToPoint(p)>.013))
 if(name==='PumpToOnan')assert(coolingBounds('OnanWaterInlet').containsPoint(path.getPoint(1)))
}
console.log('Generator cooling intake alignment, pump fit and hose clearances verified')
const berthBox=name=>new Box3().setFromObject(scene.getObjectByName(name),true)
const pan=berthBox('BerthACPan'),heater=berthBox('BerthWaterHeater'),platform=berthBox('BerthEquipmentBase')
const frame=berthBox('ReturnFrame'),unit=scene.getObjectByName('BerthAirConditioner')
const rim=unit.worldToLocal(new Vector3(frame.max.x,.313,frame.max.z))
assert(Math.abs(frame.max.x-6.478)<.0001 && Math.abs(frame.max.z-.3675)<.0001)
assert(Math.abs(-.003-rim.x-8.5*.0254)<.0001)
const intakeGap=Math.hypot(-.003-rim.x,rim.z-.204)
assert(intakeGap>.23&&intakeGap<.24)
assert(pan.max.z>.79 && pan.min.x>frame.max.x)
const sole=scene.getObjectByName('BerthSole')
for(let i=0;i<sole.geometry.attributes.position.count;i++){
 const p=planar(sole,i)
 if(p.x>6.481)assert(p.z<0)
}
console.log('Starboard intake gap in inches',intakeGap/.0254)
// Their fore-aft projections overlap. Check separation normal to the pan side.
const heaterLocal=unit.worldToLocal(heater.getCenter(new Vector3()))
const heaterRadius=heater.getSize(new Vector3()).x/2
assert(-heaterLocal.z-20.25*.0254/2-heaterRadius>.27 && heater.max.x<platform.max.x)
assert(Math.abs(pan.min.y-platform.max.y)<.001)
assert(new Box3().setFromObject(groups[38],true).max.y<berthBox('BerthHatch').min.y)
console.log('AC offset, forward heater, equipment base and closed lid clearances verified')
const portLine=-.399-4*.0254
for(const name of ['PortSeat5','PortBack5_0_654','PortBack5_0_848','PortShelfTop']){
 const end=new Box3().setFromObject(groups[8].getObjectByName(name),true).max.z
 assert(Math.abs(end-portLine)<.004,name+' ends at '+end)
}
console.log('Port dinette and shelf aligned 4 inches outboard of head wall')
const berthCarpet=new Box3().setFromObject(scene.getObjectByName('BerthSole'),true)
assert(Math.abs(platform.max.y-berthCarpet.max.y-1.5*.0254)<.0001)
for(const name of ['ACCoolingSupply','ACCondensateDrain','HeadSinkDrain','GalleySinkDrain']){
 const points=boat.getObjectByName(name).geometry.parameters.path.getSpacedPoints(600)
 if(name.startsWith('AC')){
  const lane=points.filter(p=>p.x>=5.003&&p.x<=6.036)
  assert(lane.length>100 && lane.every(p=>p.z>.255&&p.z<.31))
 }else{
  const side=name.startsWith('Head')?-1:1
  assert(points.every(p=>side*p.z>1))
  const end=points.at(-1)
  const basin=boat.getObjectByName(side<0?'HeadBowl':'GalleyBasin')
  const port=boat.getObjectByName(side<0?'HeadDrainPort':'GalleyDrainPort')
  assert(points.every((p,i)=>Math.abs(p.x-basin.position.x)<1e-6&&(!i||side*(p.z-points[i-1].z)>=-1e-7)))
  const skin=new Raycaster(end,new Vector3(0,0,side)).intersectObject(groups[0])[0]
  assert(Math.abs(skin.distance-.048)<.001&&Math.abs(end.y-.19)<.001)
  assert(port.position.distanceTo(skin.point)<.005)
 }
 if(name!=='ACCoolingSupply')assert(points.every((v,i)=>!i||v.y<=points[i-1].y+1e-7),name)
}
console.log('Wood platform rise, AC hose routing and continuous drain slopes verified')
const mirrorBounds=new Box3().setFromObject(scene.getObjectByName('PortWallMirror'),true)
assert(Math.abs(mirrorBounds.min.y-berthCarpet.max.y)<.001 && mirrorBounds.max.y>1.85)
assert(Math.abs(mirrorBounds.min.z+1.439)<.001 && Math.abs(mirrorBounds.max.z+.409)<.001)
console.log('Full-width wall mirror meets carpet and headliner')
assert(platform.min.z<-.65 && Math.abs(platform.max.z-1.438)<.002 && platform.max.x>8.16)
for(const name of ['LittleGiant3-MD-SC','PAR37202','UnusedStarboardSeacock','ACCoolingOutlet'])assert(scene.getObjectByName(name),name)
const discharge=boat.getObjectByName('ACCoolingDischarge').geometry.parameters.path.getSpacedPoints(600)
assert(discharge.every((p,i)=>p.y>platform.max.y+.015&&p.z>.54&&(!i||p.y<=discharge[i-1].y)))
assert(boat.getObjectByName('ACCoolingDischarge').geometry.parameters.path.getLength()<1.00)
assert(discharge.at(-1).z>1.3 && berthBox('ACCoolingOutlet').distanceToPoint(discharge.at(-1))<.08)
console.log('Full platform, pumps, unused sump valve and separate AC discharge verified')
const onanHose=boat.getObjectByName('OnanDischarge').geometry.parameters.path
const endPort=berthBox('OnanDischargePort')
assert(endPort.containsPoint(onanHose.getPoint(1)))
assert(Math.abs(endPort.getCenter(new Vector3()).x-.59)<.001 && endPort.min.z>1.3)
const wet=boat.getObjectByName('OnanWetExhaust').geometry.parameters.path
assert(berthBox('WaterliftInlet').containsPoint(wet.getPoint(1)))
assert(berthBox('WaterliftOutlet').containsPoint(onanHose.getPoint(0)))
assert(onanHose.getPoint(1).y>onanHose.getPoint(0).y)
const run=[...wet.getSpacedPoints(500),...onanHose.getSpacedPoints(150)]
assert(berthBox('MCCKMixingElbow').containsPoint(wet.getPoint(0)))
const pulleyRun=run.filter(p=>p.z>.43&&p.z<1.06)
assert(pulleyRun.length>50 && pulleyRun.every(p=>p.x>1.115&&p.x<1.25))
assert(Math.abs(wet.getTangent(1).y)<.01 && wet.getPoint(1).y<berthBox('OnanWaterlift').max.y-.05)
assert.equal(groups[18].children.length,4,"Fire bottle body, neck and two straps only")
for(const index of [21,18]){
 for(const obj of boat.children[index].children){
  const params=obj.geometry.parameters, bounds=new Box3().setFromObject(obj,true)
  const samples=params?.path?.getSpacedPoints(200)
  for(const p of run){
   if(bounds.distanceToPoint(p)>.026)continue
   assert(samples && samples.every(v=>v.distanceTo(p)>.026+params.radius),'MCCK outlet hose interference')
  }
 }
}
console.log('Generator discharge clears starboard engine and fire bottle and meets forward stern fitting')
for(const side of ['Outer','Inner']){
 for(const type of ['Grab','Short']){
  const leg=boat.getObjectByName(side+type+'Stile')
  const bend=boat.getObjectByName(side+type+'Return').geometry.parameters.path
  const top=leg.localToWorld(new Vector3(0,leg.geometry.parameters.height/2,0))
  assert(top.distanceTo(bend.getPoint(0))<.0001)
  const socket=railBounds(side+type+'Socket')
  assert(socket.containsPoint(bend.getPoint(1)))
  assert(Math.abs(socket.min.y-railBounds('HelmBenchBase').max.y)<.00001)
  // Check that each socket lands on the textured field.
  const grip=scene.getObjectByName('HelmLandingGripPad'),g=grip.geometry
  const center=socket.getCenter(new Vector3()),tri=new Triangle(),near=new Vector3()
  center.y=socket.min.y+.00045
  const vertex=i=>new Vector3().fromBufferAttribute(g.attributes.position,g.index?g.index.getX(i):i).applyMatrix4(grip.matrixWorld)
  let closest=Infinity
  for(let i=0;i<(g.index?.count??g.attributes.position.count);i+=3){
   tri.set(vertex(i),vertex(i+1),vertex(i+2))
   closest=Math.min(closest,tri.closestPointToPoint(center,near).distanceTo(center))
  }
  assert(closest<.001,side+type+' socket seating '+closest)
 }
}
console.log('Four ladder rails meet their returns and reach the bridge deck')
const canvas=boat.getObjectByName('CockpitCanvas').geometry.attributes.position
const track=berthBox('ShadeHeaderTrack')
assert(canvas.getY(165)>canvas.getY(0) && canvas.getY(165)-canvas.getY(330)>.28)
for(let i=330;i<363;i++)assert(track.containsPoint(new Vector3().fromBufferAttribute(canvas,i)))
for(const [side,index] of [['Port',0],['Starboard',32]]){
 for(const row of [0,5]){
  const stay=boat.getObjectByName(side+'ShadeStay'+row)
  const end=y=>stay.localToWorld(new Vector3(0,y*stay.geometry.parameters.height/2,0))
  assert(end(1).distanceTo(new Vector3().fromBufferAttribute(canvas,row*33+index))<.013)
  if(side==='Port'){
   const p=end(-1)
   assert(Math.abs(p.x-(1.735-.229+Math.tan(14*Math.PI/180)*(p.y-.621)))<.001 && Math.abs(p.z+.766)<.001)
  }
 }
}
console.log('Shade stays, crown and header track verified')
const feeds=[]
for(const s of [-1,1]){
 const side=s<0?'Port':'Starboard',other=s<0?'Starboard':'Port'
 for(const type of ['Direct','Cross']){
  const path=boat.getObjectByName(side+type+'Feed').geometry.parameters.path
  assert(berthBox(side+type+'Elbow').containsPoint(path.getPoint(0)))
  assert(berthBox((type==='Cross'?other:side)+'SelectorBody').distanceToPoint(path.getPoint(1))<.014)
  feeds.push(path)
 }
 const path=boat.getObjectByName(side+'ToFilter').geometry.parameters.path
 assert(berthBox(side+'SelectorOutlet').containsPoint(path.getPoint(0)))
 assert(berthBox(side+'FilterInlet').containsPoint(path.getPoint(1)))
 feeds.push(path)
}
const fuelSamples=feeds.map(path=>path.getSpacedPoints(300))
for(const [i,points] of fuelSamples.entries()){
 for(const p of points){
  assert([...tanks,berthBox('SeaStrainer')].every(b=>b.distanceToPoint(p)>.009))
  for(let j=0;j<i;j++)assert(fuelSamples[j].every(q=>q.distanceTo(p)>.018))
 }
}
for(const id of [32,33]){
 const fill=boat.children[id].children.find(m=>m.name.includes('hose')).geometry.parameters.path.getSpacedPoints(800)
 for(const p of fuelSamples.flat())assert(fill.every(q=>q.distanceTo(p)>.033))
}
console.log('Four tank feeds and two selector-to-filter hoses checked')
for(const [i,side] of ['Port','Starboard'].entries()){
 const tank=tanks[i]
 for(const name of [side+'FillNeck',side+'Direct',side+'Cross',side+'Sender',...(i?['MCCKPickup']:[])]){
  const b=berthBox(name)
  assert(b.intersectsBox(tank) && b.max.x<tank.min.x+.11,name)
  for(const z of [.25,1.046])assert(!b.intersectsBox(berthBox(side+'Strap'+Math.round(z*1000))),name)
 }
}
const genFuel=boat.getObjectByName('MCCKFuelFeed').geometry.parameters.path
assert(berthBox('MCCKFuelInlet').containsPoint(genFuel.getPoint(1)))
assert(berthBox('MCCKPickup').distanceToPoint(genFuel.getPoint(0))<.02)
for(const p of genFuel.getSpacedPoints(300)){
 assert(tanks.every(b=>b.distanceToPoint(p)>.008))
 assert(fuelSamples.every(row=>row.every(v=>v.distanceTo(p)>.017)))
}
console.log('Aft fittings clear straps and starboard supply reaches MCCK pump')
import {Raycaster} from 'three'
const underside=(x,z)=>new Raycaster(new Vector3(x,-.5,z),new Vector3(0,1,0)).intersectObject(groups[2])[0].point.y
assert(Math.abs(underside(-.865,0)-.085)<.001)
for(const x of [-.79,-.68,-.60])for(const z of [-1,-.47,-.206,0,.206,.47,1])
 assert(Math.abs(underside(x,z)-.148)<.001,'flat landing '+x+' '+z)
for(const side of [-1,1])for(const y of [.54,.61,.70]){
 const probe=new Raycaster(new Vector3(-.296+.282*(y-.502)/.30+.02,y,side*.62),new Vector3(0,0,-side),0,.09)
 assert(!probe.intersectObject(scene.getObjectByName('FenderRack')).length,'liner clear of incline')
}
// From below, the first hit inside each hollow step is the tread liner.
// Looking aft from the transom must not hit a second transom skin.
for(const [s,side] of [[-1,'Port'],[1,'Starboard']]){
 assert(Math.abs(underside(-.46,s*.85)-.49)<.001)
 for(const z of [.08,.42,.75,1.12])for(const y of [.14,.32,.46]){
  const ray=new Raycaster(new Vector3(.08,y,s*z),new Vector3(-1,0,0),0,.31)
  assert(!ray.intersectObject(groups[2]).length,side+' transom reveal '+z+' '+y)
 }
 const flange=scene.getObjectByName(side+'SwimMount')
 for(let j=0;j<3;j++){
  const head=scene.getObjectByName(side+'SwimHead'+j)
  const ray=new Raycaster(head.getWorldPosition(new Vector3()),new Vector3(1,.205,0).normalize(),0,.03)
  assert(ray.intersectObject(flange).length,side+' fastener on flange')
  assert(ray.intersectObject(groups[0]).length,side+' fastener reaches transom')
 }
}
assert(Math.abs(underside(-.18,.9)-.755)<.001,'open upper boarding tread')
console.log('Open platform shell and both bolted transom flanges verified')
const platformVertices=scene.getObjectByName('RakedLanding')
const rimPoints=Array.from({length:platformVertices.geometry.attributes.position.count},(_,i)=>
 new Vector3().fromBufferAttribute(platformVertices.geometry.attributes.position,i).applyMatrix4(platformVertices.matrixWorld))
for(const p of rimPoints.filter(p=>p.x>0))assert(Math.abs(p.x-.205*(.37-p.y))<.002)
const halfWidth=pts=>Math.max(...pts.map(p=>Math.abs(p.z)))
const joinWidth=halfWidth(rimPoints.filter(p=>p.x>0))
assert(joinWidth<1.46&&joinWidth>1.44&&halfWidth(rimPoints.filter(p=>p.x<-.775))<joinWidth-.055)
for(const s of [-1,1])for(const y of [-.24,-.125,.02]){
 const shield=scene.getObjectByName((s<0?'Port':'Starboard')+'Shield')
 const x=new Raycaster(new Vector3(1,y,s*.713),new Vector3(-1,0,0)).intersectObject(shield)[0].point.x
 assert(Math.abs(x-.205*(.37-y)-.008)<.001)
}
console.log('Verified transom rake, both drive shields, platform joint, taper and recessed bottom')
const lift=berthBox('OnanWaterlift')
assert(lift.max.x<basket.min.x && lift.min.x>.8 && lift.min.z>1.13)
assert(!lift.intersectsBox(berthBox('StarboardFuelFilter')))
for(const p of run)assert(basket.distanceToPoint(p)>.026&&berthBox('StarboardFuelFilter').distanceToPoint(p)>.026)
console.log('Waterlift beside starboard engine, aft of strainer and clear of filter')

for(const [side,z] of [['Port',-.713],['Starboard',.713]]){
 const filter=berthBox(side+'OilFilter')
 assert(filter.max.z<z && filter.max.y<-.19 && filter.max.x<.45)
 assert(filter.min.y>-.62+.265/.922*Math.max(Math.abs(filter.min.z),Math.abs(filter.max.z)))
}
const portWall=[[6.41,-.174],[6.85,-.558],[7.44,-.66],[7.952,-.597],[8.16,-.472]]
for(const part of ['BerthEquipmentBase','BerthHatchSupport']){
 const mesh=scene.getObjectByName(part),positions=mesh.geometry.attributes.position
 for(let i=0;i<positions.count;i++){
  const {x,z}=new Vector3().fromBufferAttribute(positions,i).applyMatrix4(mesh.matrixWorld)
  assert(x>6.163)
  const j=portWall.findIndex(([u])=>u>=x)
  if(j<1)continue
  const [a,b]=portWall[j-1],[c,d]=portWall[j]
  assert(z>b+(d-b)*(x-a)/(c-a)+.002,part+' at '+[x,z])
 }
}
const trim=berthBox('BerthEdgePadding')
assert(Math.abs(trim.min.x-6.39)<.002 && trim.max.x>7.01 && trim.max.x<7.03 && trim.max.z>.47 && trim.min.z<-.61)
console.log('Berth plywood and hatch support clear the walls, padding wraps the corner')
// The fiberglass terminates on the frame seat, never on its inner face.
const lip=boat.getObjectByName('BowHatchRecess').geometry.attributes.position
const bowFrame=boat.getObjectByName('BowHatchFrame').geometry.attributes.position
for(let i=0;i<37;i++)assert(new Vector3().fromBufferAttribute(lip,lip.count-37+i).equals(new Vector3().fromBufferAttribute(bowFrame,37+i)))
const hatchSpan=row=>{
 const pts=Array.from({length:37},(_,i)=>new Vector3().fromBufferAttribute(bowFrame,row*37+i))
 const size=new Box3().setFromPoints(pts).getSize(new Vector3())
 return [Math.hypot(size.x,size.y),size.z]
}
for(const [row,width] of [[0,.501],[1,.556],[4,.489]])
 for(const span of hatchSpan(row))assert(Math.abs(span-width)<1e-5)
{
 const {g,amount}=openings.find(o=>o.g.name==='BowHatch')
 g.children[0].geometry.computeBoundingBox()
 const dims=g.children[0].geometry.boundingBox.getSize(new Vector3())
 assert(Math.abs(dims.x-.567)<1e-5&&Math.abs(dims.z-.560)<1e-5)
 const rails=['Port','Starboard'].map(side=>railBounds(side+'GrabRail'))
 for(let i=0;i<=40;i++){
  g.rotation.z=amount*i/40
  const bounds=new Box3().setFromObject(g,true)
  assert(rails.every(r=>!bounds.intersectsBox(r)))
 }
 g.rotation.z=0
 g.updateMatrixWorld(true)
}
console.log('Bow hatch recess meets frame around the entire seat')
const shoes=boat.getObjectsByProperty('name','GrabRailFoot')
assert.equal(shoes.length,6)
for(const foot of shoes){
 const p=foot.geometry.attributes.position
 for(let j=0;j<p.count;j++){
  const v=new Vector3().fromBufferAttribute(p,j).add(foot.position)
  assert(v.y>=1.316+(8.22-v.x)*.143+.0508-.000001)
 }
}
for(const [side,count] of [['Port',2],['Starboard',3]]){
 const lenses=[]
 scene.traverse(m=>{if(new RegExp('^'+side+'RGBWW[0-9]+$').test(m.name))lenses.push(m)})
 assert.equal(lenses.length,count)
 for(const m of lenses){
  const b=berthBox(m.name)
  assert(side==='Port'?b.max.z<0:b.min.z>0)
  assert(berthBox(m.name+'Bezel').intersectsBox(b))
 }
}
console.log('Salon RGBWW fixtures verified')
assert(berthBox('BerthLightBase').max.x<berthBox('BowHatchFrame').min.x)
assert(berthBox('SetteeACControl').min.z>.69)
assert(berthBox('StereoCubby').min.x>berthBox('StorageCubby').max.x)
for(const k of ['HuePower','HueUp','HueDown','HueScene'])assert(boat.getObjectByName(k))
const anchor=boat.getObjectByName('AnchorLocker')
const ledge=berthBox('BerthHeadShelf')
for(let j=0;j<=24;j++){
 anchor.rotation.z=1.39*j/24
 anchor.updateWorldMatrix(true,true)
 const b=new Box3().setFromObject(anchor,true)
 assert(b.min.y>ledge.max.y)
}
anchor.rotation.z=0
assert(berthBox('Headrest0').max.x<berthBox('Headrest1').max.x)
console.log('Anchor hatch clears head shelf over full swing')
const pantry=scene.getObjectByName('PortPullout')
const pantryBounds=new Box3().setFromObject(pantry,true)
const frontBounds=new Box3().setFromObject(pantry.getObjectByName('PortPulloutFace'),true)
for(const over of [4.2325-frontBounds.min.x,frontBounds.max.x-4.6225,.115-frontBounds.min.y,frontBounds.max.y-.831])
 assert(Math.abs(over-.015)<.0001)
assert(frontBounds.min.z>-.5291)
for(const piece of pantry.children){
 const b=new Box3().setFromObject(piece,true)
 if(b.min.z<-.5291)assert(b.min.x>4.2325&&b.max.x<4.6225&&b.min.y>.115&&b.max.y<.831)
}
assert(pantryBounds.min.z>-1.2345&&pantryBounds.max.z+.465<0)
assert.equal(openings.filter(a=>a.g.name.endsWith('Pullout')).length,1)
for(const side of ['Port','Starboard']){
 for(const place of ['Stern','AftWindow','Spring','Bow']){
  const name=side+place+'Cleat'
  const bar=boat.getObjectByName(name)
  const feet=bar.parent.children.filter(m=>m.name===name+'Foot')
  assert.equal(feet.length,2)
  const run=feet[1].position.clone().sub(feet[0].position).normalize()
  if(place==='Stern'){
   assert(Math.abs(run.y/run.x-.599/.788)<.001)
   assert(Math.abs(run.z-(side==='Port'?-1:1)*.1118)<.001)
   const land=boat.getObjectByName(side+'SternLand')
   land.updateWorldMatrix(true,false)
   const normal=new Vector3(-.599,.788,0).normalize()
   for(const foot of feet){
    const ray=new Raycaster(foot.position.clone().addScaledVector(normal,.05),normal.clone().negate())
    const hit=ray.intersectObject(land)[0]
    assert(hit && Math.abs(hit.distance-.05318)<.001,side+' stern cleat seating')
   }
  }
  if(place==='Bow')assert((side==='Port'?1:-1)*run.z>.4)
 }
}
assert(boat.getObjectByName('PulpitCleat'))
const controlsX=scene.getObjectByName('MicrowaveKeypad').position.x
assert(controlsX>railBounds('MicrowaveGlass').max.x)
assert.equal(controlsX,scene.getObjectByName('MicrowaveDisplay').position.x)
for(let i=0;i<12;i++)assert(scene.getObjectByName('MicrowaveKey'+i))
for(let i=1;i<=4;i++)assert(Math.abs(scene.getObjectByName('StarboardLocker'+i).position.y-1.882)<1e-5)
for(let i=2;i<=3;i++)assert.equal(railBounds('StarboardRGBWW'+i).min.y,railBounds('StarboardRGBWW1').min.y)
assert(Math.abs(railBounds('Microwave').max.x-4.7483)<1e-5)
for(const name of ['BowRoller','RollerGuide'])assert.equal(boat.getObjectsByProperty('name',name).length,2)
for(const name of ['KeeperPin','DanforthStock','ChromeChainCover','DanforthShank','PortFluke','StarboardFluke','RodeLink0'])assert(scene.getObjectByName(name),name)
console.log('Level starboard lockers, microwave fit and pulpit hardware verified')
for(const side of ['Port','Starboard']){
 const shelf=railBounds(side+'WindowShelf'),wall=railBounds(side+'SillWall')
 assert(Math.abs(shelf.max.z-shelf.min.z-.1016)<1e-5)
 assert(Math.abs(shelf.max.y-wall.min.y)<1e-5)
 const blindBox=railBounds(side+'Blind')
 assert(blindBox.min.z>shelf.min.z && blindBox.max.z<shelf.max.z)
 assert(blindBox.min.x>shelf.min.x && blindBox.max.x<shelf.max.x)
 assert(Math.abs(blindBox.min.y-shelf.max.y-.006)<1e-5)
}
const gap=railBounds('PortSillPad').min.y-railBounds('Microwave').max.y
assert(gap>.005 && gap<.007)
console.log('Both window shelves and microwave clearance verified')
assert.equal(scene.getObjectByName('BerthBedding').children.length,4)
assert(Math.abs(railBounds('Mattress').max.y-.776)<1e-5)
for(const name of ['SpiritBurnerLeft','SpiritBurnerRight','StoveGlass','StoveLatch','ElementMarkings'])assert(scene.getObjectByName(name))
scene.traverse(m=>{
 if(m.name.startsWith('GalleyDial')){
  const knob=new Box3().setFromObject(m,true)
  assert(knob.max.y<.919 && knob.min.z>.78 && knob.max.z<.86)
 }
})
assert(railBounds('StoveGlass').min.y>.92)
console.log('Princess stove lid, burner wells and recessed knobs verified')
for(const side of ['Port','Starboard']){
 const base=railBounds(side+'LockerBase'),wall=railBounds(side+'SillWall')
 assert(Math.abs(wall.max.y-base.min.y)<1e-5)
 assert(wall.max.z-wall.min.z>.07)
 for(const i of [0,1]){
  const e=railBounds(side+'SillEnd'+i)
  assert(Math.abs(e.max.y-base.min.y)<1e-5)
  assert(Math.abs((side==='Port'?-e.max.z:e.min.z)-(.712+(6.074-e.min.x)*.028))<1e-5)
  assert(Math.abs(i?e.max.x-(side==='Port'?4.7483:base.max.x):e.min.x-base.min.x)<1e-5)
 }
 for(let i=1;i<=(side==='Port'?2:3);i++)assert(!wall.intersectsBox(railBounds(side+'RGBWW'+i+'Bezel')))
}
console.log('Window surrounds meet the cabinet ends and clear all five lights')
for(const name of ['ForwardSpeaker','AftSpeaker','DC_panel','AC_panel']){
 const b=railBounds(name)
 assert(Math.abs(b.getCenter(new Vector3()).y-1.095)<1e-5)
 assert(b.min.z>railBounds('PanelSurround').min.z)
}
assert(boat.getObjectsByProperty('name','Salon glazing').some(m=>Math.abs(new Box3().setFromObject(m).max.x-6.074)<1e-5))
assert(Math.abs(railBounds('StarboardSillWall').max.x-6.064)<1e-5)
assert(railBounds('StarboardRail').max.x>6.05)
assert(railBounds('CurvedCeiling').min.x<railBounds('SalonCeiling').max.x && railBounds('CurvedCeiling').max.x>5.84)
assert(boat.getObjectsByProperty('name','Salon glazing').filter(m=>Math.abs(new Box3().setFromObject(m).max.x-6.074)<1e-5).length===2)
assert(railBounds('HeadWindowLiner').max.x>6.07)
console.log('Recessed panel, speaker centers and starboard window extension verified')
for(const name of ['Generator','AC','Unused']){
 const mouth=coolingBounds(name+'Mouth'), flange=coolingBounds(name+'ThroughHull')
 assert(mouth.max.y<0 && flange.intersectsBox(mouth))
 assert(mouth.getCenter(new Vector3()).y<flange.getCenter(new Vector3()).y)
}
console.log('All three underwater intake screens face outward below the waterline')
{
 for(const [side,z] of [['Port',0],['Starboard',.73]]){
  const wall=berthBox(side+'ShelfWall'),cheek=berthBox(side+'StairCheek')
  assert(wall.intersectsBox(berthBox(side+'CornerShelf')) && wall.intersectsBox(cheek))
  assert(Math.abs(cheek[side==='Port'?'max':'min'].z-z)<1e-5)
  assert(cheek.min.y<.072)
 }
 const shank=scene.getObjectByName('DanforthShank'),pin=scene.getObjectByName('KeeperPin')
 const p=shank.worldToLocal(pin.getWorldPosition(new Vector3()))
 assert(p.x>0&&p.x<.757&&p.y>.0375&&p.y<.041)
 const links=[]
 for(let i=0;scene.getObjectByName('RodeLink'+i);i++)links.push(scene.getObjectByName('RodeLink'+i).position)
 for(const x of [8.814,8.906]){
  let turn=0,last
  for(const p of links){
   const a=Math.atan2(p.z,p.x-x)
   if(last!==undefined)turn+=Math.atan2(Math.sin(a-last),Math.cos(a-last))
   last=a
  }
  assert(Math.abs(turn-3*Math.PI)<.1,turn)
 }
 console.log('Both shelf walls, keeper clearance and single chain turn verified')
}
{
 const board=scene.getObjectByName('BerthEquipmentBase'),p=board.geometry.attributes.position
 let gap=Infinity
 const triangles=[]
 for(const m of groups[0].children){
  const g=m.geometry
  if(g?.type!=='BufferGeometry'||!g.index)continue
  for(let i=0;i<g.index.count;i+=3){
   const t=new Triangle(...[0,1,2].map(k=>new Vector3().fromBufferAttribute(g.attributes.position,g.index.getX(i+k)).applyMatrix4(m.matrixWorld)))
   if(Math.max(t.a.x,t.b.x,t.c.x)>6)triangles.push(t)
  }
 }
 const near=new Vector3()
 for(let i=0;i<p.count;i++){
  const v=new Vector3().fromBufferAttribute(p,i).applyMatrix4(board.matrixWorld)
  for(const t of triangles)gap=Math.min(gap,t.closestPointToPoint(v,near).distanceTo(v))
 }
 console.log('Minimum sampled equipment platform gap (mm)',gap*1000)
 assert(Number.isFinite(gap)&&gap>=.0254)
 for(const mesh of [scene.getObjectByName('BerthACPan'),scene.getObjectByName('BerthWaterHeater')]){
  const a=mesh.geometry.attributes.position
  for(let i=0;i<a.count;i+=9){
   const v=new Vector3().fromBufferAttribute(a,i).applyMatrix4(mesh.matrixWorld)
   v.y=.5
   if(!new Raycaster(v,new Vector3(0,-1,0)).intersectObject(board).length)
    assert([[7.23,-.147,.022],[7.774,.456,.022]].some(([x,z,r])=>Math.hypot(v.x-x,v.z-z)<=r+.001))
  }
 }
}
const aftPad=berthBox('AftSeatCushion')
assert(aftPad.min.x<=.085 && aftPad.max.x>.585 && Math.abs(aftPad.min.y-board.max.y)<.001)
console.log('Aft cushion covers the fixed rear ledge and extends beyond the hinge')
assert(Math.abs(berthBox('BellBracket').max.z-1.35)<1e-5)
assert(berthBox('BellClapper').max.y<berthBox('CockpitBell').min.y)
assert(berthBox('BellArm').intersectsBox(berthBox('BellBracket')))
for(const side of ['Starboard','Port']){
 const step=berthBox(side+'LockerStep')
 assert(Math.abs(step.max.z-step.min.z-.1016)<1e-5)
 for(const key of ['AftEngine','PortFuel','StarboardFuel'])assert(!step.intersectsBox(berthBox(key)))
 const lower=scene.getObjectByName(side+'Lower'),upper=scene.getObjectByName(side+'Upper')
 assert(Math.abs(upper.position.z-lower.position.z)<1e-5)
}
console.log('Both four-inch cockpit steps clear all three service panels')

const wheelCenter=railBounds('SteeringWheel').getCenter(new Vector3())
const compassCenter=railBounds('HelmCompass').getCenter(new Vector3())
const screenFoot=boat.getObjectByName('WindscreenRail').geometry.parameters.path.getPoints(400)
 .reduce((a,b)=>Math.abs(a.z-wheelCenter.z)<Math.abs(b.z-wheelCenter.z)?a:b)
const railReach=screenFoot.x-wheelCenter.x
const glassVerts=scene.getObjectByName('HelmWindshield').geometry.attributes.position
const sill=new Vector3().fromBufferAttribute(glassVerts,80)
const rise=new Vector3().fromBufferAttribute(glassVerts,81).sub(sill)
assert(Math.abs(sill.x-4.7776)<1e-5 && Math.abs(sill.y-2.68)<1e-5)
assert(Math.abs(Math.atan2(rise.x,rise.y)*180/Math.PI-41)<.01)
assert(railReach>.995 && railReach<1.025)
assert(Math.abs(compassCenter.z-wheelCenter.z)<.001)
assert(screenFoot.x-compassCenter.x>.41 && screenFoot.x-compassCenter.x<.465)
console.log('Wheel to upper rail along helm centerline (m)',railReach)
const landing=scene.getObjectByName('BoardingLanding'),lockerLedge=scene.getObjectByName('StarboardLockerStep')
for(let i=0;i<=100;i++){
 const t=i/100
 const point=new Vector3(.15+Math.max(0,t-.4)*1.71,1.2,.82+Math.min(t,.4)*1.45)
 const hit=new Raycaster(point,new Vector3(0,-1,0)).intersectObjects([landing,lockerLedge])[0]
 assert(hit)
 if(point.x<=.22)assert(Math.abs(hit.point.y-1.059)<1e-5)
 if(point.x>=.54)for(const side of ['Port','Starboard']){
  const ray=new Raycaster(new Vector3(point.x,1.4,0),new Vector3(0,0,side==='Port'?-1:1))
  const deck=scene.getObjectByName(side+'CoamingReveal').geometry.attributes.position
  let j=2
  while(deck.getX(j)<point.x)j+=2
  const u=(point.x-deck.getX(j-2))/(deck.getX(j)-deck.getX(j-2))
  const y=deck.getY(j-2)*(1-u)+deck.getY(j)*u
  ray.ray.origin.z=ray.ray.direction.z*1.439
  ray.ray.direction.set(0,-1,0)
  const ledge=ray.intersectObject(scene.getObjectByName(side+'LockerStep'))[0]
  assert(ledge && Math.abs(ledge.point.y-y)<.0001)
 }
}
console.log('Locker ledges follow the lower decks above both hatches')
for(const side of ['Port','Starboard']){
 const wing=berthBox(side+'WingSoffit'),jamb=berthBox(side+'CockpitWall')
 assert(Math.abs(Math.min(Math.abs(jamb.min.z),Math.abs(jamb.max.z))-1.35)<.00001)
 assert(jamb.max.x-wing.min.x>.28 && Math.abs(jamb.max.y-wing.min.y)<.0001)
 assert(Math.abs(wing.max.z-wing.min.z)>.26)
 assert(Math.abs(berthBox(side+'WingDeck').max.y-wing.min.y-.058)<.0001)
}
console.log('Both flybridge returns project past the flush cockpit walls')

{
 const pane=berthBox('SlidingPane')
 const angle=Math.atan2(pane.max.x-pane.min.x,pane.max.y-pane.min.y)*180/Math.PI
 assert(Math.abs(angle-14)<.01 && Math.abs(pane.min.x-1.719)<.001)
 console.log('Sliding door rake from vertical (degrees)',angle)
}

// Review the generated deck independently of the rail hardware.
{
 const deck=boat.children[3].children
 boat.updateMatrixWorld(true)
 const skin=deck.slice(0,deck.findIndex(m=>m.name==='PortGrabRail'))
 const sheer=new Box3().setFromObject(boat.children[0],true)
 console.log('Hull group width including trim',sheer.max.z-sheer.min.z)
 assert(Math.abs(sheer.min.z+sheer.max.z)<.002)
 assert(sheer.max.z>1.675&&sheer.max.z<1.72)
 for(const side of ['Port','Starboard']){
  const s=side==='Port'?-1:1
  const rail=railBounds(side+'GrabRail')
  const z=rail.getCenter(new Vector3()).z
  const tier=scene.getObjectByName('ForwardTierBase')
  const toe=new Raycaster(new Vector3(7,1.65701,z),new Vector3(-1,0,0)).intersectObject(tier)[0]
  assert(toe && Math.abs(rail.min.x-toe.point.x-.038)<.003)
  assert(Math.abs(rail.max.x-(8.146-.127-.278/Math.hypot(1,.143)-.326))<.003)
  for(const foot of shoes.filter(m=>Math.abs(m.position.z-z)<.001)){
   const pos=foot.geometry.attributes.position
   for(let j=0;j<pos.count;j++){
    if(pos.getY(j)>.009)continue
    const v=new Vector3().fromBufferAttribute(pos,j).add(foot.position)
    const hit=new Raycaster(v.clone().setY(1.8),new Vector3(0,-1,0)).intersectObjects(skin)[0]
    assert(hit&&Math.abs(hit.point.y-v.y)<.001)
   }
  }
  let clearance=Infinity
  const cable=boat.getObjectByName(side+'BowMidRail').geometry.parameters.path
  for(const v of cable.getPoints(450)){
   if(v.x>7.6)continue
   const hit=new Raycaster(new Vector3(v.x,v.y,s*2),new Vector3(0,0,-s)).intersectObjects(skin)[0]
   if(hit)clearance=Math.min(clearance,s*(v.z-hit.point.z)-.005)
  }
  assert(Number.isFinite(clearance)&&clearance>.08)
  console.log(side,'minimum sampled midrail clearance (mm)',clearance*1000)
 }
}

// Both returns start nearly parallel to the straight wings and turn
// continuously into a symmetric face, with the centreline fixed.
{
 const points=boat.getObjectByName('BridgeForebody').geometry.attributes.position
 const at=(i,j)=>new Vector3().fromBufferAttribute(points,i*33+j)
 assert(Math.abs(at(40,0).x-5.944)<1e-5)
 const band=scene.getObjectByName('ForwardTierBand').geometry.attributes.position
 for(const x of [i=>at(i,0).x,i=>band.getX(2*i)]){
  assert(x(40)-x(20)>.1 && x(20)-x(0)>.2)
 }
 for(let j=0;j<=32;j++){
  for(let i=0;i<40;i++){
   const p=at(i,j),q=at(80-i,j)
   assert(Math.abs(p.x-q.x)+Math.abs(p.z+q.z)<1e-5)
   assert(at(i+1,j).x>=p.x-1e-6&&at(i+1,j).z>p.z)
  }
  if(j<=16)assert(at(1,j).sub(at(0,j)).normalize().x>.99)
 }
 console.log('Bridge corners and centreline verified')
}
// The port V8 also turns to its own starboard, never mirror this loop.
{
 const controls=boat.children[43]
 assert.equal(controls.children.filter(m=>m.name.includes('Remote')).length,4)
 for(const [side,z] of [['Port',-.713],['Starboard',.713]]){
  function route(type){
   assert(groups[43].getObjectByName(side+type))
   return controls.getObjectByName(side+type).geometry.parameters.path.points
  }
  for(const type of ['RemoteShift','RemoteThrottle']){
   const pts=route(type)
   assert(pts.some(p=>p.x===1.766&&p.z>1.435&&p.z<1.594&&Math.abs(p.y-.392)<.02))
   const aftEdge=new Box3().setFromObject(groups[9].getObjectByName('PanelSurround'),true).min.x
   const path=controls.getObjectByName(side+type).geometry.parameters.path
   const samples=path.getSpacedPoints(1000)
   const entry=samples.find(p=>p.z>=1.333)
   assert(entry.x>3.543-helmSetback&&entry.x<3.62-helmSetback&&entry.y>2.023&&entry.y<2.056)
   assert(samples.filter(p=>p.x>2.59&&p.x<3.38-helmSetback).every(p=>p.y>2.023&&p.y<2.056&&p.z>1.39))
   assert(samples.some(p=>p.x>3.83&&p.y<2.056&&p.z<1.27))
   const drop=samples.filter(p=>p.y>=.83&&p.y<=1.96)
   assert(drop.length>80&&drop.every(p=>p.x<aftEdge-.05&&p.x>aftEdge-.10&&p.z>1.38))
   const skin=[]
   boat.traverse(m=>{if(/^Starboard(Upper|WindowStep|Blue)/.test(m.name))skin.push(m)})
   for(const p of drop.filter(p=>p.y>1.355&&p.y<1.955)){
    const inner=new Raycaster(p,new Vector3(0,0,-1)).intersectObject(boat.getObjectByName('StarboardCableLiner'))[0]
    const outer=new Raycaster(p,new Vector3(0,0,1)).intersectObjects(skin)[0]
    assert(inner?.distance>.01&&outer?.distance>.01)
   }
   // Check the outside of each 10 mm jacket in the narrow wall cavity.
   const jacket=controls.getObjectByName(side+type).geometry.attributes.position
   for(let k=0;k<jacket.count;k++){
    const v=new Vector3().fromBufferAttribute(jacket,k)
    if(v.y<1.205||v.y>1.351)continue
    const inner=new Raycaster(v,new Vector3(0,0,-1)).intersectObject(boat.getObjectByName('StarboardSalonLiner'))[0]
    const outer=new Raycaster(v,new Vector3(0,0,1)).intersectObjects(boat.children[3].children.filter(m=>m.isMesh&&(!m.name||skin.includes(m))))[0]
    assert(inner?.distance>.003 && outer?.distance>.003,side+type+' outside wall cavity '+v.toArray())
   }
   const turn=pts.findIndex(p=>p.x<.15&&p.z>z+.34&&p.z<z+.6)
   assert(turn>0&&pts.slice(turn+1).every(p=>p.x>=pts[turn].x))
   assert(pts.at(-1).x>pts.at(-2).x)
   assert(Math.abs(pts.at(-1).z-z-(type==='RemoteShift'?.208:-.163))<1e-6)
  }
  const plate=new Box3().setFromObject(groups[43].getObjectByName(side+'ShiftPlate'),true)
  const size=plate.getSize(new Vector3())
  assert(size.y>.12&&size.z<.01&&plate.min.z>z+.16&&plate.max.z<z+.2)
  const throttle=route('RemoteThrottle'),shift=route('RemoteShift')
  assert(shift.slice(0,-4).every((p,i)=>p.distanceTo(throttle[i])<.045))
  const loop=route('DriveShift')
  assert(loop[0].x<0&&loop[0].z>z)
  const under=loop.findIndex(p=>Math.abs(p.x-.386)<.05&&p.y<-.195&&p.z-z>.22&&p.z-z<.358)
  assert(under>0)
  assert(loop.slice(under).some(p=>p.x<.11&&p.y>.23&&p.z>z))
  assert(Math.abs(loop.at(-1).z-z-.208)<1e-6&&loop.at(-1).x===.343)
 }
 console.log('Four helm runs and two starboard-side Alpha loops verified')
}
const cubbyEnd=groups.flatMap(g=>g.getObjectsByProperty('name','GalleyCubbyEnd'))[0]
cubbyEnd.geometry.computeBoundingBox()
const endSize=cubbyEnd.geometry.boundingBox.getSize(new Vector3())
assert(endSize.x>=.018&&endSize.y>.4&&endSize.z>=.159)
{
 const charger=groups[44], bounds=new Box3().setFromObject(charger.getObjectByName('NewproCase'),true)
 assert(bounds.max.z< -1.1&&bounds.max.x<1.1)
 assert(charger.getObjectByName('NewproAmmeter')&&charger.getObjectByName('NewproVents'))
 assert.equal(boat.children[44].getObjectsByProperty('name','UntracedLead').length,2)
 for(const i of [13,16,19,32])groups[i].traverse(m=>{if(m.isMesh)assert(!bounds.intersectsBox(new Box3().setFromObject(m,true)))})
 console.log('Charger clears port V8, tank and stringers')
}

{
 const doors=openings.filter(a=>a.tambour&&a.g.name!=="BerthTambour")
 assert.equal(doors.length,2)
 const gap=()=>doors[0].g.children[0].position.distanceTo(doors[1].g.children[0].position)
 const pitch=gap()
 assert(pitch>.015&&pitch<.018)
 for(let i=0;i<=30;i++){
  for(const a of doors){
   a.pose(i/30)
   const slats=a.g.children
   for(let j=1;j<slats.length;j++){
    const distance=slats[j].position.distanceTo(slats[j-1].position)
    assert(Math.abs(distance-pitch)<.0001)
   }
  }
 }
 assert(gap()>.34 && gap()<.39)
 for(const a of doors){
  const pull=scene.getObjectByName(a.g.name+'Pull')
  assert(pull.parent.name===a.g.name+'Slat1' && pull.material.map)
 }
 for(const id of ['Lower','Upper']){
  const edge=scene.getObjectByName('Tambour'+id+'Edge')
  assert(edge.material.map && railBounds(edge.name).max.y<railBounds('Tambour'+id).max.y)
 }
 assert(railBounds('TambourUpperEdge').min.y-railBounds('TambourLower').max.y>.17)
 for(const a of doors)a.pose(0)
 console.log('Both tambours meet, follow the rail and clear the opening')
}
{
 const bounds=n=>new Box3().setFromObject(scene.getObjectByName(n),true)
 const a=bounds('HeadWindowLiner'),b=bounds('HeadRecessLiner'),sill=bounds('PortWindowShelf')
 for(const opening of [a,b])assert(Math.abs(opening.getSize(new Vector3()).z-sill.getSize(new Vector3()).z)<1e-5)
 assert(b.max.z<a.max.z)
 const pts=boat.getObjectByName('HeadBowl').geometry.parameters.points
 assert(Math.abs(pts[48].y-pts[0].y-6*.0254)<1e-6)
 const r=(.163**2+.1524**2)/(.3048)
 for(const p of pts.slice(0,49))assert(Math.abs(Math.hypot(p.x,p.y-pts[0].y-r)-r)<1e-6)
 console.log('Verified spherical head basin and matching sill depths')
}
for(const name of ['VanityForward','VanityDrawer','VanityAftDoor','VanityBowDoor']){
 const clip=loaded.animations.find(c=>c.name==='Open '+name)
 const door=scene.getObjectByName(name)
 const front=()=>{const b=new Box3().setFromObject(door,true);return name==="VanityAftDoor"?-b.max.x:name==="VanityBowDoor"?b.min.x:b.max.z}
 const closed=front(), mixer=new AnimationMixer(scene)
 const action=mixer.clipAction(clip).setLoop(LoopOnce,1)
 action.clampWhenFinished=true
 action.play()
 mixer.update(clip.duration)
 assert(front()>closed+.08,name)
 mixer.stopAllAction()
 assert(Math.abs(front()-closed)<1e-5)
}
assert(!openings.some(a=>/^Head.*Locker/.test(a.g.name)))
assert(Math.abs(new Box3().setFromObject(scene.getObjectByName('PortLockerBase'),true).max.x-4.771)<1e-5)
console.log('Checked four vanity parts and port cabinet termination at the head wall')
{
 const drawers=openings.filter(a=>a.g.name.startsWith('GalleyDrawer'))
 assert.equal(drawers.length,3)
 assert(drawers.every(a=>a.g.position.x===drawers[0].g.position.x))
 assert(Math.abs(railBounds('FridgeThreshold').min.y-.071)<1e-5)
 for(const a of drawers)assert(Math.abs(railBounds(a.g.name).getSize(new Vector3()).x-.228)<1e-5)
 const tray=scene.getObjectByName('FridgeDrawer')
 const start=tray.getWorldPosition(new Vector3())
 const testMixer=new AnimationMixer(scene)
 const run=testMixer.clipAction(loaded.animations.find(c=>c.name==='Open FridgeDrawer'))
 run.clampWhenFinished=true
 run.setLoop(LoopOnce,1).play()
 for(let i=1;i<=15;i++){
  testMixer.update(.05)
  const d=tray.getWorldPosition(new Vector3()).sub(start)
  assert(d.distanceTo(new Vector3(Math.cos(.39),0,-Math.sin(.39)).multiplyScalar(.255*i/15))<1e-5)
  assert(railBounds('FridgeDrawer').min.y>railBounds('GalleyFridge').max.y)
  // Compare along the angled counter edge, in the slide frame.
  const edge=new Vector3(Math.sin(.39),0,Math.cos(.39))
  const jamb=railBounds('UnderSink').min.sub(tray.parent.getWorldPosition(new Vector3()))
  assert(jamb.dot(edge)>.199)
 }
 testMixer.stopAllAction()
 assert(tray.getWorldPosition(new Vector3()).distanceTo(start)<1e-5)
 for(const name of ['GalleyFridge','MicrowaveDoor','UnderSink']){
  const node=scene.getObjectByName(name),closed=railBounds(name).getCenter(new Vector3())
  const mixer=new AnimationMixer(scene),action=mixer.clipAction(loaded.animations.find(c=>c.name==='Open '+name))
  action.clampWhenFinished=true
  action.setLoop(LoopOnce,1).play()
  mixer.update(.76)
  node.updateWorldMatrix(true,true)
  assert(railBounds(name).getCenter(new Vector3()).distanceTo(closed)>.12)
  mixer.stopAllAction()
  node.updateWorldMatrix(true,true)
  assert(railBounds(name).getCenter(new Vector3()).distanceTo(closed)<1e-5)
 }
 console.log('Galley doors, one drawer stack and floor-level refrigerator verified')
}
{
 const star=railBounds('BerthStarboardJamb'),port=railBounds('BerthPortJamb')
 assert(Math.abs(port.min.z+.399-3*.0254)<1e-5)
 const base=railBounds('StarboardLockerBase')
 assert(Math.abs(star.min.z-port.max.z-.9788)<.0001)
 assert(Math.abs(star.max.z-base.min.z)<.0004)
 assert(Math.abs(railBounds('BerthHeader').max.y-base.min.y)<.006)
 assert(Math.abs(railBounds('LeadingEdge').max.z-star.min.z)<.0001)
 for(const x of [2.65,3.5,4.7]){
  const distances=['Port','Starboard'].map((side,i)=>new Raycaster(new Vector3(x,base.min.y+.013,0),new Vector3(0,0,i?1:-1)).intersectObject(scene.getObjectByName(side+'LockerBase'))[0].distance)
  for(const d of distances)assert(Math.abs(d-(.712+(6.074-x)*.028))<.001)
 }
 const vent=railBounds('GalleyVent'),stove=railBounds('StoveGlass')
 assert(vent.min.y>stove.max.y && vent.min.z>stove.min.z && vent.max.z<stove.max.z)
 assert(vent.max.x<=6.07401 && vent.min.x>stove.max.x)
 console.log('Stateroom closure, cabinet alignment, mirrored taper and grille verified')
}
{
 const {hull}=await import('./boat.mjs')
 let previous=hull(4.45)[4][2]
 for(let i=1;i<=180;i++){
  const x=4.45+i*.025,section=hull(x)
  assert(section[4][2]<previous,'Reversed taper at '+x)
  assert(section[3][2]>section[2][2])
  previous=section[4][2]
 }
 assert(Math.abs(hull(7.2)[4][2]-1.387)<.002)
 for(let i=0;i<18;i++){
  const leaf=scene.getObjectByName('Pleat'+i)
  assert.equal(leaf.material,scene.getObjectByName('AftTambourSlat'+i).material)
 }
 console.log('Progressive topside taper and shared teak materials verified')
}
for(const part of ['Base','Reveal','Flare','Roll','Cap','Liner']){
 const [a,b]=['Port','Starboard'].map(side=>scene.getObjectByName(side+'Coaming'+part).geometry.attributes.position)
 assert.equal(a.count,b.count)
 for(let i=0;i<a.count;i++){
  assert.equal(a.getX(i),b.getX(i))
  assert.equal(a.getY(i),b.getY(i))
  assert(Math.abs(a.getZ(i)+b.getZ(i))<1e-5)
 }
}
for(const side of ['Port','Starboard']){
 const cap=berthBox(side+'CoamingCap'),base=berthBox(side+'CoamingBase')
 // The flat spans both meshes. Measure at the same station across the molding.
 const flat=scene.getObjectByName(side+'CoamingCap').geometry.attributes.position
 const rolled=scene.getObjectByName(side+'CoamingRoll').geometry.attributes.position
 assert(cap.max.y>base.max.y)
 for(let i=26;i<flat.count/2;i++)assert(Math.abs(rolled.getZ(i*8+6)-flat.getZ(i*2+1))>.1)
 for(let i=0;i<2;i++)assert(base.intersectsBox(berthBox(side+'LouverFrame'+i)))
}
console.log('Mirrored aft coamings and paired vent frames verified')
const fasciaMesh=scene.getObjectByName('TransomFascia')
const pointsForFascia=i=>new Vector3().fromBufferAttribute(fasciaMesh.geometry.attributes.position,i)
for(const side of ['Port','Starboard']){
 const points=name=>{
  const a=scene.getObjectByName(side+name).geometry.attributes.position
  return Array.from({length:a.count},(_,i)=>new Vector3().fromBufferAttribute(a,i))
 }
 const lower=points('CoamingReveal'),upper=points('CoamingFlare')
 const step=points('WindowStep0'),riser=points('WindowStep1')
 const slope=riser.filter((_,i)=>i%3!==1)
 const wrap=points('Return7'),brow=points('UpperBevel'),windowBrow=points('WindowBrow')
 for(let j=0;j<9;j++){
  assert(wrap[18+j].equals(brow[j]))
  assert(brow.at(j-9).equals(windowBrow[j]))
  for(let i=j;i<brow.length;i+=9)assert(brow[i].y===brow[j].y)
 }
 assert(Math.abs(wrap[14].x-wrap[13].x-.004)<1e-5)
 assert(Math.abs(windowBrow[4].z)-Math.abs(windowBrow[5].z)>.0039)
 const base=points('CoamingBase')
 for(let j=0;j<=12;j++)assert(base[2*j+1].equals(lower[2*j]))
 for(let j=2;j<24;j+=2){
  const a=lower[j].clone().sub(lower[j-2]),b=lower[j+2].clone().sub(lower[j])
  assert(a.angleTo(b)<.24)
 }
 assert(Math.abs(riser.at(-2).y-1.37)<1e-5)
 assert(lower[0].equals(points('GrabShelf')[0]) && lower[1].equals(points('GrabShelf')[2]))
 assert(Math.abs(lower[0].y-berthBox('BoardingLanding').max.y)<1e-5)
 assert(lower[0].equals(pointsForFascia(side==='Port'?2:3)))
 assert(lower.at(-2).equals(step[0]) && lower.at(-1).equals(step[1]))
 assert(upper.at(-1).equals(slope[1]))
 for(let i=2;i<lower.length;i+=2)assert(lower[i].y>lower[i-2].y)
 for(let i=2;i<step.length;i+=2)assert(step[i].y>step[i-2].y)
 const span=i=>Math.abs(step.at(i).z-step.at(i+1).z)
 assert(span(-2)>.078 && Math.abs(span(0)-.016)<.00001)
 const roll=points('WindowStepRoll'),capRoll=points('CoamingRoll'),top=points('WindowStep2')
 for(let i=0;i<6;i++)assert(roll[i].equals(capRoll.at(i-7)))
 assert(top[1].equals(capRoll.at(-1)))
 assert(top.at(-1).distanceTo(points('UpperCheek').at(-2))<.00001)
 assert(Math.abs(top.at(-1).y-1.535)<.00001)
 assert(Math.abs(top.at(-1).x-2.59)<.00001)
 const flatWidth=i=>Math.abs(top[i].z-top[i+1].z)
 assert(flatWidth(40)>.11 && flatWidth(96)>.009 && flatWidth(96)<.02)
 for(let i=0;i<step.length;i+=2){
  assert(step[i+1].equals(slope[i]))
  assert(slope[i+1].equals(roll[3*i]))
  assert(top[i].equals(roll[3*i+5]))
  assert(slope[i+1].y>slope[i].y)
  assert(Math.abs(slope[i].z)>=Math.abs(slope[i+1].z))
 }
 // Check the actual roll edge across the mesh boundary, up to the fill.
 const edge=upper.filter((_,i)=>i%2).concat(slope.filter((v,i)=>i>1 && i%2 && v.x<1.75))
 for(let i=14;i<edge.length;i++){
  const direction=j=>edge[j].clone().sub(edge[j-1]).normalize()
  assert(direction(i).angleTo(direction(i-1))<.001,side+' cap tangent break')
 }
 const band=points('BlueReturn')
 assert(band[1].equals(points('Return9')[3]))
 assert(Math.abs(band[25].z)<Math.abs(band[24].z))
}
console.log('Seat step, coaming break and window ledge continuity verified')
for(const side of ['Port','Starboard']){
 const end=scene.getObjectByName(side+'GrabFace')
 const liner=scene.getObjectByName(side+'CoamingLiner')
 const sign=side==='Port'?-1:1
 for(const h of [.134,.323])for(const dy of [-.0225,.0225])for(const dz of [-.0225,.0225]){
  const ray=new Raycaster(new Vector3(-.3,.953+(h+.081+dy)*Math.cos(Math.atan(.169/.462)),sign*(1.4195+dz)),new Vector3(1,0,0))
  const hit=ray.intersectObject(end)[0]
  assert(hit,'Incomplete grab pad support on '+side)
  assert(Math.abs(hit.point.x-.169*(hit.point.y-.912)/.462-.0254)<1e-5,side+' grab face setback')
 }
 const v=liner.geometry.attributes.position
 assert(Math.abs(v.getZ(0)-v.getZ(12))<.016)
 assert(Math.abs(v.getZ(v.count-13))-1.35>.095)
 assert(Math.abs(berthBox('BoardingLanding').max.x-.22)<1e-5)
 if(sign<0)for(let i=0;i<pts.count;i++){
  const p=new Vector3().fromBufferAttribute(pts,i)
  if(p.y<=1.06)continue
  const hit=new Raycaster(new Vector3(p.x,p.y,0),new Vector3(0,0,-1)).intersectObjects([liner,scene.getObjectByName('PortCockpitWall')])[0]
  assert(hit && hit.distance<Math.abs(p.z),'Exposed water hose')
 }
}
console.log('Full stern end faces, grab pads and hidden water fill checked')

const sternRail=berthBox('SternRail'),rackTop=berthBox('FenderRack').max.y
assert(Math.abs(sternRail.min.y-rackTop)<.011)
for(const side of ['Port','Starboard']){
 const p=scene.getObjectByName(side+'SternLand').geometry.attributes.position
 const normal=new Vector3(-.599,.788,0).normalize()
 const plane=i=>new Vector3().fromBufferAttribute(p,i).dot(normal)
 for(let i=1;i<p.count;i++)assert(Math.abs(plane(i)-plane(0))<1e-6)
}
console.log('Stern rail meets fender rack and both tapered faces are planar')

const deckFill=boat.getObjectByName('Water deck fill')
deckFill.updateWorldMatrix(true,true)
const treadMesh=boat.getObjectByName('PortWindowStep2')
treadMesh.updateWorldMatrix(true,false)
for(let i=0;i<32;i++){
 const a=i*Math.PI/16
 const rim=deckFill.localToWorld(new Vector3(.049*Math.cos(a),.02,.049*Math.sin(a)))
 const hit=new Raycaster(rim,new Vector3(0,-1,0)).intersectObject(treadMesh)[0]
 assert(hit && Math.abs(hit.distance-.02)<.0001,'Unsupported water fill rim')
}
console.log('Water fill seated around full rim on raised port step')

const fasciaNormal=new Vector3(-1,(pointsForFascia(2).x-pointsForFascia(0).x)/(1.059-.802),0).normalize()
const signed=p=>p.clone().sub(pointsForFascia(0)).dot(fasciaNormal)
for(let i=0;i<4;i++)assert(Math.abs(signed(pointsForFascia(i)))<1e-6)
for(const name of ['PortFuelBezel','StarboardFuelBezel','SternLightBase']){
 const m=boat.getObjectByName(name)
 const axis=new Vector3(0,1,0).applyQuaternion(m.quaternion)
 assert(axis.dot(fasciaNormal)>.99999)
 assert(Math.abs(signed(m.position)+m.geometry.parameters.height/2-(name==='SternLightBase'?.014:.002))<1e-5)
}
const socket=boat.getObjectByName('ShorePowerInlet')
assert(Math.abs(signed(socket.position))<1e-6)
assert(new Vector3(0,0,1).applyQuaternion(socket.quaternion).dot(fasciaNormal)>.99999)
console.log('Transom fittings share one flush face')

// The lettering follows the mouldings, including the opposite reading
// directions on the bridge sides. Check the exported vertices.
for(const name of ['RumrunnerII','Port30Santego','Starboard30Santego']){
 const a=scene.getObjectByName(name).geometry.attributes.position
 const s=name.startsWith('Port')?-1:1
 for(let i=0;i<a.count;i++){
  const x=a.getX(i),y=a.getY(i),z=a.getZ(i)
  if(name==='RumrunnerII'){
   assert(y>.207&&y<.489&&z> -1.383&&z<-.247)
   assert(Math.abs(x+.5705-.023*(y-.207)/.282)<1e-6)
  }else{
   assert(y>2.018&&y<2.26&&x>2.02&&x<2.75)
   assert(Math.abs(s*z-1.5855+.224*(y-2.018)/.662)<1e-6)
  }
 }
 if(name!=='RumrunnerII')assert(s*(a.getX(a.count-1)-a.getX(0))>.25)
}
console.log('Stern vinyl and both bridge emblems verified')
{
 const aft=boat.getObjectByName('BerthPortAft'),fore=boat.getObjectByName('BerthPortForward')
 const lower=boat.getObjectByName('BerthStarboardLower'),upper=boat.getObjectByName('BerthStarboardUpper')
 const bounds=m=>new Box3().setFromObject(m,true)
 assert(bounds(aft).max.x<bounds(fore).min.x)
 assert(bounds(lower).max.y<bounds(upper).min.y)
 assert(bounds(lower).min.y<.1&&Math.abs(bounds(lower).getSize(new Vector3()).y-bounds(upper).getSize(new Vector3()).y)<1e-5)
 for(const door of [lower,upper]){
  assert.equal(door.children[0].material,boat.getObjectByName('BerthDropFront').material)
  for(let i=0;i<=32;i++){
   door.rotation.y=-1.52*i/32
   door.updateWorldMatrix(true,true)
   assert(bounds(door).max.x<6.449)
  }
  door.rotation.y=0
 }
 const side=bounds(boat.getObjectByName('BerthCabinetReturn'))
 assert(Math.abs(side.min.z-bounds(boat.getObjectByName('BerthEdgePadding')).max.z)<.001)
 for(const door of [aft,fore,lower,upper]){
  const sign=door===aft||door===fore?1:-1
  const angle=openings.find(o=>o.g===door).amount
  const center=door.children[0].position
  assert.equal(Math.sign(center.x),door===aft?1:-1)
  assert(sign*center.clone().applyAxisAngle(new Vector3(0,1,0),angle).z>Math.abs(center.x)*.97)
 }
 console.log('Berth door swings, forward hinges and mattress clearance checked')
}
for(const name of ['Mattress','MattressBase']){
 const cushion=boat.getObjectByName(name),vertex=new Vector3()
 cushion.updateWorldMatrix(true,false)
 const positions=cushion.geometry.attributes.position
 for(let i=0;i<positions.count;i++){
  vertex.fromBufferAttribute(positions,i).applyMatrix4(cushion.matrixWorld)
  assert(vertex.x>6.6735||vertex.z<.749)
 }
}
console.log('Both cushions clear the starboard cabinet footprint')
{
 const seat=boat.getObjectByName('BowBenchSeat'),door=boat.getObjectByName('UnderBedDoor')
 for(const name of ['BowBenchBase','BowBenchBack'])assert.equal(boat.getObjectByName(name).rotation.y,seat.rotation.y)
 assert(seat.localToWorld(new Vector3(.4,0,0)).z>seat.localToWorld(new Vector3(-.4,0,0)).z+.13)
 const step=new Box3(new Vector3(6.7,.07,-.79),new Vector3(6.97,.308,-.47))
 for(let i=0;i<=36;i++){
  door.rotation.x=-Math.PI*i/72
  door.updateWorldMatrix(true,true)
  const bounds=new Box3().setFromObject(door,true)
  assert(bounds.min.z>-.71)
  for(const part of door.children){
   const p=part.geometry.attributes.position
   for(let j=0;j<p.count;j++)assert(!step.containsPoint(new Vector3().fromBufferAttribute(p,j).applyMatrix4(part.matrixWorld)))
  }
 }
 assert(new Box3().setFromObject(door,true).max.y<.21)
 door.rotation.x=0
 console.log('Angled bench and bottom-hinged under-bed door travel checked')
}
{
 const wall=boat.getObjectByName('BerthStarboardWall').geometry.attributes.position
 const slope=boat.getObjectByName('BerthStarboardSlope').geometry.attributes.position
 for(let i=0;i<wall.count;i+=2){
  const join=new Vector3().fromBufferAttribute(wall,i+1)
  assert(join.equals(new Vector3().fromBufferAttribute(slope,i)))
  assert(join.z>wall.getZ(i)&&join.z>slope.getZ(i+1))
 }
 assert(Math.abs(unit.position.x-frame.max.x-.24569065-5*.0254)<.0001)
 assert(Math.abs(unit.position.z-frame.max.z-.0375909)<.0001)
 unit.traverse(m=>{
  if(!m.isMesh)return
  const p=m.geometry.attributes.position
  for(let i=0;i<p.count;i++){
   const q=new Vector3().fromBufferAttribute(p,i).applyMatrix4(m.matrixWorld)
   assert(q.z<.74||q.x>6.6735)
  }
 })
 console.log('Starboard liner seam, AC position relative to grille and cabinet footprint verified')
}
for(const name of ['GalleyVent',...Array.from({length:8},(_,i)=>'VentSlat'+(i+1))])
 assert.equal(scene.getObjectByName(name).material,scene.getObjectByName('ReturnFrame').material)
console.log('Stove vent and berth return share silver material')
{
 const bed=scene.getObjectByName('Mattress')
 assert(bed.material.map)
 for(const part of ['BowBenchSeat','BowBenchBack'])
  assert.equal(scene.getObjectByName(part).material.map,bed.material.map)
 const seat=railBounds('BowBenchSeat')
 assert(Math.abs(seat.max.y-.49)<.001 && Math.abs(seat.min.y-railBounds('BowBenchRoll1').max.y)<.001)
 assert(Math.abs(railBounds('BowBenchBack').min.y-seat.max.y)<.001)
 const frame=boat.getObjectByName('PortBenchJoinery')
 frame.updateWorldMatrix(true,true)
 const ref=boat.getObjectByName('BerthDropFront')
 for(const name of ['BowBenchBase','BowBenchSeat','BowBenchBack']){
  const m=frame.getObjectByName(name)
  assert(Math.abs(new Box3().setFromObject(m,true).min.x-6.129)<.0001)
 }
 for(const name of ['BerthPortAft','BerthPortForward']){
  const door=frame.getObjectByName(name)
  assert.equal(door.getObjectByName(name+'Panel').material,ref.material)
  assert.equal(door.getObjectByName(name+'Trim').material,ref.parent.children[1].material)
  assert.equal(door.rotation.y,frame.getObjectByName('BowBenchSeat').rotation.y)
  for(let i=0;i<=32;i++){
   door.rotation.y=openings.find(a=>a.g===door).amount*i/32
   door.updateWorldMatrix(true,true)
   const bounds=new Box3().setFromObject(door,true)
   assert(bounds.min.x>6.128 && bounds.min.y>railBounds('Mattress').max.y+.012)
   assert(bounds.min.y>railBounds('BowBenchBack').max.y+.02)
  }
  door.rotation.y=0
 }
 frame.updateWorldMatrix(true,true)
 for(const x of [-.35,0,.3]){
  const origin=frame.localToWorld(new Vector3(x,1.095,-.209))
  const hit=new Raycaster(origin,new Vector3(0,-1,0)).intersectObject(boat,true)[0]
  assert.equal(hit.object.name,'BenchWellFloor')
  assert(hit.distance>.85)
 }
 console.log('Port bench wall fit, matching trim, door travel and open storage behind backrest verified')
}
{
 const ac=boat.getObjectByName('BerthAirConditioner')
 ac.updateWorldMatrix(true,true)
 const drain=boat.getObjectByName('ACCondensateDrain').geometry.parameters.path
 const start=drain.getPoint(0),local=ac.worldToLocal(start.clone())
 assert(local.z>20.25*.0254/2&&local.x<.1&&start.x<ac.position.x&&start.z>ac.position.z)
 for(const [name,hose] of [['ACCoolingSupply',.015],['ACCondensateDrain',.011]]){
  let crossings=0
  const points=boat.getObjectByName(name).geometry.parameters.path.getSpacedPoints(3000)
  for(const p of points){
   if(p.y>=platform.min.y&&p.y<=platform.max.y){
    assert(p.x-hose>6.483&&p.x+hose<6.638&&p.z-hose>-.112&&p.z+hose<.407,name)
    crossings++
   }
   if(p.y>.11){
    const q=ac.worldToLocal(p.clone())
    assert(Math.hypot(Math.max(-q.x-.01,0,q.x-.077),Math.max(Math.abs(q.z)-.227,0))>hose)
   }
  }
  assert(crossings>10)
 }
 console.log('Pan drain on aft starboard edge, shared supply and drain cutout and coil clearance verified')
}
{
 const board=scene.getObjectByName('BerthEquipmentBase')
 const blocked=(x,z)=>new Raycaster(new Vector3(x,.4,z),new Vector3(0,-1,0)).intersectObject(board).length>0
 for(const z of [-.07,.098,.232,.345,.369]){
  for(const x of [6.49,6.531,6.562,6.593,6.62])assert(!blocked(x,z))
  assert(blocked(6.65,z))
 }
 assert(blocked(6.778,.154)&&blocked(6.524,.616))
 for(const side of ['Port','Starboard']){
  const stripe=scene.getObjectByName(side+'BowStripe0')
  assert.equal(stripe.material.color.getHex(),0x111e41)
  assert(new Box3().setFromObject(stripe,true).max.x>9.143)
 }
 console.log('Continuous aft platform cutout and both navy stem faces verified')
}
{
 const liner=berthBox('PortSalonLiner'),back=scene.getObjectByName('HeadRecessBack')
 assert(liner.max.x<berthBox('HeadRecessBack').min.x)
 for(const x of [4.899,4.92,4.95,4.97,5.04,5.5,5.98])for(const y of [1.10,1.15,1.21]){
  const hits=new Raycaster(new Vector3(x,y,-1.33),new Vector3(0,0,-1)).intersectObject(scene,true)
  assert.equal(hits[0].object.name,back.name)
  assert(!hits.some(h=>h.object!==back&&h.distance<hits[0].distance+.001))
 }
 console.log('Clear head recess backing and direct overboard AC outlet verified')
}
{
 const panel=scene.getObjectByName('BerthHatchPanel')
 const light=scene.getObjectByName('BerthLightBase')
 const deck=x=>1.316+.0508+(8.22-x)*.143
 const trim=['Port','Starboard'].map(s=>berthBox('Berth'+s+'Trim').getCenter(new Vector3()))
 const width=berthBox('BerthCeilingRecess').getSize(new Vector3()).z
 assert(Math.abs(width-.56)<1e-5&&Math.abs(trim[1].z-trim[0].z-width)<1e-5)
 const p=panel.geometry.attributes.position
 for(let i=0;i<p.count;i++)assert(Math.abs(deck(p.getX(i))-.07-p.getY(i))<1e-5)
 const mount=light.parent.localToWorld(new Vector3())
 assert(Math.abs(mount.y-deck(mount.x)+.07)<1e-5)
 for(const z of [-.19,0,.19]){
  const ray=new Raycaster(new Vector3(7.744,1.1,z),new Vector3(0,1,0))
  assert(!ray.intersectObject(panel).length)
  assert(ray.intersectObject(scene.getObjectByName('BowHatch'),true).length)
 }
 for(const name of ['BowHatchFrame','BowHatchRecess']){
  const a=scene.getObjectByName(name).geometry.attributes.position
  for(let i=0;i<a.count;i++){
   const x=a.getX(i),z=a.getZ(i)
   if(name==='BowHatchRecess')assert(deck(x)-a.getY(i)<.053)
   if(Math.abs(z)>.251)assert(deck(x)-a.getY(i)<.069)
  }
 }
 console.log('Shared light and hatch panel, trim spacing and clear hatch opening verified')
}
{
 const dims=m=>{m.geometry.computeBoundingBox();return m.geometry.boundingBox.getSize(new Vector3())}
 for(const name of ['BerthStarboardLower','BerthStarboardUpper']){
  const door=boat.getObjectByName(name),panel=door.getObjectByName(name+'Panel'),pull=door.getObjectByName(name+'Trim')
  assert(Math.abs(dims(panel).x-.22*1.25)<1e-6)
  assert(Math.abs(dims(pull).y-dims(panel).y)<1e-6)
  assert(Math.abs(pull.position.x-(panel.position.x-dims(panel).x/2+.01))<1e-6)
  assert.equal(pull.material,boat.getObjectByName('BerthDropFront').parent.children[1].material)
 }
 console.log('Stacked starboard doors are 25 percent wider with matching aft wood pulls')
}
{
 const part=name=>boat.getObjectByName(name)
 const bounds=name=>new Box3().setFromObject(part(name),true)
 const center=name=>bounds(name).getCenter(new Vector3())
 const vent=center('GalleyVent'),box=center('GalleySplitter')
 assert(box.x>vent.x&&Math.hypot(box.y-vent.y,box.z-vent.z)<1e-5)
 assert(Math.abs(bounds('CabinetStep').max.y-bounds('CabinetStepFace').min.y-7*.0254)<.001)
 const path=part('BlowerDuct').geometry.parameters.path
 assert(path.getPoint(0).distanceTo(center('BlowerOutlet'))<1e-5)
 assert(path.getPoint(1).distanceTo(box.setZ(bounds('GalleySplitter').max.z))<1e-5)
 for(const name of ['CabinetShelf','CabinetStep']){
  const y=center(name).y
  const p=path.getSpacedPoints(2000).filter(v=>Math.abs(v.y-y)<.001)[0]
  assert(p)
  for(let i=0;i<32;i++){
   const a=i*Math.PI/16
   const ray=new Raycaster(new Vector3(p.x+.092*Math.cos(a),y+.04,p.z+.092*Math.sin(a)),new Vector3(0,-1,0))
   assert.equal(ray.intersectObject(part(name)).length,0,name)
  }
 }
 const rod=bounds('BerthClothesRod')
 assert(rod.max.y<bounds('SplitterBranch').min.y && rod.max.z<bounds('SplitterFlange').min.z)
 assert(!part('BerthCabinetBack'))
 assert(Math.abs(part('BlowerDuct').geometry.parameters.radius-3.5*.0254)<1e-5)
 for(const v of path.getSpacedPoints(2000)){
  if(Math.abs(v.x-6.48)<.004)assert(Math.hypot(v.y-.345,v.z-1.02)<.01)
 }
 console.log('Aft riser, hanging rod, step and splitter verified')
}
{
 const part=name=>boat.getObjectByName(name)
 const branch=part('SplitterBranch'),path=branch.geometry.parameters.path
 const vent=part('StateroomVent'),panel=part('BerthCabinetEnd')
 const splitter=new Box3().setFromObject(part('GalleySplitter'),true)
 const wall=new Box3().setFromObject(panel,true)
 assert(Math.abs(path.getPoint(0).y-splitter.max.y)<1e-5)
 assert(path.getPoint(1).distanceTo(vent.position.clone().setX(wall.min.x))<1e-5)
 assert(Math.abs(wall.max.x-vent.position.x)<1e-5)
 const ray=new Raycaster(vent.position.clone(),new Vector3(-1,0,0))
 ray.ray.origin.x+=.05
 assert.equal(ray.intersectObject(panel).length,0)
 assert.equal(boat.getObjectsByProperty('name','StateroomVane').length,7)
 assert(new Box3().setFromObject(branch,true).max.y<wall.max.y-.017)
 console.log('Forward duct, cabinet opening and beige grille alignment verified')
}

{
 const local=name=>new Box3().setFromObject(boat.getObjectByName(name),true)
 const panMesh=boat.getObjectByName('BerthACPan')
 panMesh.geometry.computeBoundingBox()
 const size=panMesh.geometry.boundingBox.getSize(new Vector3())
 assert(Math.abs(size.z-20.25*.0254)<1e-5 && Math.abs(size.x-12*.0254)<1e-5)
 assert(Math.abs(local('VectorShroud').max.y-local('BerthACPan').min.y-13.63*.0254)<1e-5)
 const motor=boat.getObjectByName('BlowerMotor')
 assert(Math.abs(motor.position.x+motor.geometry.parameters.height/2+.008-size.x-4*.0254)<1e-5)
 console.log('Vector Compact 16K nominal pan, shroud and motor dimensions verified')
}
{
 // Trace longitudinal edges of the flex across the cutouts and past the machinery.
 const duct=boat.getObjectByName('BlowerDuct').geometry
 const stride=duct.parameters.radialSegments+1,p=duct.attributes.position
 const ray=new Raycaster(),a=new Vector3(),b=new Vector3()
 const obstacles=['BerthStarboardWall','BerthStarboardSlope','BerthDeck','BerthDuctWall',
  'CabinetShelf','CabinetStep','BerthACCoil','VectorBlower','BlowerMotor','VectorShroud',
  'ACCoolingDischarge','BerthClothesRod'].map(name=>boat.getObjectByName(name))
 for(let i=stride;i<p.count;i+=2){
  a.fromBufferAttribute(p,i-stride)
  b.fromBufferAttribute(p,i)
  ray.far=b.distanceTo(a)
  ray.set(a,b.sub(a).normalize())
  const hit=ray.intersectObjects(obstacles,false)[0]
  assert(!hit,hit?.object.name)
 }
 console.log('Sampled duct edges clear cabinet, liner, deck and AC components')
}
{
 const fixtures=boat.getObjectsByProperty('type','Group').filter(m=>m.name.includes('RGBWW')&&m.name.endsWith('Housing'))
 assert.equal(fixtures.length,6)
 for(const fixture of fixtures){
  const id=fixture.name.slice(0,-7)
  const rocker=fixture.getObjectByName(id+'Rocker')
  assert.equal(rocker.userData.switchFor,id)
  const flange=fixture.getObjectByName(id+'Flange')
  assert(Math.abs(flange.position.y+.002)<1e-6)
  const berth=id==='BerthRGBWW'
  const panel=boat.getObjectByName(berth?'BerthHatchPanel':id.split('RGBWW')[0]+'LockerBase')
  const dir=new Vector3(0,1,0).transformDirection(fixture.matrixWorld)
  const ray=new Raycaster(fixture.localToWorld(new Vector3(0,-.05,0)),dir)
  assert(!ray.intersectObject(panel).length)
  ray.ray.origin.copy(fixture.localToWorld(new Vector3(0,-.05,.074)))
  assert(Math.abs(ray.intersectObject(panel)[0].distance-.05)<.0001)
  if(!berth){
   const cover=new Box3().setFromObject(boat.getObjectByName(id+'BumpOut'),true)
   const base=new Box3().setFromObject(panel,true)
   assert(Math.abs(cover.min.y-base.max.y)<1e-5)
   assert(cover.containsBox(new Box3().setFromObject(fixture.getObjectByName(id+'Base'),true)))
  }
 }
 console.log('All six overhead housings, covers and individual rocker targets verified')
}
for(const side of ['Port','Starboard']){
 const base=railBounds(side+'LockerBase')
 const ray=new Raycaster(new Vector3(base.min.x+.025,base.max.y+(side==='Port'?.085:.041),side==='Port'?-1.08:1.08),new Vector3(1,0,0),0,base.max.x-base.min.x-.05)
 const hit=ray.intersectObject(boat,true)[0]
 assert(!hit,side+' overhead obstructed by '+hit?.object.name)
}
console.log('Both banks of overhead doors open to continuous storage')
{
 const white=boat.getObjectByName('PortCockpitWall').material
 const bins=[]
 for(const side of ['Port','Starboard'])for(const lid of ['Lower','Upper']){
  const back=boat.getObjectByName(side+lid+'Back')
  const liner=boat.getObjectByName(side+lid+'Liner')
  assert.equal(back.material,white)
  assert.equal(liner.material,white)
  if(side==='Port'){
   const bounds=new Box3().setFromObject(back,true)
   bounds.max.z=-1.35
   bins.push(bounds)
  }
 }
 const vent=boat.getObjectByName('FreshwaterVentHose').geometry.parameters.path
 for(const v of vent.getSpacedPoints(1000))for(const bin of bins)assert(bin.distanceToPoint(v)>.014)
 const hose=boat.getObjectByName('Freshwater supply from deck').geometry.parameters.path
 for(const point of hose.getSpacedPoints(1500)){
  for(const bin of bins)assert(bin.distanceToPoint(point)>.021)
  if(point.y>.49&&point.y<.67)assert(point.z< -1.452-.021)
 }
 console.log('White cockpit bins and freshwater hose clearance verified')
}
{
 const foot=berthBox('LadderRailFoot'),plate=berthBox('LadderRailSidePlate')
 assert(Math.abs(foot.min.y-berthBox('BoardingLanding').max.y)<.0001)
 const rackHit=new Raycaster(plate.getCenter(new Vector3()),new Vector3(0,0,-1)).intersectObject(scene.getObjectByName('FenderRack'))[0]
 assert(Math.abs(rackHit.point.z-plate.min.z)<.001)
 const step=berthBox('StarboardStepTread')
 assert(step.max.y<sternRail.min.y && step.max.z<berthBox('StarboardSternCleat').min.z)
 assert(step.min.z>berthBox('FenderRack').max.z)
 const grab=berthBox('BoardingGrabRail'),inlet=berthBox('ShorePowerInlet')
 assert(grab.min.y-inlet.max.y<.1)
 const door=openings.find(a=>a.g.name==='ShorePowerCover')
 const angle=door.g.rotation.x
 for(let i=0;i<=40;i++){
  door.g.rotation.x=door.amount*i/40
  door.g.updateWorldMatrix(true,true)
  assert(!new Box3().setFromObject(door.g,true).intersectsBox(grab))
 }
 door.g.rotation.x=angle
 console.log('Handrail mounts, starboard tread and inlet cover clearance verified')
}

{
 const toggles=[]
 boat.traverse(m=>{if(m.isGroup&&/^(AC|DC)Breaker\d+_\d+$/.test(m.name))toggles.push(m)})
 assert.equal(toggles.length,33)
 const bases=boat.getObjectByName('DC panel').parent.children.filter(m=>m.userData.breaker&&m.name&&!m.name.endsWith('Lamp'))
 assert.equal(bases.filter(m=>m.geometry.type==='CylinderGeometry').length,29)
 for(const toggle of toggles){
  const arm=toggle.children[1]
  assert.equal(arm.userData.breaker,toggle.name)
  const tip=arm.position.clone().applyQuaternion(toggle.quaternion)
  assert(tip.z<0&&tip.y===0&&Math.sign(tip.x)===-Math.sign(toggle.rotation.y))
  const ink=scene.getObjectByName(toggle.name+'Print')
  assert(ink.material.map && ink.parent.parent.name===toggle.name)
  const normals=ink.geometry.attributes.normal
  for(const sign of [-1,1]){
   const exposed=new Vector3().fromBufferAttribute(normals,sign>0?6:0)
   assert(exposed.applyAxisAngle(new Vector3(0,1,0),sign*.59).z<-.5)
  }
 }
 console.log('AC and DC flip switch positions and exported pivots verified')
}

{
 const {g,amount}=openings.find(a=>a.g.name==='PortHelmLocker')
 const door=g.getObjectByName('HelmLockerDoor')
 const cheek=scene.getObjectsByProperty('name','HelmLockerCheek').find(m=>m.position.z< -1)
 const edge=cheek.geometry.attributes.position
 for(let i=0;i<edge.count;i++){
  const point=cheek.localToWorld(new Vector3().fromBufferAttribute(edge,i))
  if(point.z< -1.25)assert(Math.abs(point.z+1.322-.027*(point.y-2.018)/.662)<.001)
 }
 assert.equal(amount,-Math.PI)
 const floor=new Box3().setFromObject(scene.getObjectByName('HelmLockerFloor'),true)
 assert(floor.min.x>railBounds("PortWingFrame").max.x&&floor.max.x-floor.min.x>1.02 && floor.min.z< -1.29)
 for(const end of scene.getObjectsByProperty("name","HelmLockerCheek"))assert(new Box3().setFromObject(end,true).max.z<-.057)
 for(let i=0;i<=90;i++){
  g.rotation.z=amount*i/90
  g.updateWorldMatrix(true,true)
  const bounds=new Box3().setFromObject(door,true)
  assert(bounds.max.x<4.75-helmSetback && bounds.min.y>floor.max.y)
  if(i===90)assert(bounds.min.y>2.67 && bounds.min.x>g.position.x)
 }
 g.rotation.z=0
 g.updateWorldMatrix(true,true)
 for(const z of [-1.27,-1.12,-.72,-.3])for(const y of [2.41,2.51,2.59]){
  const ray=new Raycaster(new Vector3(4.55-helmSetback,y,z),new Vector3(1,0,0))
  const hit=ray.intersectObject(scene,true)[0]
  assert.equal(hit.object.name,'PortHelmBacking')
  const skin=ray.intersectObject(scene.getObjectByName('BridgeForebody'))[0]
  assert(Math.abs(skin.distance-hit.distance-.020)<.002)
 }
 for(const x of [4.38,4.7,5.01].map(x=>x-helmSetback)){
  const hit=new Raycaster(new Vector3(x,2.49,-.72),new Vector3(0,0,-1)).intersectObject(scene,true)[0]
  assert.equal(hit.object.name,'LockerWingLiner')
  assert(hit.point.z< -1.29)
 }
 console.log('Port helm locker clears the floor and windshield through 180 degrees')
}

for(const side of ['DC','AC']){
 const texture=scene.getObjectByName(side+'Print').material.map.image
 const canvas=createCanvas(texture.width,texture.height),ctx=canvas.getContext('2d')
 ctx.drawImage(texture,0,0)
 assert(ctx.getImageData(0,0,texture.width,texture.height).data.some((c,i)=>i%4===3&&c>200))
 const b=railBounds(side+'_panel')
 assert(b.min.y>.977&&b.min.y<.985&&b.max.y>1.206&&b.max.y<1.213)
}
console.log('Printed panel textures, face heights and cable paths verified')

{
 const fascia=scene.getObjectByName('IgnitionFascia')
 // Sample the exposed strip alongside the port key and between both keys.
 for(let y=2.345;y<2.745;y+=.005)for(const z of [-.039+.038*Math.max(0,(y-2.565)/.195),.018,.075]){
  const ray=new Raycaster(new Vector3(3.88-helmSetback,y,z),new Vector3(1,0,0))
  assert.equal(ray.intersectObject(fascia.parent).find(h=>h.object.name!=='IgnitionWarning')?.object.name,fascia.name)
 }
 console.log('Both ignition positions clear of the white dash return')
}

{
 for(const [id,p,d,door,back] of [
  ['HelmStorage',[4.36-helmSetback,2.132,-.666],[1,0,0],'SmokedPlexiglass','HelmStorageBack'],
  ['PortWingStorage',[3.062-helmSetback,2.24,-1.1],[0,0,-1],'PortWingSlider','WingLockerLiner']
 ]){
  const {g,axis,amount}=openings.find(a=>a.g.name===id)
  const ray=new Raycaster(new Vector3(...p),new Vector3(...d))
  const first=()=>{boat.updateMatrixWorld(true);return ray.intersectObject(boat,true)[0]?.object.name}
  assert.equal(first(),door)
  g.position[axis]+=amount
  assert.equal(first(),back)
  g.position[axis]-=amount
  assert.equal(first(),door)
 }
 const dials=[],plates=[]
 scene.traverse(m=>{
  if(/^Dial(RPM|SYNC|VOLTS|TEMP|OIL|HOURS|TRIM|FUEL)/.test(m.name))dials.push(m)
  if(/^(InstrumentPanel|GaugeLens)/.test(m.name))plates.push(m)
 })
 assert.equal(dials.length,13)
 for(const dial of dials){
  assert(dial.material.map)
  const n=new Vector3(0,0,1).transformDirection(dial.matrixWorld)
  const origin=dial.getWorldPosition(new Vector3()).addScaledVector(n,.04)
  const hit=new Raycaster(origin,n.negate(),0,.04).intersectObjects(plates)[0]
  assert(hit.object.name.startsWith('GaugeLens')&&Math.abs(hit.distance-.029)<.0001)
 }
 assert.equal(boat.getObjectsByProperty('name','SlottedSpoke').length,3)
 assert(scene.getObjectByName('CarverWheelT'))
 console.log('Both sliding lockers, 13 recessed textured gauges and steering wheel verified')
}

{
 const frontX=(name,y,z)=>new Raycaster(new Vector3(3.88-helmSetback,y,z),new Vector3(1,0,0)).intersectObject(scene.getObjectByName(name))[0].point.x
 const rake=(name,z)=>(frontX(name,2.638,z)-frontX(name,2.58,z))/.058
 assert(Math.abs(rake('HelmLockerDoor',-.61)-rake('IgnitionFascia',.02))<.0001)
 for(const [i,z] of [.24,.59,.94].entries()){
  const step=scene.getObjectByName('HelmStep'+i)
  const edge=frontX(step.name,2.513,z)+.414*.05
  for(const depth of [.008,.04,.078]){
   const x=edge+depth
  const top=new Raycaster(new Vector3(x,2.6,z),new Vector3(0,-1,0)).intersectObject(step)[0]
  assert(Math.abs(top.point.y-2.563)<.00001 && Math.abs(top.face.normal.y)>.999)
  }
 }
 console.log('Port locker and ignition rake match, all three dashboard ledges are level')
}

{
 const port=railBounds('PortShiftGrip'),stbd=railBounds('StarboardShiftGrip')
 assert(Math.abs(stbd.min.z-port.max.z-.020)<.0001)
 for(const [s,grip] of [[-1,port],[1,stbd]]){
  const stem=1.213+s*.078
  assert(grip.min.z<stem && grip.max.z>stem)
  assert(Math.abs(grip.max.z-grip.min.z-.078)<.0001)
 }
 console.log('Both binnacle grips face inward with 20 mm clearance')
}

{
 let count=0
 scene.traverse(m=>{
  if(!/^(LowerControl|IgnitionControl)/.test(m.name))return
  const origin=m.getWorldPosition(new Vector3())
  const axis=new Vector3(0,1,0).transformDirection(m.matrixWorld)
  const panel=scene.getObjectByName(m.name.startsWith('Ignition')?'IgnitionFascia':origin.z<.404?'LowerFascia0':'LowerFascia2')
  const hit=new Raycaster(origin,axis.negate(),0,.05).intersectObject(panel)[0]
  assert(hit && Math.abs(hit.face.normal.clone().transformDirection(panel.matrixWorld).dot(axis))>.999999,m.name)
  count++
 })
 assert.equal(count,36)
 console.log('All 36 lower helm control components are perpendicular to their mounting panels')
}

{
 const slider=railBounds('PortWingSlider')
 assert(Math.abs(slider.getCenter(new Vector3()).y-2.2654)<1e-5 && slider.max.z< -1.30 && Math.abs(slider.max.y-slider.min.y-.292)<.0001)
 for(const y of [2.05,2.13,2.22]){
  const run=new Raycaster(new Vector3(2.91,y,-1.39),new Vector3(1,0,0))
  assert(run.intersectObject(scene,true)[0].point.x>4.49)
  const turn=new Raycaster(new Vector3(4.43,y,-1.39),new Vector3(0,0,1))
  assert(turn.intersectObject(scene,true)[0].point.z> -1.21)
 }
 for(const z of [-1.275,-1.24,-1.21])for(const y of [2.05,2.13,2.22]){
  const ray=new Raycaster(new Vector3(4.43,y,z),new Vector3(1,0,0))
  assert.equal(ray.intersectObject(scene,true)[0].object.name,'HelmStorageBack')
 }
 for(const name of ['HelmSwitch0','HelmSwitch5','FirePanel','DirectionLabel','SpotlightLabel','IgnitionWarning','GaugeTitles0','GaugeTitles2','TrimUP']){
  const m=scene.getObjectByName(name)
  const p=i=>new Vector3().fromBufferAttribute(m.geometry.attributes.position,i)
  const x=p(1).sub(p(0)),y=p(2).sub(p(0))
  assert(Math.abs(x.clone().normalize().dot(y.clone().normalize()))<.0001,name)
  const {width,height}=m.material.map.image
  assert(Math.abs(width-height*x.length()/y.length())<1,name)
 }
 console.log('Connected helm lockers and undistorted helm label proportions verified')
}

{
 for(const [side,sign] of [['Ignition',1],['Trim',-1]]){
  const corners=type=>{
   const obj=scene.getObjectByName(side+type),p=obj.geometry.attributes.position
   const top=[]
   for(let i=0;i<p.count;i++)if(p.getY(i)>2.675)top.push(obj.localToWorld(new Vector3().fromBufferAttribute(p,i)))
   top.sort((a,b)=>sign*(b.z-a.z)||a.x-b.x)
   return [top[0],top.filter(v=>Math.abs(v.z-top.at(-1).z)<.001).sort((a,b)=>a.x-b.x)[0]]
  }
  const [inside,outside]=corners('Fascia'),[innerLip,outerLip]=corners('Support')
  assert(inside.y-outside.y>.025)
  assert(Math.abs((innerLip.y-outerLip.y)-(inside.y-outside.y))<.0001)
  assert(sign*(innerLip.z-inside.z)>.01 && sign*(outside.z-outerLip.z)>.01)
 }
 console.log('Both side panels rise inboard with matching tapered supports')
}

for(const name of ['ForwardTierBand','ForwardTierBase']){
 const pos=scene.getObjectByName(name).geometry.attributes.position
 const delta=new Vector3().fromBufferAttribute(pos,81).sub(new Vector3().fromBufferAttribute(pos,80))
 assert(Math.abs(delta.x/delta.y+.286/.221)<.00001,name)
}
console.log('Forward stripe and lower tier match the forward window rake')

{
 // Inspect the whole head around the forward port pane, including unnamed supports.
 const liner=scene.getObjectByName('HeadWindowReturn')
 const head=liner.parent
 let gap=Infinity
 head.traverse(m=>{
  if(!m.isMesh)return
  const p=m.geometry.attributes.position,v=new Vector3()
  for(let i=0;i<p.count;i++){
   v.fromBufferAttribute(p,i).applyMatrix4(m.matrixWorld)
   if(v.x<4.824||v.x>6.07401||v.y<1.35||v.y>1.625)continue
   const width=1.49+.113*(1.96-v.y)-.074*(v.x-1.038)/(6.092-1.038)
   gap=Math.min(gap,width+v.z)
   assert(width+v.z>.019,m.name+' at '+v.toArray())
  }
 })
 assert(gap<.022)
 console.log('Port head window minimum shell clearance (mm)',gap*1000)
}

{
 const head=scene.getObjectByName('HeadboardBacking'),deck=scene.getObjectByName('BerthDeck')
 for(let i=0;i<=40;i++){
  const z=-.56+i*.028,x=7.977+.205*z
  const platform=new Raycaster(new Vector3(x+.006,.7,z),new Vector3(0,-1,0)).intersectObject(deck)[0]
  for(const y of [platform.point.y+.0001,.6,.72,.775,.85,.969]){
   const hit=new Raycaster(new Vector3(x-.1,y,z),new Vector3(1,0,0)).intersectObject(head)[0]
   assert(hit && Math.abs(hit.point.x-x)<.002)
  }
 }
 for(const name of ['Mattress','MattressBase']){
  const m=scene.getObjectByName(name),p=m.geometry.attributes.position
  for(let i=0;i<p.count;i++){
   const v=new Vector3().fromBufferAttribute(p,i).applyMatrix4(m.matrixWorld)
   assert(v.x<=7.977+.205*v.z+.0001)
  }
 }
 const hatch=boat.getObjectByName('BerthHatch')
 const {amount}=openings.find(a=>a.g===hatch)
 for(let i=0;i<=40;i++){
  hatch.rotation.x=amount*i/40
  hatch.updateWorldMatrix(true,true)
  const b=new Box3().setFromObject(hatch,true)
  assert(b.max.x+.03<7.977+.205*b.min.z)
 }
 hatch.rotation.x=0
 hatch.updateWorldMatrix(true,true)
 console.log('Headboard meets the fixed berth deck with both cushions fitted to its face')
}
{
 const stand=scene.getObjectByName('BerthNightstand')
 const tread=scene.getObjectByName('BerthStepTread')
 for(let i=0;i<=12;i++){
  const z=-.671+.005*i
  const x=6.661+.417/Math.cos(.186)-Math.tan(.186)*(z+.967)
  for(const y of [.311,.43,.537,.618,.68]){
   const hit=new Raycaster(new Vector3(6.9,y,z),new Vector3(1,0,0)).intersectObject(stand)[0]
   assert(hit && Math.abs(hit.point.x-x)<.0001)
  }
  const top=new Raycaster(new Vector3(x-.006,.5,z),new Vector3(0,-1,0)).intersectObject(tread)[0]
  assert(top && Math.abs(top.point.y-.308)<.0001)
 }
 const shelf=railBounds('BerthNightstand')
 assert(Math.abs(shelf.max.y-.689)<.0001)
 for(const slat of scene.getObjectByName('BerthTambour').children)
  assert(new Box3().setFromObject(slat,true).min.y>shelf.max.y+.01)
 console.log('Continuous bedside return, teak tread and tambour clearance verified')
}
{
 const cover=boat.getObjectByName('SumpCover'),{amount}=openings.find(a=>a.g===cover)
 const lid=railBounds('SumpCarpet'),size=lid.getSize(new Vector3())
 assert(Math.abs(size.x-24*.0254)<1e-5&&Math.abs(size.z-18*.0254)<1e-5)
 assert(Math.abs(lid.max.y-railBounds('SumpSurround').max.y)<1e-5)
 for(let i=0;i<=60;i++){
  cover.rotation.x=amount*i/60
  cover.updateWorldMatrix(true,true)
  const b=new Box3().setFromObject(cover,true)
  assert(b.min.y>.0454 && b.min.z>-.49 && b.max.z<.065 && b.max.x<4.684)
  if(i===60)assert(b.max.z<-.369)
 }
 cover.rotation.x=0
 cover.updateWorldMatrix(true,true)
 const ring=['SumpLanding','SumpSurround'].map(n=>scene.getObjectByName(n))
 for(const x of [4.227,4.58,4.62])for(const z of [-.21,0,.031])
  assert.equal(new Raycaster(new Vector3(x,.2,z),new Vector3(0,-1,0)).intersectObjects(ring).length,0)
 console.log('Sump cover, travel and unobstructed access to the PAR pump, strainer and sump verified')
}
{
 const action=openings.find(a=>a.table),lid=action.g.parent
 const edge=action.g.getObjectByName('DinetteTeakEdge')
 const outline=edge.geometry.parameters.shapes.getPoints(24)
 const lines=edge.geometry.parameters.shapes.curves.filter(c=>c.isLineCurve)
 const aft=lines.find(c=>Math.abs(c.v1.x-c.v2.x)<1e-6 && c.getLength()>.5)
 const port=lines.find(c=>Math.abs(c.v1.y-c.v2.y)<1e-6 && c.getLength()>.5)
 assert(aft && port && Math.abs(aft.getTangent(.5).dot(port.getTangent(.5)))<1e-8)
 for(const name of ['PortSeat2','PortSeat3']){
  const cushion=boat.getObjectByName(name)
  assert(Math.abs(new Box3().setFromObject(cushion,true).max.z-port.v1.y+.018)<.001)
 }
 for(const section of [boat.getObjectByName('PortSeatDeck'),...boat.getObjectByName('PortCushions').children.filter(m=>/^PortSeat\d+$/.test(m.name))]){
  const p=section.geometry.attributes.position
  for(let i=0;i<p.count;i++){
   const v=planar(section,i)
   let inside=false
   for(let j=0,k=outline.length-1;j<outline.length;k=j++){
    const a=outline[j],b=outline[k]
    if((a.y>v.z)!==(b.y>v.z)&&v.x<(b.x-a.x)*(v.z-a.y)/(b.y-a.y)+a.x)inside=!inside
   }
   assert(!inside,section.name)
  }
 }
 const y=lid.position.y
 for(const lift of [0,.91]){
  lid.position.y=y+lift
  for(const t of [0,.5,1]){
   action.pose(t)
   lid.updateWorldMatrix(true,true)
   const h=new Box3().setFromObject(action.g,true).max.y
   assert(Math.abs(h-(.815+lift-.3675*t))<1e-5)
  }
 }
 lid.position.y=y
 action.pose(0)
 lid.updateWorldMatrix(true,true)
 console.log('Square port and aft edges verified. Dinette table clears the seating and travels with the hatch')
}

{
 scene.updateMatrixWorld(true)
 const lip=scene.getObjectByName('DinetteSupportLip')
 const edge=scene.getObjectByName('DinetteTeakEdge')
 const contact=railBounds('DinetteSupportLip').max.y
 const lowering=openings.find(a=>a.table).amount
 assert(Math.abs(contact-railBounds('DinetteTeakEdge').min.y-lowering)<1e-5)
 for(const [x,z] of [[2.47,-.22],[2.468,-.69],[2.572,-.821],[2.831,-.821],[3.28,-.821],[3.408,-.68],[3.453,-.54]]){
  const ray=new Raycaster(new Vector3(x,1,z),new Vector3(0,-1,0))
  const hit=ray.intersectObject(lip)[0]
  assert(hit&&Math.abs(hit.point.y-contact)<1e-5&&ray.intersectObject(edge).length,'Bearing at '+x+','+z)
 }
 const p=lip.geometry.attributes.position
 for(let i=0;i<p.count;i++)assert(distance(planar(lip,i))>.01)
 console.log('Fixed wooden ledge bears on three sides and clears the freshwater hatch')
}

{
 const seat=scene.getObjectByName('CrownSeat'), ring=seat.getObjectByName('CrownSeatRing')
 const ray=new Raycaster(new Vector3(5.82,1,-.774),new Vector3(0,-1,0))
 assert(!ray.intersectObject(seat).length)
 assert(ray.intersectObject(scene.getObjectByName('CrownBowl'))[0].point.y<.34)
 const mixer=new AnimationMixer(scene)
 const lift=mixer.clipAction(loaded.animations.find(a=>a.name==='Open CrownSeat'))
 lift.setLoop(LoopOnce,1);lift.clampWhenFinished=true;lift.play()
 for(let i=0;i<=30;i++){
  mixer.setTime(.75*i/30);scene.updateMatrixWorld(true)
  const bounds=new Box3().setFromObject(ring,true)
  assert(bounds.min.y>.499 && bounds.max.x<6.04)
  if(i===30)assert(bounds.max.y>.87 && bounds.min.x>5.94)
 }
 const bend=new Box3().setFromObject(scene.getObjectByName('CrownElbow'),true)
 const drop=new Box3().setFromObject(scene.getObjectByName('CrownDrop'),true)
 assert(bend.max.z>-.51 && drop.min.y<.104 && drop.max.y>.104)
 console.log('Hollow Crown Head, seat swing and starboard floor drop verified')
}

{
 const bounds=name=>new Box3().setFromObject(scene.getObjectByName(name),true)
 const tee=bounds('CrownFreshTee'),feed=bounds('CrownFreshSupply'),rear=bounds('CrownRearInlet')
 assert(tee.min.x>3.967 && tee.max.x<5.003 && !tee.intersectsBox(bounds('PumpPressureOutlet')))
 const junction=tee.getCenter(new Vector3())
 assert(boat.getObjectByName('ColdCrossover').geometry.parameters.path.points.some(v=>v.distanceTo(junction)<.00001))
 for(const name of ['HousePressureLine','ColdMain','ColdCrossover','CrownFreshTee','CrownFreshSupply','CrownRearInlet'])
  assert(groups[46].getObjectByName(name),name+' on plumbing layer')
 assert(feed.min.y<0 && feed.max.y>.104 && feed.intersectsBox(tee))
 assert(rear.min.x>5.93 && rear.max.y>.43 && rear.min.z<-.77)
 const mesh=scene.getObjectByName('CrownFreshSupply')
 const pos=mesh.geometry.attributes.position
 function center(i){
  const c=new Vector3()
  for(let j=0;j<10;j++)c.add(new Vector3().fromBufferAttribute(pos,i+j).applyMatrix4(mesh.matrixWorld))
  return c.multiplyScalar(.1)
 }
 assert(tee.containsPoint(center(0)))
 assert(center(pos.count-11).distanceTo(new Vector3(6.011,.138,-.774))<.001)
 for(const x of [3.967,5.003]){
  const ray=new Raycaster(new Vector3(x-.04,.0275,-.774),new Vector3(1,0,0),0,.08)
  assert(!ray.intersectObject(groups[13]).length)
 }
 console.log('Crown Head rear freshwater drop, clearance above port frames and sump cold tee verified')
}

{
 const path=name=>boat.getObjectByName(name).geometry.parameters.path
 const points=name=>path(name).getSpacedPoints(500)
 const drain=points('ShowerToSump')
 assert(drain.every((p,i)=>!i||p.y<=drain[i-1].y+.000001))
 assert(Math.abs(drain.at(-1).y-(-.301+.0526))<1e-5 && drain.at(-1).z>-.131)
 assert(path('ColdMain').getPoint(0).distanceTo(boat.getObjectByName('HousePressureLine').localToWorld(path('HousePressureLine').getPoint(1)))<.001)
 for(const k of ['Cold','Hot']){
  const end=path('Heater'+k).getPoint(1),port=boat.getObjectByName('Heater'+k+'Port')
  assert(port.localToWorld(port.geometry.parameters.path.getPoint(1)).distanceTo(end)<.001)
  for(const n of ['Vanity','Galley'])assert(path(n+k).getPoint(1).y>.86)
 }
 for(const name of ['CrownFreshSupply','ColdMain','HotCrossover','ColdCrossover','GalleyHot','GalleyCold','HeaterHot','HeaterCold']){
  for(const p of points(name))for(const frame of [3.967,5.003,6.036]){
   if(Math.abs(p.x-frame)<.011)assert(p.y>.022 && p.y<.034,name+' frame clearance '+p.y)
  }
 }
 console.log('Domestic lines clear frames, heater connections match and shower drains continuously')
}
{
 const clear=(a,b)=>{
  const [u,v]=[a,b].map(n=>boat.getObjectByName(n).geometry.parameters)
  const q=v.path.getSpacedPoints(500)
  assert(u.path.getSpacedPoints(500).every(p=>q.every(t=>p.distanceTo(t)>u.radius+v.radius)),a+' clearance from '+b)
 }
 clear('HeaterCold','HeaterHot')
 clear('CrownFreshSupply','ShowerToSump')
 clear('CrownFreshSupply','HotCrossover')
 for(const temp of ['Hot','Cold']){
  clear('Vanity'+temp,'HeadSinkDrain')
  clear('Galley'+temp,'GalleySinkDrain')
  clear('Vanity'+temp,'CrownFreshSupply')
 }
 console.log('Heater pair and faucet supply clearances verified')
}

{
 const wall=berthBox('BowMirror'),frame=berthBox('BowHatchFrame')
 assert(Math.abs(wall.min.x-frame.max.x-5*.0254)<.00001)
 for(const side of ['Port','Starboard'])for(const part of ['Slope','Return','Wall']){
  const b=berthBox('Berth'+side+part)
  assert(Math.abs(b.max.x-wall.min.x)<.00001)
 }
 console.log('Bow hatch frame sits 5 inches aft of the mirror and the liners meet the bulkhead')
}
{
 const parts=['BowMirror','AnchorMirror','MirrorHeader','BerthHatchPanel','BerthHatchGasket','BowHatchFrame','BowHatch','BerthHeadShelf',
  ...['Port','Starboard'].flatMap(s=>['Wall','Slope','Return'].map(k=>'Berth'+s+k))].map(n=>scene.getObjectByName(n))
 const eye=new Vector3(7.26,1.107,0)
 const ray=new Raycaster()
 let gaps=0
 for(let i=-81;i<=81;i++)for(let j=0;j<40;j++){
  ray.set(eye,new Vector3(8.146,1.005+j*.009,i*.01).sub(eye).normalize())
  const hit=ray.intersectObjects(parts,true)[0]
  if(!hit||hit.point.x>8.147)gaps++
 }
 assert.equal(gaps,0)
 console.log('Forward berth sightlines closed at mirror, hatch and both returning walls')
}
{
 const skin=boat.children[0].children.filter(m=>m.geometry.type==='BufferGeometry')
 const trace=n=>boat.getObjectByName(n).geometry.parameters.path
 for(const name of ['PortFuelVent','StarboardFuelVent','WasteVent']){
  const path=trace(name+'Hose'),points=path.getSpacedPoints(350)
  const tank=name==='WasteVent'?new Box3().setFromObject(groups[24].children[0],true):berthBox(name.replace('Vent','Tank'))
  assert(tank.distanceToPoint(points[0])<.0001)
  assert(berthBox(name+'Boss').containsPoint(points[0]))
  if(name==='WasteVent'){
   assert(!boat.getObjectByName('WasteVentCap') && points.at(-1).y<.04)
  }else{
   assert(berthBox(name+'Tail').containsPoint(points.at(-1)))
   assert(berthBox(name+'Cap').getCenter(new Vector3()).z< -1.5)
  }
  for(const p of points){
   const hit=new Raycaster(new Vector3(p.x,p.y,0),new Vector3(0,0,Math.sign(p.z)||1)).intersectObjects(skin,false)[0]
   assert(hit&&hit.distance>Math.abs(p.z)+.011,name+' outside hull '+p.toArray())
   if(name!=='WasteVent')assert(groups[17].children.every(m=>new Box3().setFromObject(m,true).distanceToPoint(p)>.011))
  }
  for(const other of name==='WasteVent'?['HeaterHot','HeaterCold','ToiletDischarge','HeadSinkDrain']:['Port fill hose','Starboard crossover fill hose','Freshwater supply from deck']){
   const {path:otherPath,radius}=boat.getObjectByName(other).geometry.parameters
   const samples=otherPath.getSpacedPoints(500)
   assert(points.every(p=>samples.every(q=>p.distanceTo(q)>radius+.011)),name+' overlaps '+other)
  }
  console.log(name+' tank boss and inboard routing verified')
 }
}

{
 const panel=berthBox('BatterySelectorPlate'),locker=berthBox('StarboardLowerLiner')
 const dims=panel.getSize(new Vector3()),opening=locker.getSize(new Vector3())
 assert(dims.x/opening.x>.44 && dims.x/opening.x<.47)
 assert(dims.y/opening.y>.49 && dims.y/opening.y<.55)
 assert(panel.min.y-locker.min.y<locker.max.y-panel.max.y)
 assert(berthBox('PerkoKnob').min.z>1.416)
 assert(scene.getObjectByName('BatterySelectorPrint').material.map.image.width===2048)
 console.log('Battery panel proportions, locker clearance and printed legends verified')
}

{
 const {g,amount}=openings.find(a=>a.g.name==='ChainPipeLid')
 const cap=g.getObjectByName('ChromeChainCover')
 const links=[]
 boat.traverse(m=>{if(/^RodeLink/.test(m.name)&&m.position.x<8.65)links.push(m)})
 assert(links.length>0)
 for(let i=0;i<=55;i++){
  g.rotation.z=amount*i/55
  g.updateMatrixWorld(true)
  const bounds=new Box3().setFromObject(cap)
  for(const link of links)assert(!bounds.intersectsBox(new Box3().setFromObject(link)),'Chain clearance '+i)
  if(i===55)assert(bounds.max.x<8.48 && bounds.max.y>1.51)
 }
 g.rotation.z=0
 g.updateMatrixWorld(true)
 console.log('Chain pipe lid clears rode through 110 degrees')
}

{
 const stays=[]
 scene.traverse(m=>{if(m.name==='PulpitStay')stays.push(m)})
 assert.equal(stays.length,1)
 const stay=new Box3().setFromObject(stays[0])
 assert(Math.abs(stay.getCenter(new Vector3()).z)<1e-6)
 for(const part of ['StemSocket','PulpitStayFlange']){
  const bounds=new Box3().setFromObject(scene.getObjectByName(part))
  assert(stay.intersectsBox(bounds) && bounds.max.x<9.31)
 }
 console.log('Single centered pulpit stay meets both fittings aft of roller slot')
}
{
 const edges=new Map()
 scene.traverse(m=>{
  if(!/^(Port|Starboard)(BottomPaint|CreamHull|BowStripe)\d$/.test(m.name))return
  const {index,attributes:{position:p}}=m.geometry
  for(let i=0;i<index.count;i+=3){
   const tri=[0,1,2].map(j=>{const k=index.getX(i+j);return [p.getX(k),p.getY(k),p.getZ(k)]})
   if(Math.min(...tri.map(v=>v[0]))<7)continue
   for(let j=0;j<3;j++){
    const a=tri[j],b=tri[(j+1)%3]
    const key=[a.join(','),b.join(',')].sort().join('|')
    edges.set(key,(edges.get(key)||0)+1)
   }
  }
 })
 const cracks=[...edges].filter(([key,n])=>n!==2&&key.split('|').every(v=>{const [x,y]=v.split(',').map(Number);return x>7.15&&y<.91+.23*x/9.144-.108*(1+Math.cos(Math.PI*x/9.144))/2-.00001}))
 assert(edges.size>1000)
 assert.deepEqual(cracks,[])
 for(const side of ["Port","Starboard"]){
  const band=new Box3().setFromObject(scene.getObjectByName(side+"CreamHull0"),true)
  assert(band.min.y<.39 && band.max.y>.79 && band.max.x>8.89)
 }
 console.log("Closed bow skin and cream band around bow eye verified")
}

{
 let count=0
 for(const s of [-1,1])for(const t of [-1,1]){
  const engine=groups[s<0?19:21],z=.713*s
  const eye=new Vector3(.64,-.225,z+t*.84)
  for(const part of ['Block','Manifold']){
   const id=(s<0?'Port':'Starboard')+'Engine'+(t<0?'Port':'Starboard')+part+'Drain'
   const plug=engine.getObjectByName(id)
   assert(plug && plug.material.color.getHex()===0xb18a42,id)
   assert(berthBox(id+"Wings").getSize(new Vector3()).x>.028)
   const tip=plug.getWorldPosition(new Vector3())
   const hit=new Raycaster(eye,tip.clone().sub(eye).normalize()).intersectObject(engine)[0]
   assert(hit.point.distanceTo(tip)<.014,id+' visibility')
   const boss=engine.getObjectByName(id+'Boss')
   assert(new Box3().setFromObject(boss).intersectsBox(new Box3().setFromObject(engine.children.find(m=>m.isMesh && Math.abs(m.position.x-(part==='Block'?.618:.605))<.0001 && (part==='Block'||Math.abs(m.position.z-z-t*.316)<.0001)))),id+' seat')
   count++
  }
 }
 assert.equal(count,8)
 console.log('Eight brass cooling-water plugs seated and visible from the four engine views')
}
for(const [index,id] of [[19,'Port'],[21,'Starboard']]){
 const engine=groups[index],part=n=>engine.getObjectByName(id+n)
 assert(part('Alternator') && part('FlameCoverBadge').material.map)
 for(const key of ['SteeringPump','SteeringBelt'])assert.equal(!!part(key),index===21)
 for(const belt of engine.children.filter(m=>m.name.endsWith('Belt'))){
  const pos=belt.geometry.attributes.position
  assert.deepEqual(new Vector3().fromBufferAttribute(pos,0),new Vector3().fromBufferAttribute(pos,pos.count-5))
 }
 assert(part('AlternatorBelt'))
}
console.log('Twin alternators, closed belts, starboard-only steering and both V8 badges verified')
{
 const beds=boat.children[13].children.map(m=>new Box3().setFromObject(m,true))
 const deck=berthBox('MCCKBlackPlywood')
 for(const n of ['MCCKBlackPlywood','BerthEquipmentBase','WaterTankPlywood','HoldingTankPlywood','SumpMountPlywood']){
  const m=scene.getObjectByName(n),uv=m.geometry.attributes.uv
  assert.equal(m.material.map.image.width,768)
  const rows=Array.from({length:uv.count},(_,i)=>1-uv.getY(i))
  assert(rows.some(v=>v<.1)&&rows.some(v=>v>.97)&&rows.some(v=>v>.8&&v<.81),n+' face and edge UVs')
 }
 for(const s of [-1,1]){
  const side=s<0?'Port':'Starboard',bed=berthBox(side+'InnerStringer')
  assert(Math.abs(deck.min.y-bed.max.y)<1e-6)
  const tray=berthBox('MCCKDripPan')
  assert(Math.abs(deck.max.y-tray.min.y)<1e-6)

  for(const [end,d] of [['Engine',-1],['Generator',1]]){
   const part=n=>berthBox('MCCK'+end+side+n)
   assert(Math.abs(berthBox('MCCKClamp'+s+'_'+d).min.y-deck.max.y)<1e-6)
   let top=tray.max.y
   for(const b of [...['Foot','Cup','Cushion','Cap','Seat'].map(part),berthBox('MCCK'+end+'Bridge'),part('Stop')]){
    assert(Math.abs(b.min.y-top)<1e-6,end+side+' bearing')
    top=b.max.y
   }
   assert(Math.abs(part('Snubber').min.y-top-(d===1?.0016:0))<1e-6)
  }
  const panel=scene.getObjectByName('MCCKBlackPlywood')
  for(const x of [.32,.52,1.052]){
   const ray=new Raycaster(new Vector3(x,0,s*.379),new Vector3(0,-1,0))
   assert(ray.intersectObject(panel).length,'Bearing on '+side+' stringer')
  }
  for(const x of [.723,.798,.873]){
   const ray=new Raycaster(new Vector3(x,0,s*.365),new Vector3(0,-1,0))
   assert(!ray.intersectObject(panel).length,'V8 foot relief')
  }
 }
 const lines=['PumpToOnan','StrainerToPump','OnanWetExhaust'].map(n=>boat.getObjectByName(n).geometry.parameters)
 const samples=lines.map(l=>l.path.getSpacedPoints(600))
 for(const [i,pts] of samples.entries()){
  const r=lines[i].radius
  for(const p of pts){
   assert(beds.every(b=>b.distanceToPoint(p)>r),'Stringer clearance')
   for(let j=0;j<i;j++)assert(samples[j].every(q=>q.distanceTo(p)>r+lines[j].radius),'Hose separation')
  }
  const run=pts.filter(p=>i===1?p.z>.28&&p.z<.8:p.x>(i===2?.67:.62)&&p.x<1.02)
  assert(run.length>80 && run.every(p=>p.y-r>deck.max.y && p.y-r<deck.max.y+.025),'Generator hoses follow plywood height')
  if(i!==1){
   assert(run.every(p=>Math.abs(p.z)>.28 && Math.abs(p.z)<.415))
   const engine=groups[i===0?19:21]
   for(const m of engine.children.filter(m=>m.name.includes('Inner'))){
    const b=new Box3().setFromObject(m,true)
    assert(pts.every(p=>b.distanceToPoint(p)>r),m.name+' generator hose clearance')
   }
  }
  if(i===2)assert(pts.slice(1).every((p,k)=>p.y<=pts[k].y+1e-7),'Wet exhaust fall')
 }
 console.log('Low generator hose runs, stringer clearance, separation and wet exhaust fall verified')
}
{
 // A single bounding box encloses the space inside the discharge bends.
 // Compare this hose by path here and against mesh triangles below.
 const discharge=boat.getObjectByName('AftBilgeDischarge')
 const stringers=boat.children[13].children.filter(m=>m!==discharge).map(m=>new Box3().setFromObject(m,true))
 const nearbyLines=['OnanWetExhaust','PumpToOnan','AftBilgeDischarge'].map(name=>boat.getObjectByName(name).geometry.parameters)
 for(const [i,id] of [[47,'Port'],[48,'Starboard']]){
  const layer=boat.children[i],line=k=>layer.getObjectByName(id+k).geometry.parameters.path
  const inlet=line(i===47?'DriveToThermostat':'WaterToCooler')
  const feed=i===47?inlet:line('CoolerToThermostat')
  const touches=(p,name)=>assert(berthBox(name).distanceToPoint(p)<.002,name)
  touches(inlet.getPoint(0),id+'ShieldWaterTube')
  touches(feed.getPoint(1),id+'RawWaterNeck')
  touches(line('CirculationHose').getPoint(0),id+'PumpNeck')
  const cover=berthBox(id+'ThermostatCover'),bridge=berthBox(id+'ThermostatBridge')
  assert(bridge.min.x>cover.max.x && bridge.max.y>cover.max.y)
  const runs=[feed,line('CirculationHose')]
  for(const bank of ['Left','Right']){
   assert(berthBox(id+bank+'CoverBolt').intersectsBox(cover.clone().expandByScalar(.004)))
   for(const port of ['Manifold','Elbow']){
    const hose=line(bank+port+'Feed')
    touches(hose.getPoint(0),id+bank+port+'Neck')
    runs.push(hose)
   }
  }
  const samples=runs.map(path=>path.getSpacedPoints(200))
  for(let k=1;k<runs.length;k++)for(let j=0;j<k;j++){
   const sizes=[.016,.026,.017,.016,.017,.016]
   assert(samples[k].every(p=>samples[j].every(q=>p.distanceTo(q)>sizes[k]+sizes[j])),id+' Design II hoses '+j+' / '+k)
  }
  assert.equal(!!groups[i].getObjectByName('StarboardSteeringCooler'),i===48)
  if(i===48){
   for(const [key,t] of [['Assist',1],['Reservoir',0]]){
    const end=line(key+'Return').getPoint(t),barb=berthBox(key+'Barb')
    assert(barb.distanceToPoint(end)<.001 && end.y<berthBox('StarboardSteeringCooler').min.y)
    assert(line(key+'Return').getPoint(t? .97:.03).y<end.y)
   }
   touches(inlet.getPoint(1),'SteeringCoolerWaterCore')
   touches(feed.getPoint(0),'SteeringCoolerWaterCore')
   touches(line('ReservoirReturn').getPoint(1),'StarboardSteeringPump')
  }
  for(const bank of ['Left','Right']){
   touches(line(bank+'ExhaustLeg').getPoint(1),id+'ExhaustY')
   for(const end of ['ElbowFeed','ManifoldFeed'])assert(groups[i].getObjectByName(id+bank+end))
  }
  for(const m of layer.children){
   const {path,radius}=m.geometry.parameters
   if(!path)continue
   const points=path.getSpacedPoints(250)
   assert(points.every(p=>stringers.every(b=>b.distanceToPoint(p)>radius)),m.name+' stringer')
   for(const other of nearbyLines){
    const route=other.path.getSpacedPoints(350)
    assert(points.every(p=>route.every(q=>p.distanceTo(q)>radius+other.radius)),m.name+' adjacent hose clearance')
   }
  }
 }
 console.log('Alpha water tubes, thermostat feeds, steering cooler, exhaust legs and stringer clearances verified')
}
{
 const beds=groups[13].children.filter(m=>m.name.endsWith('Stringer'))
 assert.equal(beds.length,4)
 for(const id of ['Port','Starboard'])for(const bank of ['Inner','Outer']){
  const part=key=>berthBox(id+bank+key)
  const bed=part('Stringer'),foot=part('MountFoot')
  assert(Math.abs(bed.max.y-foot.min.y)<1e-6)
  assert(foot.min.z>bed.min.z&&foot.max.z<bed.max.z&&foot.min.x>bed.min.x&&foot.max.x<bed.max.x)
  for(const k of ['BearingPad','Adjuster'])assert(part('MountStud').intersectsBox(part(k)))
  assert(Math.abs(part('MountStud').min.y-part('MountIsolator').max.y-.003)<1e-6) // thrust washer
  assert(part('RearMount').intersectsBox(part('FlywheelEar').expandByScalar(.001)))
  assert(Math.abs(part('RearMount').min.y-part('TransomShelf').max.y-.0085)<1e-6)
  const engine=groups[id==='Port'?19:21]
  for(const mesh of engine.children){
   const box=new Box3().setFromObject(mesh,true)
   assert(!bed.clone().expandByScalar(-.0001).intersectsBox(box),id+bank+' engine bed interference '+mesh.name)
  }
 }
 console.log('Four adjustable feet flush on level stringers and four rear bushings seated over transom shelves')
}
{
 const grain=scene.getObjectByName('DinetteTeakEdge').material.map
 assert(grain&&grain.image.width===768)
 for(const part of ['BerthPortTrim','BerthStarboardTrim','BerthHeader','TeakBand','BerthSlat0','StorageCubby','StereoCubby']){
  assert.equal(scene.getObjectByName(part).material.map,grain,part+' wood finish')
 }
 assert.equal(scene.getObjectByName('PortShelfTop').material.map.image.width,1024)
 assert(!scene.getObjectByName('DinetteLaminate').material.map)
 let pieces=0
 scene.traverse(m=>{
  if(m.material?.map===grain){
   pieces++
   assert(m.geometry.attributes.uv.array.every(Number.isFinite),m.name)
  }
 })
 assert(pieces>120)
 console.log(pieces,'textured wood pieces, shelf grain and unpainted laminate separation verified')
}
{
 const plate=scene.getObjectByName('TrimFascia')
 const normal=new Vector3(-.259,.235,0).normalize()
 const origin=plate.localToWorld(new Vector3(3.641,2.456,0))
 const p=plate.geometry.attributes.position
 for(let i=0;i<p.count;i++){
  const v=plate.localToWorld(new Vector3().fromBufferAttribute(p,i))
  if(v.y>2.45&&v.x>origin.x)assert(v.sub(origin).dot(normal)<1e-6,'Trim return pierces switch face')
 }
 for(const z of [1.126,1.185,1.251])for(let i=12;i<=84;i++){
  const face=origin.clone().add(new Vector3(.235*i/100,.259*i/100,z-origin.z))
  const ray=new Raycaster(face.clone().addScaledVector(normal,.05),normal.clone().negate())
  const hit=ray.intersectObjects([plate,scene.getObjectByName('TrimSupport')])[0]
  assert(hit?.object===plate&&Math.abs(hit.distance-.05)<1e-6,'Trim face occlusion')
 }
 console.log('Starboard switch panel is planar and clears its tapered surround')
}
for(const side of ['Port','Starboard']){
 assert.equal(scene.getObjectByName(side+'MorseBadge').material.map.image.width,192)
 const lever=railBounds(side+'ShiftLever')
 assert(lever.intersectsBox(railBounds(side+'ShiftGrip')))
 assert(!lever.intersectsBox(railBounds('ShifterCupRim')))
 for(const kind of ['Shift','Throttle']){
  const end=boat.getObjectByName(side+'Remote'+kind).geometry.parameters.path.getPoint(0)
  assert(railBounds(side+'Morse'+kind+'Ferrule').distanceToPoint(end)<.00001)
 }
}
console.log('Morse grips, badges and four under-console cable terminations verified')

{
 const clip=loaded.animations.find(c=>c.name==='Ring cockpit bell')
 const player=new AnimationMixer(scene),strike=player.clipAction(clip)
 strike.clampWhenFinished=true
 strike.setLoop(LoopOnce,1).play()
 const arm=berthBox('BellArm'),shell=scene.getObjectByName('BellSwing'),tongue=scene.getObjectByName('ClapperSwing')
 let peak=0,lag=0
 for(let i=0;i<100;i++){
  player.update(.025)
  scene.updateMatrixWorld(true)
  peak=Math.max(peak,Math.abs(shell.rotation.z))
  lag=Math.max(lag,Math.abs(tongue.rotation.z))
  assert(arm.equals(berthBox('BellArm')))
  assert(!berthBox('CockpitBell').intersectsBox(berthBox('BellBracket')))
 }
 assert(peak>.23&&lag>.4)
 assert(Math.abs(shell.rotation.z)+Math.abs(tongue.rotation.z)<1e-5)
 console.log('Cockpit bell and clapper swing independently and settle on a fixed bracket')
}
{
 const cap=berthBox('PortFillChaseCap'),step=berthBox('PortLockerStep')
 assert(Math.abs(cap.min.z-step.max.z)<1e-6 && Math.abs(cap.max.y-step.min.y-.016)<1e-6)
 for(const x of [.09,.115,.32,.476,.507])for(const z of [-1.34,-1.29,-1.21,-1.19]){
  const hit=new Raycaster(new Vector3(x,1.065,z),new Vector3(0,-1,0)).intersectObject(scene)[0]
  assert(hit && Math.abs(hit.point.y-1.059)<1e-6)
 }
 const face=berthBox('BenchFront'),sole=berthBox('BenchSoleReturn')
 assert(Math.abs(aftPad.max.x-face.max.x-.095)<1e-5)
 assert(Math.abs(sole.min.x-face.max.x)<1e-5&&shelf.max.x<face.min.x)
 for(let i=0;i<3;i++){
  const pin=berthBox('BenchPin'+i).getCenter(new Vector3())
  assert(Math.hypot(pin.x-base.position.x,pin.y-base.position.y)<1e-5)
 }
 const player=new AnimationMixer(scene),fold=player.clipAction(loaded.animations.find(c=>c.name==='Open AftBench'))
 fold.setLoop(LoopOnce,1)
 fold.clampWhenFinished=true
 fold.play()
 const point=new Vector3()
 // Allow contact on the rim when shut, to floating-point precision.
 face.expandByScalar(-1e-6)
 for(let i=0;i<=90;i++){
  player.setTime(i*.75/90)
  base.updateMatrixWorld(true)
  for(const name of ['SeatBoard','AftSeatCushion']){
   const part=base.getObjectByName(name),p=part.geometry.attributes.position
   for(let j=0;j<p.count;j++){
    point.fromBufferAttribute(p,j).applyMatrix4(part.matrixWorld)
    assert(!face.containsPoint(point),name+' hits recessed front at '+i)
   }
  }
 }
 assert(Math.abs(base.rotation.z+1.89)<1e-5)
 console.log('95 mm seat overhang, sole, shelf, three pins and full forward fold verified')
}
{
 const normal=new Vector3(-.259,.235,0).normalize()
 const flange=scene.getObjectByName('BinnacleFlange')
 assert(new Vector3(0,1,0).transformDirection(flange.matrixWorld).distanceTo(normal)<1e-6)
 for(const side of ['Port','Starboard']){
  const delta=scene.getObjectByName(side+'ShiftGrip').getWorldPosition(new Vector3()).sub(scene.getObjectByName(side+'MorseBadge').getWorldPosition(new Vector3()))
  delta.z=0
  assert(delta.normalize().distanceTo(normal)<1e-5)
 }
 for(const id of ['TrimSupport','ShifterPedestal'])assert(Math.abs(railBounds(id).min.y-2.018)<1e-5)
 assert(railBounds('ShifterCupRim').max.y<railBounds('BinnacleFlange').min.y)
 console.log('Neutral levers, angled mounting plate, lower cup and pedestal landing verified')
}
// Exercise the actual reflection wrappers with a render-pass probe, without WebGL.
{
 const T=await import('three'),camera=new T.PerspectiveCamera(),renderer={clippingPlanes:[],getDrawingBufferSize:v=>v.set(780,1688)}
 const html=fs.readFileSync('ui.html','utf8')
 const code=html.slice(html.indexOf("if(typeof Reflector"),html.indexOf('// These two fronts'))
 const passes=[]
 class Probe extends T.Mesh{
  getRenderTarget(){return {setSize:(w,h)=>assert(w===780&&h===1688)}}
  static ReflectorShader={vertexShader:'',fragmentShader:''}
  onBeforeRender(){
   const visible=[]
   boat.children.forEach((group,i)=>{if(group.visible)visible.push(i)})
   passes.push(visible)
  }
 }
 const sync=Function('T','boat','camera','renderer','Reflector','innerWidth','const owner=boat.children.map((_,i)=>i);let syncMirror;'+code+';return syncMirror')(T,boat,camera,renderer,Probe,500)
 boat.updateMatrixWorld(true)
 const probes=[]
 boat.traverse(o=>{if(o instanceof Probe)probes.push(o)})
 assert.equal(probes.length,3)
 for(const [x,z,room] of [[3.425,-.467,8],[5.638,-.713,28],[6.912,.035,12]]){
  camera.position.set(x,1.32,z)
  sync()
  const surfaces=probes.filter(o=>o.visible)
  assert.equal(surfaces.length,1)
  const before=[]
  boat.traverse(o=>before.push(o.visible))
  for(let i=0;i<2;i++){
   camera.position.y+=.01
   surfaces[0].onBeforeRender(renderer,null,camera)
   const visible=passes.pop()
   assert(visible.includes(room)&&!visible.includes(19))
   if(room===28)assert(visible.includes(12))
   const after=[]
   boat.traverse(o=>after.push(o.visible))
   assert.deepEqual(after,before)
  }
 }
 for(const o of probes)o.removeFromParent()
 console.log('All three mirrors refresh on consecutive draws and restore layer visibility')
}

{
 const path=name=>boat.getObjectByName(name).geometry.parameters.path
 const tank=new Box3().setFromObject(groups[15].children[0],true)
 const fill=path('Freshwater supply from deck'),vent=path('FreshwaterVentHose')
 assert(fill.getPoint(1).distanceTo(new Vector3(tank.max.x-.005,-.311,-.115))<1e-5)
 assert(vent.getPoint(0).distanceTo(new Vector3(tank.max.x-.005,-.05,-.115))<1e-5)
 for(const v of fill.getSpacedPoints(1000)){
  if(v.x<tank.max.x+.023&&v.z<-.16)assert(tank.distanceToPoint(v)>.023)
  assert(railBounds("PortInnerStringer").distanceToPoint(v)>.023)
 }
 console.log('Front lower water fill, upper vent and port stringer clearance verified')
}
for(const side of ['Port','Starboard'])for(const type of ['RemoteShift','RemoteThrottle']){
 const cup=railBounds('ShifterCupWell')
 for(const p of boat.getObjectByName(side+type).geometry.parameters.path.getSpacedPoints(1600))
  assert(cup.distanceToPoint(p)>.006)
}
console.log('All four controls clear the lowered cup well')

{
 const path=id=>boat.getObjectByName(id).geometry.parameters.path
 const vent=path('FreshwaterVentHose'),fill=path('Freshwater supply from deck').getSpacedPoints(1200)
 const tail=railBounds('FreshwaterVentTail')
 assert(tail.containsPoint(vent.getPoint(1)))
 assert(tail.intersectsBox(railBounds('PortWindowStep1')))
 const cap=railBounds('FreshwaterVentCap').getCenter(new Vector3())
 assert(cap.distanceTo(boat.getObjectByName('Water deck fill').position)<.21)
 let gap=Infinity
 for(const v of vent.getSpacedPoints(1200))for(const f of fill)gap=Math.min(gap,v.distanceTo(f))
 assert(gap>.037,'Water hoses overlap '+gap)
 console.log('Estimated vent joins port fitting, minimum hose center spacing (m)',gap)
}

for(const side of ['Port','Starboard']){
 const rail=boat.getObjectByName(side+'BowRail').geometry.parameters.path
 const wire=boat.getObjectByName(side+'BowMidRail').geometry.parameters.path
 const posts=boat.children[3].children.filter(o=>o.name.startsWith(side+'BowPost'))
 assert.equal(posts.filter(o=>o.name.endsWith('Base')).length,5)
 assert.equal(posts.filter(o=>o.name.endsWith('Screw')).length,20)
 for(let i=0;i<5;i++){
  const id=side+'BowPost'+i,m=boat.getObjectByName(id)
  const axis=new Vector3(0,1,0).applyQuaternion(m.quaternion)
  assert(axis.x/axis.y>.39&&axis.x/axis.y<.56)
  assert(railBounds(id).intersectsBox(railBounds(id+'Base'))||railBounds(id).min.y-railBounds(id+'Base').max.y<.006)
  if(i)assert(rail.curves.map(c=>c.getPoint(0)).some(p=>p.distanceTo(m.localToWorld(new Vector3(0,m.geometry.parameters.height/2,0)))<1e-5))
  assert(wire.curves.map(c=>c.getPoint(0)).some(p=>p.clone().sub(m.position).cross(axis).length()<1e-5))
 }
 for(const path of [rail,wire]){
  const sign=side==='Port'?-1:1
  for(let i=1;i<path.curves.length;i++){
   const a=path.curves[i-1],b=path.curves[i]
   assert(a.getPoint(1).distanceTo(b.getPoint(0))<1e-6)
   assert(a.getTangent(1).angleTo(b.getTangent(0))<.001,side+' rail kink at join '+i)
  }
  const nose=path.getPoint(1)
  assert(Math.abs(nose.z)<1e-6 && Math.abs(path.getTangent(1).z+sign)<1e-6)
  // Sample the approach at roughly 5 mm intervals. No reversal, dip
  // below the nose or abrupt turn between the final two stanchions.
  let last
  for(const v of path.getSpacedPoints(1100)){
   if(v.x<8.24||v.x>nose.x-.15)continue
   if(last){
    assert(v.x>last.x && sign*(v.z-last.z)<1e-6 && v.y>=nose.y-1e-6)
    assert(v.y<=last.y+1e-6)
   }
   last=v
  }
 }
}
console.log('Four side deck shoes and one pulpit shoe per side, forward rake and both rail runs verified')
for(const [id,z] of [['Port',-.713],['Starboard',.713]]){
 const ring=scene.getObjectByName(id+'GimbalRing')
 const rays=w=>new Raycaster(new Vector3(1,-.068,z+w),new Vector3(-1,0,0)).intersectObject(ring)
 assert(!rays(0).length && rays(.111).length && rays(-.111).length)
 for(const part of ['GimbalHousing','BellHousing'])assert(scene.getObjectByName(id+part))
 for(const name of ['DriveLeft','DriveRight','DriveRear','LeftTrimDecal','RightTrimDecal']){
  const mesh=scene.getObjectByName(id+name)
  assert(mesh.material.map.image.width===512 && mesh.geometry.attributes.uv.count===mesh.geometry.attributes.position.count)
 }
}
console.log('Both steering rings open around bellows, ten drive decals mapped')
for(const id of ['PortLockerCup','InnerLockerCup']){
 const well=railBounds(id),origin=well.getCenter(new Vector3())
 origin.y=2.68
 const hit=new Raycaster(origin,new Vector3(0,-1,0)).intersectObject(scene,true)[0]
 assert.equal(hit.object.name,id+'Base')
 assert(well.max.y-hit.point.y>.085)
}
console.log('Both dash cup wells open through the molded ledge')
for(const id of ['Port','Starboard']){
 const braid=scene.getObjectByName(id+'LubeBraid'),bounds=railBounds(id+'LubeBraid')
 const flange=railBounds(id+'LubeFlange'),boss=railBounds(id+'LubeBoss')
 assert(braid.material.map.image.width===1536)
 assert(bounds.max.y>.08 && bounds.min.x<boss.max.x && bounds.max.x>flange.min.x-.03)
 assert(Math.abs(flange.getCenter(new Vector3()).x-.205*(.37-.035))<.002)
}
console.log('Twin braided lines, high arcs and raked transom flanges verified')
{
 const port=railBounds('PortHelmPad'),stbd=railBounds('StarboardHelmPad')
 assert(port.min.y>railBounds('PortWingSlider').max.y+.02)
 assert(stbd.max.x<railBounds('ShifterPedestal').min.x)
 assert(port.max.z< -1.22 && stbd.min.z>1.22)
 assert(Math.abs(port.max.y-stbd.max.y)<.001)
 console.log('Helm pads clear the port slider and starboard controls')
}
for(const [id,pull,frame,axis,sign] of [
 ['PortWingStorage','PortWingSlider','PortWingFrame','z',-1],
 ['HelmStorage','SmokedPlexiglass','LowerHelmFront','x',1]
]){
 const {g,axis:slide,amount}=openings.find(a=>a.g.name===id)
 const initial=g.position[slide],wall=railBounds(frame)
 for(const fraction of [0,.5,1]){
  g.position[slide]=initial+amount*fraction
  boat.updateMatrixWorld(true)
  const bounds=new Box3().setFromObject(g,true)
  if(sign>0)assert(bounds.min.x>wall.max.x)
  else g.traverse(m=>{
   if(!m.isMesh)return
   const pos=m.geometry.attributes.position
   for(let i=0;i<pos.count;i++){
    const p=new Vector3().fromBufferAttribute(pos,i).applyMatrix4(m.matrixWorld)
    assert(p.z< -1.322+.027*(p.y-2.018)/.662-.012)
   }
  })
  const target=new Vector3(...g.userData.fingerHole).applyMatrix4(g.matrixWorld)
  const dir=new Vector3();dir[axis]=sign
  const ray=new Raycaster(target.addScaledVector(dir,-.15),dir)
  assert(!ray.intersectObject(g,true).length)
  assert(ray.intersectObject(boat,true)[0].distance>.155)
  ray.ray.origin[slide]+=.019
  assert.equal(ray.intersectObject(boat,true)[0].object.name,pull)
 }
 g.position[slide]=initial
 boat.updateMatrixWorld(true)
}
console.log('Both sliders travel behind the fascia with accessible pulls')
{
 const panel=scene.getObjectByName('LowerHelmFront')
 const sill=railBounds('HelmLockerSill').min.y
 const door=railBounds('SmokedPlexiglass')
 assert(Math.abs(door.min.y-2.035)<.00001)
 for(const z of [-1.09,-.666,-.24]){
  const ray=new Raycaster(new Vector3(panel.position.x-.008,2.16,z),new Vector3(0,1,0))
  const edge=ray.intersectObject(panel)[0].point.y
  assert(Math.abs(sill-edge-.0254)<.00001)
  assert(door.max.y>edge && door.max.y<railBounds('HelmStorageCeiling').min.y)
 }
 console.log('Front slider retains lower edge and one inch of exposed fascia under console')
}

for(const id of ['PortUpper','PortLower','StarboardUpper','StarboardLower','PortWingStorage','HelmStorage']){
 const group=scene.getObjectByName(id),door=group.children[0]
 assert(door.material.transparent && door.material.opacity<.6)
 const centre=new Vector3(...group.userData.fingerHole).applyMatrix4(group.matrixWorld)
 const axis=id==='HelmStorage'?new Vector3(1,0,0):new Vector3(0,0,id.startsWith('Port')?-1:1)
 const ray=new Raycaster(centre.addScaledVector(axis,-.06),axis,0,.12)
 assert(!ray.intersectObject(door).length,id)
 ray.ray.origin.y+=.019
 assert(ray.intersectObject(door).length,id)
}
console.log('Six tinted acrylic panels have open finger holes and solid rims')
{
 const shore=boat.getObjectByName('ShoreWaterSupply').geometry.parameters.path
 assert(railBounds('ShoreWaterTail').containsPoint(shore.getPoint(0)))
 assert(railBounds('ShoreWaterBranch').containsPoint(shore.getPoint(1)))
 assert(railBounds('ShoreWaterTee').intersectsBox(railBounds('ShoreWaterBranch')))
 const pressure=boat.getObjectByName('HousePressureLine')
 assert(railBounds('ShoreWaterTee').containsPoint(pressure.localToWorld(pressure.geometry.parameters.path.getPoint(.25))))
 const route=shore.getSpacedPoints(1000)
 for(const [id,r] of [['Freshwater supply from deck',.023],['FreshwaterVentHose',.014]]){
  const points=boat.getObjectByName(id).geometry.parameters.path.getSpacedPoints(1000)
  let gap=Infinity,pos
  for(const v of route)for(const p of points)if(v.distanceTo(p)<gap){gap=v.distanceTo(p);pos=v}
  console.log(id,gap,pos)
  assert(gap>r+.01)
 }
}
for(const name of ['HelmTread1','HelmTread2','HelmTread3','HelmTread4','HelmTread5','SwimTreadTop','SwimTreadLower']){
 const tread=scene.getObjectByName(name)
 assert(tread.material.map && tread.material.roughness===.34,name)
 assert.equal(tread.material,scene.getObjectByName('HelmTread1').material)
 const {position,uv}=tread.geometry.attributes
 for(let i=1;i<position.count;i++)assert(Math.abs((uv.getX(i)-uv.getX(0))*.62-(position.getZ(i)-position.getZ(0)))<.007)
}
console.log('Oiled teak shared by seven treads with grain along the span')
{
 const rack=scene.getObjectByName('FenderRack')
 const ray=(x,y,z,dx,dy,dz)=>new Raycaster(new Vector3(x,y,z),new Vector3(dx,dy,dz)).intersectObject(rack)[0]
 for(const z of [-.417,-.139,.139,.417])assert.equal(ray(-.339,1,z,0,-1,0).object.name,'FenderPan')
 assert(ray(-.36,.613,-.545,0,0,1).distance>1.11)
 for(const s of [-1,1]){
  assert(ray(-.65,.526,.474*s,1,0,0).distance<.15)
  for(const dx of [-.006,0,.006]){
   const down=new Raycaster(new Vector3(-.476+dx,.55,.494*s),new Vector3(0,-1,0))
   assert(!down.intersectObject(scene).some(h=>h.point.y>.48))
  }
  for(const dx of [-.012,.012])assert.equal(ray(-.476+dx,.55,.494*s,0,-1,0).object.name,'FenderPan')
 }
 console.log('Open fender cavity, solid aft walls and both bottom drains verified')
}
for(const side of ['Port','Starboard']){
 const badge=scene.getObjectByName(side+'30Santego')
 assert.equal(badge.geometry.attributes.position.count,4)
 assert(badge.material.transparent && badge.material.map.image.width===1360)
 assert.equal(badge.material.map,scene.getObjectByName('Port30Santego').material.map)
}
{
 const base=railBounds('HelmBenchBase'),deck=railBounds('SalonCeiling')
 assert(Math.abs(base.min.x-deck.min.x)<.0001)
 assert(Math.abs(base.min.z+1.309)<.0001)
 assert(Math.abs(base.min.y-deck.max.y)<.001)
 const wall=scene.getObjectByName('StarboardWingFacet2_3')
 const hit=new Raycaster(new Vector3(base.min.x+.035,2.058,0),new Vector3(0,0,1)).intersectObject(wall)[0]
 assert(hit && hit.distance>=base.max.z && hit.distance-base.max.z<.013)
 assert(railBounds('HelmSideStarboard').max.x<railBounds('StarboardHelmPad').min.x)
 assert(Math.abs(railBounds('HelmBack').getCenter(new Vector3()).z-(base.max.z-.602)/2)<.001)
 console.log('Helm bench meets deck edge and starboard wing',base)
}
{
 const door=scene.getObjectByName('HeadDoor')
 const parts=['HeadLatchTrim','HeadHingeTrim','HeadBottomTrim','HeadTopTrim'].map(n=>door.getObjectByName(n))
 const panel=door.getObjectByName('HeadDoorPanel')
 for(const m of parts)assert(m.parent===door && m.material.map)
 const initial=door.rotation.y
 for(const angle of [0,Math.PI/4,Math.PI/2]){
  door.rotation.y=angle
  door.updateMatrixWorld(true)
  const bounds=new Box3().setFromObject(panel,true)
  for(const m of parts)assert(new Box3().setFromObject(m,true).expandByScalar(.0001).intersectsBox(bounds))
 }
 door.rotation.y=initial
 door.updateMatrixWorld(true)
 console.log('All four teak edges follow the head door throughout the swing')
}
for(const bed of groups[13].children.filter(m=>m.name.endsWith('Stringer'))){
 const p=bed.geometry.attributes.position
 for(let i=0;i<p.count;i++){
  const v=new Vector3().fromBufferAttribute(p,i).applyMatrix4(bed.matrixWorld)
  assert(v.x>.205*(.37-v.y)+.017,bed.name+' outside stern')
  assert(v.y>-.61-.016*v.x+Math.abs(v.z)*.265/.922,bed.name+' below V bottom')
 }
}
console.log('Four engine beds contained behind transom and above hull bottom')

for(const id of ['AC','Unused','Generator']){
 const a=openings.find(v=>v.g.name===id+'BallValve')
 const grip=a.g.getObjectByName(id+'Grip')
 for(const t of [0,.25,.5,.75,1,0]){
  a.g.rotation.z=t*a.amount
  a.g.parent.updateWorldMatrix(true,true)
  const eye=a.g.position.clone().add(new Vector3(-.123,.089,.276))
  const point=grip.getWorldPosition(new Vector3())
  const hit=new Raycaster(eye,point.clone().sub(eye).normalize()).intersectObject(a.g.parent)[0]
  assert.equal(hit.object.parent,a.g,id+' lever accessible')
  const p=point.sub(a.g.position)
  assert(Math.abs(p.x+.073*Math.cos(t*Math.PI/2))<1e-6)
  assert(Math.abs(p.y-.073*Math.sin(t*Math.PI/2))<1e-6)
 }
}
console.log('Three independent valve handles sweep from horizontal to vertical and return')
{
 const bounds=name=>new Box3().setFromObject(scene.getObjectByName(name),true)
 const path=name=>boat.getObjectByName(name).geometry.parameters.path
 const tub=bounds('SumpWalls'), center=tub.getCenter(new Vector3())
 assert(tub.containsBox(bounds('RuleFloat')))
 assert(!tub.intersectsBox(bounds('PAR37202')))
 assert(tub.containsPoint(path('FloatToPAR').getPoint(0)))
 // Motor end cap extends 12 mm beyond the labeled barrel.
 const motor=bounds('PAR37202')
 motor.min.z-=.012
 assert(motor.containsPoint(path('FloatToPAR').getPoint(1)))
 for(const [line,port] of [['ShowerToSump','ShowerInlet'],['ACCondensateDrain','CondensateInlet'],['SumpSuction','PARPickup']]){
  const end=path(line).getPoint(1)
  assert(bounds(port).containsPoint(end),line)
  if(line==='ShowerToSump')assert(end.x>tub.max.x)
  if(line==='ACCondensateDrain')assert(end.x>center.x&&end.z>tub.max.z)
  if(line==='SumpSuction')assert(Math.abs(end.x-4.573)<.001&&end.z>tub.max.z)
 }
 const mount=bounds('ACWallMount'),foot=bounds('ACMotorFoot')
 const supply=path('ACCoolingSupply')
 assert(bounds('ACStreetElbow').containsPoint(supply.getPoint(0)))
 const crossing=supply.getPointAt(.035)
 assert(crossing.y>bounds('LittleGiant3-MD-SC').max.y+.015 && crossing.x>4.85)
 assert(mount.intersectsBox(bounds('SumpForwardWall')) && mount.min.y>bounds('SumpMountPlywood').max.y)
 assert(foot.intersectsBox(mount) && foot.intersectsBox(bounds('LittleGiant3-MD-SC')))
 assert(bounds('PARSuctionBarb').min.x>bounds('PARDischargeBarb').max.x)
 assert(motor.max.z<bounds('PARSuctionBarb').min.z)
 assert(bounds('PARSuctionBarb').containsPoint(path('SumpSuction').getPoint(0)))
 assert(bounds('PARDischargeBarb').containsPoint(path('PARDischargeLoop').getPoint(0)))
 assert(bounds('PortSumpLining').intersectsBox(bounds('RonVikWallPlate')))
 assert(path('PARDischargeLoop').getPoint(1).z<-.2 && !boat.getObjectByName('SumpOutlet'))
 const head=bounds('RonVikHead'),bowl=bounds('RonVikBowl')
 assert(Math.abs(head.max.y-bowl.min.y-5.375*.0254)<1e-5)
 assert(bowl.min.y>bounds('SumpMountPlywood').max.y && bowl.max.y<head.min.y && bowl.max.z<tub.min.z)
 console.log('Verified sump connections, switch lead, discharge bend and vertical Ron-Vik clearance')
}

{
 boat.updateMatrixWorld(true)
 const lift= openings.filter(a=>a.side&&!a.inner)
 assert.equal(lift.length,6)
 const ray=(x,z)=>new Raycaster(new Vector3(x,.48,z),new Vector3(0,-1,0))
 for(const a of lift.filter(a=>a.lid)){
  const b=new Box3().setFromObject(a.g.getObjectByName(a.g.name+'Panel'),true)
  assert.equal(a.flange.parent,a.g)
  assert.equal(scene.getObjectByName(a.flange.name).parent.name,a.g.name)
  const trim=a.flange.getObjectByName(a.g.name+'Trim')
  const fixed=new Box3().setFromObject(a.rebate,true)
  const lip=new Box3().setFromObject(trim,true)
  assert(Math.abs(lip.min.y-fixed.max.y)<1e-6 && lip.min.x<b.min.x && lip.max.x>b.max.x)
  for(const t of [.5,1,0]){
   a.pose(t);a.g.updateMatrixWorld(true)
   assert(Math.abs(new Box3().setFromObject(trim,true).min.y-fixed.max.y-t*a.amount)<1e-6)
   assert(Math.abs(new Box3().setFromObject(a.rebate,true).max.y-fixed.max.y)<1e-6)
  }
  const p=b.getCenter(new Vector3())
  const deck=boat.getObjectByName(a.side+'SeatDeck')
  const support=boat.getObjectByName(a.g.name+'Bearing')
  assert(support.material.metalness>.5)
  for(const [x,z] of [[p.x,b.min.z+.009],[p.x,b.max.z-.009],[b.min.x+.009,p.z],[b.max.x-.009,p.z]]){
   const contact=ray(x,z).intersectObject(support)[0]
   assert(contact && Math.abs(contact.point.y-b.min.y)<1e-6,a.g.name+' seated on silver flange')
  }
  for(const x of [b.min.x+.03,p.x,b.max.x-.03])for(const z of [b.min.z+.03,p.z,b.max.z-.03]){
   const r=ray(x,z)
   assert(!r.intersectObject(deck).length,a.g.name+' clear opening')
   assert(!r.intersectObject(a.flange).length)
   if(x!==p.x||z!==p.z)assert(r.intersectObject(a.g).length)
   const floor=boat.getObjectByName(a.side+'LockerFloor')
   assert(r.intersectObject(floor).length||a.g.name==='PortAftLid'&&(
    r.intersectObject(boat.getObjectByName('PortBilgeLid')).length||
    r.intersectObject(boat.getObjectByName('PortBilgeLidRebate')).length||
    Math.hypot(x-2.227,z+.5715)<.014),a.g.name+' inside bin')
  }
 }
 const step=boat.getObjectByName('StarboardRaisedFloor')
 assert(ray(3.2,1.18).intersectObject(step).length && !ray(3.2,1.02).intersectObject(step).length)
 for(const x of [2.61,4.17]){
  assert(ray(x,1.06).intersectObject(boat.getObjectByName('StarboardSeatDeck')).length)
  assert(ray(x,1.06).intersectObject(boat.getObjectByName('StarboardLockerFloor')).length)
 }
 console.log('Six removable sets and lids, four clear apertures, covered ends and raised outboard floor verified')
}

{
 const bounds=g=>{g.updateWorldMatrix(true,true);return new Box3().setFromObject(g,true)}
 const lifts=openings.filter(a=>a.side)
 for(const a of lifts)a.pose(1)
 for(const set of lifts.filter(a=>!a.lid)){
  const seats=bounds(set.g)
  assert(seats.max.y<bounds(boat.getObjectByName(set.side+'LockerBase')).min.y)
  for(const a of lifts.filter(a=>a.lid&&a.side===set.side)){
   const lid=bounds(a.g)
   assert(lid.min.y>(a.inner?1.25:1.35) && lid.max.y<seats.min.y-.05)
   if(a.g.name==='PortAftLid'){
    const size=lid.getSize(new Vector3())
    assert(Math.abs(size.x/size.z-1)<.1)
   }
  }
 }
 for(const a of lifts)a.pose(0)
 console.log('Parked cushions clear overhead lockers, lids clear seats and port aft lid is nearly square')
}

{
 boat.updateMatrixWorld(true)
 const lower=boat.getObjectByName('PortBilgeLid'),upper=boat.getObjectByName('PortAftLid')
 const access=openings.find(a=>a.g===lower)
 assert.equal(access.flange.parent,lower)
 assert.equal(scene.getObjectByName('PortBilgeLidFlange').parent.name,lower.name)
 const trim=lower.getObjectByName('PortBilgeLidTrim')
 assert(trim.material.metalness>.5)
 for(const [lid,z] of [[upper,-.564],[lower,-.5715]]){
  assert(Math.abs(lid.userData.fingerHole[2]-z)<1e-6)
 }
 const fixedTop=new Box3().setFromObject(access.rebate,true).max.y
 const lip=new Box3().setFromObject(trim,true)
 assert(Math.abs(lip.min.y-fixedTop)<1e-6)
 // All four corners of the widest outline must pass through the upper opening.
 for(const x of [lip.min.x,lip.max.x])for(const z of [lip.min.z,lip.max.z]){
  const down=new Raycaster(new Vector3(x,.55,z),new Vector3(0,-1,0))
  assert(!down.intersectObject(boat.getObjectByName('PortSeatDeck')).length)
  assert(!down.intersectObject(boat.getObjectByName('PortAftLidRebate')).length)
 }
 for(const t of [0,.3,.5,1,0]){
  access.pose(t);lower.updateMatrixWorld(true)
  assert(Math.abs(new Box3().setFromObject(trim,true).min.y-fixedTop-t*access.amount)<1e-6)
 }
 console.log('Silver floor hatch flange travels with the panel and clears the aft seat opening')
 const ray=new Raycaster(new Vector3(2.204,.51,-.59),new Vector3(0,-1,0))
 for(const name of ['PortSeatDeck','PortLockerFloor','PortSalonSole','PortAftLidFlange','PortBilgeLidRebate'])
  assert(!ray.intersectObject(boat.getObjectByName(name)).length,name)
 for(const lid of [upper,lower])assert(ray.intersectObject(lid).length)
 const web=boat.getObjectByName('DinetteAftWeb')
 const aft=new Raycaster(new Vector3(2.17,-.353,-.505),new Vector3(-1,0,0),0,.21)
 assert(!aft.intersectObject(boat.children[13]).length)
 aft.ray.origin.y+=.044
 assert(aft.intersectObject(web).length)
 assert(boat.getObjectByName('DinetteBilgePump') && boat.getObjectByName('DinetteFloat'))
 console.log('Checked both port dinette lids, sole cutout, bilge hardware and open aft limber passage')
}
{
 const shape=boat.getObjectByName('DinetteTeakEdge').geometry.parameters.shapes
 const edges=shape.curves
 for(let i=0;i<edges.length;i++){
  const a=edges[i],b=edges[(i+1)%edges.length]
  assert(a.getPoint(1).distanceTo(b.getPoint(0))<1e-6)
  assert(a.getTangent(1).dot(b.getTangent(0))>.99999,'Smooth dining table join '+i)
 }
 const sweep=edges.find(c=>c.isCubicBezierCurve)
 assert(sweep.getPoint(0).y<-.26 && sweep.getPoint(.7).y>-.04)
 for(const end of ['Aft','Forward']){
  const foot=boat.getObjectByName('TableFoot'+end).getWorldPosition(new Vector3())
  for(const p of shape.getPoints(96))
   assert(Math.hypot(p.x-foot.x,p.y-foot.z)>.09,'Top plate clearance '+end)
 }
 const rounds=edges.filter(c=>c.isEllipseCurve)
 assert.equal(rounds.length,4)
 const deck=boat.getObjectByName('PortSeatDeck'),lip=boat.getObjectByName('DinetteSupportLip')
 for(const [i,c] of rounds.slice(0,2).entries()){
  const pad=boat.getObjectByName(i?'PortSeat4':'PortSeat1')
  for(let j=1;j<20;j++){
   const p=c.getPoint(j/20)
   const hits=(part,r)=>new Raycaster(new Vector3(c.aX+(p.x-c.aX)*r/c.xRadius,.7,c.aY+(p.y-c.aY)*r/c.yRadius),new Vector3(0,-1,0)).intersectObject(part).length
   assert(hits(lip,.085),'bearing under curved corner')
   assert(!hits(deck,.101)&&hits(deck,.107),'deck radius')
   assert(!hits(pad,.107)&&hits(pad,.115),'pad radius')
  }
 }
 console.log('All eight table joins tangent. Port corner clearances and ledge checked at 38 positions.')
}
{
 // The through hole has to clear the bottom on both faces and the
 // sloped aft end. Check the actual web edges, including the raised side.
 const {x:cx,y:cy}=boat.getObjectByName('AftBilgeLimber').position
 const webPos=boat.getObjectByName('StarboardInnerStringer').geometry.attributes.position
 for(const z of [.3565,.4375]){
  const vertices=Array.from({length:webPos.count},(_,i)=>new Vector3().fromBufferAttribute(webPos,i))
   .filter(v=>Math.abs(v.z-z)<1e-5 && v.x<.271)
  const low=vertices.filter(v=>v.y<cy&&Math.hypot(v.x-cx,v.y-cy)>.033).sort((a,b)=>a.x-b.x)
  const a=low[0],b=low.at(-1)
  const floor=((cy-a.y)*(b.x-a.x)-(cx-a.x)*(b.y-a.y))/a.distanceTo(b)
  const stern=(cx-.205*(.37-cy)-.018)/Math.hypot(1,.205)
  assert(stern>.034 && stern<.0343 && floor>.034 && (z<.4||floor<.0343))
  console.log('Aft limber rim margins (mm)',z,[(stern-.034)*1000,(floor-.034)*1000])
 }
 // Test closed geometry. Exclude transverse frame joints and check the
 // sloping hull separately, since the rectangular envelope includes air.
 const bounds=m=>new Box3().setFromObject(m,true)
 const tri=new Triangle()
 function checkClear(m,box){
  const {index,attributes:{position:p}}=m.geometry
  for(let k=0;k<(index?.count??p.count);k+=3){
   const vertex=(v,j)=>v.fromBufferAttribute(p,index?index.getX(k+j):k+j).applyMatrix4(m.matrixWorld)
   vertex(tri.a,0);vertex(tri.b,1);vertex(tri.c,2)
   if(!box.intersectsTriangle(tri))continue
   // The port and starboard sides of the bore have a 2 mm rim.
   const r=m.geometry.type==='TorusGeometry'?.0341:.0315
   assert(box.min.z>0 && box.min.z<.36 && [tri.a,tri.b,tri.c].every(p=>Math.hypot(p.x-cx,p.y-cy)<r),
    'Stringer interference with '+(m.name||m.parent.name))
  }
 }
 boat.updateMatrixWorld(true)
 const runs=[]
 for(const side of ['Port','Starboard'])for(const pair of ['Inner','Outer']){
  const id=side+pair
  const run=boat.getObjectByName(id+'Stringer'),b=bounds(run)
  const expected=(side==='Port'?-1:1)*(pair==='Inner'?.397:1.017)
  assert(b.min.x<.14 && Math.abs(b.max.x-6.133)<1e-6)
  assert(Math.abs(b.max.z-b.min.z-.081)<1e-6)
  const center=box=>(box.min.z+box.max.z)/2
  assert(Math.abs(center(b)-expected)<1e-6)
  assert(bounds(scene.getObjectByName(run.name)).equals(b))
  const skin=boat.getObjectByName(side+'BottomPaint0')
  const p=run.geometry.attributes.position
  for(let i=0;i<p.count;i++){
   const v=new Vector3().fromBufferAttribute(p,i)
   assert(Math.abs(Math.abs(v.z-expected)-.0405)<1e-6,id+' constant width')
   if(v.y>-.2){
    assert(Math.abs(v.y-b.max.y)<1e-6,id+' unbroken bearing plane')
    continue
   }
   if(v.x<.25||id==='StarboardInner'&&Math.hypot(v.x-cx,v.y-cy)<.033)continue // raked end checked against stern above
   const hit=new Raycaster(v,new Vector3(0,-1,0)).intersectObject(skin)[0]
   assert(hit && hit.distance>.004 && hit.distance<.018,id+' hull fit')
  }
  // Exclude the transom hardware behind the raked ends.
  b.min.x=.22
  runs.push(b.expandByScalar(-.0001))
 }
 for(const layer of boat.children.slice(1))layer.traverse(m=>{
  if(!m.isMesh||m.name.endsWith('Stringer')||m.name.startsWith('BilgeFrame')||m.name==='DinetteAftWeb')return
  const b=bounds(m)
  for(const r of runs)if(r.intersectsBox(b))checkClear(m,r)
 })
 for(const tank of [boat.children[15].children[0],boat.children[24].children[0],...['Port','Starboard'].map(s=>boat.getObjectByName(s+'FuelTank'))]){
  const b=bounds(tank)
  assert(runs.every(r=>!b.intersectsBox(r)),tank.name)
  const gap=Math.min(...runs.map(r=>Math.max(r.min.z-b.max.z,b.min.z-r.max.z,b.min.y-r.max.y)))-.0001
  console.log(tank.name,'minimum clearance (mm)',(gap*1000).toFixed(2))
 }
 console.log('Four continuous 81 mm stringers verified against hull, tanks, bilge fittings, plumbing and wiring')
}

{
 const deck=berthBox('MCCKBlackPlywood')
 const gap=deck.min.x-.205*(.37-deck.min.y)
 assert(gap>.15 && deck.max.x<berthBox('FuelTankPlatform').min.x)
 const pump=berthBox('AftBilgePump')
 assert(pump.max.y<deck.min.y && pump.min.x>.205*(.37-pump.min.y))
 assert(Math.abs(berthBox('AftBilgePickup').min.y-berthBox('AftBilgePad').max.y)<1e-6)
 const view=new Raycaster(new Vector3(.24,.21,.043),new Vector3(0,-1,0))
 assert(!view.intersectObject(scene.getObjectByName('MCCKBlackPlywood')).length)
 assert(view.intersectObject(scene.getObjectByName('AftBilgeCap')).length)
 const {x:cx,y:cy}=boat.getObjectByName('AftBilgeLimber').position
 for(const model of [boat,scene]){
  const web=model.getObjectByName('StarboardInnerStringer')
  const ray=new Raycaster(new Vector3(cx,cy,.31),new Vector3(0,0,1),0,.16)
  assert(!ray.intersectObject(web).length,'through bore')
  ray.ray.origin.y+=.04
  assert(ray.intersectObject(web).length,'intact web above bore')
 }
 const line=boat.getObjectByName('AftBilgeDischarge').geometry.parameters.path
 const outlet=berthBox('AftBilgeOutlet')
 assert(outlet.containsPoint(line.getPoint(1)))
 assert(outlet.max.x<berthBox('OnanDischargePort').min.x)
 assert(berthBox('OnanDischargePort').containsPoint(onanHose.getPoint(1)))
 assert(boat.getObjectByName('AftBilgeDischarge').userData.estimatedAfterLimber)
 // Check the actual surfaces of the drive, powertrain, hull and hoses.
 const samples=line.getSpacedPoints(1100)
 const tri=new Triangle(),closest=new Vector3()
 for(const i of [0,18,21,22,23,37,42,48])boat.children[i].traverse(m=>{
  if(!m.isMesh||m.name==='AftBilgeOutlet')return
  const bounds=new Box3().setFromObject(m,true)
  const near=samples.filter(v=>bounds.distanceToPoint(v)<.018)
  if(!near.length)return
  const p=m.geometry.attributes.position,ix=m.geometry.index
  for(let k=0;k<(ix?.count??p.count);k+=3){
   ;[tri.a,tri.b,tri.c].forEach((v,j)=>v.fromBufferAttribute(p,ix?ix.getX(k+j):k+j).applyMatrix4(m.matrixWorld))
   for(const v of near)assert(tri.closestPointToPoint(v,closest).distanceTo(v)>.016,'Aft discharge vs '+m.name)
  }
 })
 for(const v of line.getSpacedPoints(400)){
  if(v.z>.34&&v.z<.454&&v.y<cy+.06)assert(Math.hypot(v.x-cx,v.y-cy)+.015<.031)
  assert(v.x>.205*(.37-v.y)+.015 && v.y>-.61+.265*v.z/.922+.015)
 }
 console.log('Generator clearance (mm)',Math.round(gap*1000),'and aft discharge through starboard limber to estimated smaller outlet verified')
}
{
 // Test the rounded base footprint against the triangles in the exported deck.
 for(const [side,sign] of [['Port',-1],['Starboard',1]]){
  const margins=[]
  for(let i=0;i<5;i++){
   const id=side+'BowPost'+i+'Base'
   const shoe=scene.getObjectByName(id),deck=scene.getObjectByName(side+(i===4?'PulpitDeck':'SideDeck'))
   const p=shoe.geometry.attributes.position,probe=new Raycaster(new Vector3(),new Vector3(0,-1,0),0,.07)
   let min=1
   for(let k=0;k<p.count;k++){
    const v=new Vector3().fromBufferAttribute(p,k).applyMatrix4(shoe.matrixWorld)
    probe.ray.origin.copy(v).add(new Vector3(0,.03,sign*.012))
    assert(probe.intersectObject(deck).length,id+' outboard deck margin')
    probe.ray.origin.z=v.z
    const hit=probe.intersectObject(deck)[0]
    assert(hit && Math.abs(hit.point.y-v.y)<.012,id+' seating')
    const edge=deck.geometry.attributes.position
    const stride=i===4?4:2
    let j=i===4?2:0
    while(j+stride<edge.count&&edge.getX(j+stride)<v.x)j+=stride
    const u=(v.x-edge.getX(j))/(edge.getX(j+stride)-edge.getX(j))
    min=Math.min(min,sign*(edge.getZ(j)*(1-u)+edge.getZ(j+stride)*u-v.z))
   }
   margins.push((min*1000).toFixed(1))
  }
  console.log(side,'rail base margins in mm',margins)
  for(const [part,offset] of [['WindowFrame',.006],['WindowRetainer',-.006]]){
   const p=boat.getObjectByName(side+part).geometry.attributes.position
   for(let i=0;i<p.count;i+=24)for(let j=i;j<i+6;j++){
    const y=p.getY(j),x=p.getX(j)
    const d=sign*p.getZ(j)-(1.49+.113*(1.96-y)-.074*(x-1.038)/(6.092-1.038))
    assert(Math.abs(d-offset)<.0006,side+part+' flat glazing trim')
   }
  }
 }
}
{
 const silver=boat.getObjectByName('PortWindowFrame').material
 for(const side of ['Port','Starboard']){
  for(const key of ['WindowFrame','WindowRetainer','SillTrim','InnerMullion']){
   const trim=boat.getObjectsByProperty('name',side+key)
   assert.equal(trim.length,key==='InnerMullion'?2:1)
   assert(trim.every(m=>m.material===silver))
  }
 }
 assert.equal(boat.getObjectByName('HeadWindowTrim').material,silver)
 assert.notEqual(boat.getObjectByName('HeadRecessTrim').material,silver)
 console.log('Interior frames and dividers match exterior silver')
}
{
 const sliders=openings.filter(a=>a.aftGlass)
 assert.equal(sliders.length,2)
 for(const a of sliders){
  const s=a.g.name.startsWith('Port')?-1:1
  const blind=openings.find(b=>b.g.name===(s<0?'PortBlind':'StarboardBlind'))
  const probe=new Raycaster(new Vector3(4.57,1.48,s*1.7),new Vector3(0,0,-s),0,.32)
  for(const t of [0,.25,.5,.75,1,0]){
   a.pose(t);a.g.updateMatrixWorld(true)
   assert.equal(!!probe.intersectObject(boat.children[3]).length,t===0)
   assert(sliders.find(b=>b!==a).g.position.length()===0)
   const sash=new Box3().setFromObject(a.g,true)
   for(const f of [0,.5,1,0]){
    blind.pose(f);blind.g.updateMatrixWorld(true)
    assert(!sash.intersectsBox(new Box3().setFromObject(blind.g,true)))
   }
  }
 }
 for(const model of [boat,scene]){
  const web=model.getObjectByName('PortOuterStringer')
  const ray=new Raycaster(new Vector3(2.21,-.29,-.47),new Vector3(0,0,-1),0,.6)
  const hits=ray.intersectObject(web.parent)
  assert.equal(hits[0]?.object.name,web.name,'open bay to port outer stringer')
  assert(!model.getObjectByName('DinetteBilgeFloor'))
  const floorRay=new Raycaster(new Vector3(2.21,-.15,-.8),new Vector3(0,-1,0))
  assert(!floorRay.intersectObject(web.parent).length)
  assert(floorRay.intersectObject(model.getObjectByName('PortBottomPaint0')).length)
 }
 console.log('Independent salon sliders, blind clearance and open port bilge verified')
}
{
 // Test both skins in the exported model, independently of viewer layers.
 const down=new Raycaster(new Vector3(),new Vector3(0,-1,0),0,1.5)
 for(const side of ['Port','Starboard']){
  const skin=groups[0].children.filter(m=>m.name.startsWith(side)&&/(BottomPaint|CreamHull)0$/.test(m.name))
  for(const bank of ['Inner','Outer']){
   const id=side+bank+'Strake',m=scene.getObjectByName(id)
   const p=m.geometry.attributes.position,idx=m.geometry.index
   const point=i=>new Vector3().fromBufferAttribute(p,i).applyMatrix4(m.matrixWorld)
   let deepest=0
   function depth(v){
    down.ray.origin.set(v.x,.65,v.z)
    const hit=down.intersectObjects(skin,false)[0]
    assert(hit,id+' missing hull above '+v.toArray())
    return hit.point.y-v.y
   }
   for(let k=0;k<idx.count;k+=3){
    const center=point(idx.getX(k)).add(point(idx.getX(k+1))).add(point(idx.getX(k+2))).multiplyScalar(1/3)
    const d=depth(center)
    assert(d>=-1e-6,id+' inside hull')
    deepest=Math.max(deepest,d)
   }
   for(let j=11;j<p.count-11;j++){
    const d=depth(point(j))
    assert(d>=-1e-6 && (j%11!==0&&j%11!==10||d<1e-6),id+' edge fit')
   }
   assert(deepest>.019 && deepest<.024)
   console.log(id,'exterior only, depth (mm)',(1000*deepest).toFixed(1))
  }
 }
}
{
 const bounds=m=>new Box3().setFromObject(m,true)
 for(const model of [boat,scene]){
  model.updateMatrixWorld(true)
  for(const side of ['Port','Starboard'])for(const bank of ['Inner','Outer']){
   const id=side+bank,web=model.getObjectByName(id+'CabinWeb'),b=bounds(web)
   const bed=bounds(model.getObjectByName(id+'Stringer'))
   assert(Math.abs(b.min.y-bed.max.y)<1e-6 && Math.abs(b.min.z-bed.min.z)<1e-6 && Math.abs(b.max.z-bed.max.z)<1e-6)
   for(const x of [2.22,2.89,3.88,4.3,4.96,5.52,6.1]){
    const up=new Raycaster(new Vector3(x,.02,(b.min.z+b.max.z)/2),new Vector3(0,1,0))
    const cap=up.intersectObject(web)[0],sole=up.intersectObject((model===boat?boat.children:groups)[7])[0]
    assert(cap&&sole&&Math.abs(cap.distance-sole.distance)<1e-6,id+' sole contact '+x)
   }
   if(model!==boat)continue
   // Compare every nearby triangle to the solid web, including bore walls.
   const shape=web.geometry.parameters.shapes
   const holes=shape.holes.map(h=>h.curves[0])
   const box=b.clone().expandByScalar(-.0001)
   const t=new Triangle()
   for(const layer of model.children.slice(1))layer.traverse(m=>{
    if(!m.isMesh||/Stringer$|CabinWeb$|^BilgeFrame|^DinetteAftWeb/.test(m.name)||!box.intersectsBox(bounds(m)))return
    const {index,attributes:{position:p}}=m.geometry
    for(let k=0;k<(index?.count??p.count);k+=3){
     const v=[t.a,t.b,t.c]
     v.forEach((a,j)=>a.fromBufferAttribute(p,index?index.getX(k+j):k+j).applyMatrix4(m.matrixWorld))
     if(!box.intersectsTriangle(t))continue
     if(id==='PortInner'&&v.every(p=>p.x>=4.05199&&p.x<=4.70601&&p.y>=.03149))continue
     if(holes.some(h=>v.every(p=>Math.hypot(p.x-h.aX,p.y-h.aY)<h.xRadius*.997)))continue
     throw new Error(id+' interference '+(m.name||layer.name)+' '+JSON.stringify(v))
    }
   })
  }
 }
 console.log('Cabin web bearing, service passages and equipment clearance verified')
}
{
 const bounds=m=>new Box3().setFromObject(m,true)
 for(const [i,name,cover] of [[15,'WaterTankPlywood','WaterCover'],[24,'HoldingTankPlywood','HoldingCover']]){
  const tank=bounds(groups[i].children[0]),board=bounds(scene.getObjectByName(name))
  const lid=bounds(scene.getObjectByName(cover).children[0])
  const gap=lid.min.y-tank.max.y
  assert(Math.abs(gap-.0127)<1e-6 && Math.abs(board.max.y-tank.min.y)<1e-6,name+' bearing and clearance')
  assert(board.min.x<tank.min.x && board.max.x>tank.max.x && board.max.z>tank.max.z && board.min.z<tank.min.z)
  assert(bounds(groups[i]).max.y<lid.min.y,name+' cap and straps clear closed cover')
  console.log(name,'tank to hatch (mm)',(gap*1000).toFixed(1))
 }
 assert(Math.abs(bounds(scene.getObjectByName('SumpMountPlywood')).max.y-bounds(scene.getObjectByName('SumpBase')).min.y)<1e-6)
}
{
 const bounds=m=>new Box3().setFromObject(m,true)
 for(const name of ['Water','Sump','Holding']){
  const lid=scene.getObjectByName(name+'Cover')
  const ply=lid.getObjectByName(name+'Plywood'),pile=lid.getObjectByName(name+'Carpet')
  const a=bounds(ply),b=bounds(pile)
  assert(Math.abs(a.max.y-b.min.y)<1e-6 && Math.abs(b.max.y-.0685)<1e-6)
  assert(Math.abs(a.min.y-.0455)<1e-6 && Math.abs(b.max.y-b.min.y-.009)<1e-6)
  for(const axis of ['x','z'])for(const edge of ['min','max'])assert(Math.abs(a[edge][axis]-b[edge][axis])<1e-6)
  assert(ply.material.map && pile.material.map && ply.material.map!==pile.material.map)
  assert(pile.material.normalMap?.image.width===256)
  assert(pile.material.map===scene.getObjectByName('PortSalonSole').material.map)
 }
 console.log('Carpet and wood layers meet on all three salon hatches')
}
{
 const pads=[],surfaces=[]
 scene.traverse(m=>{
  if(!m.isMesh)return
  if(/(Swim|LowerStep|Cap|WindowStep|Locker)GripPad$|^BoardingTread$|^StarboardStepTread$/.test(m.name))pads.push(m)
  if(/^(RakedLanding|PlatformUnderside|SternStep|StarboardBoardingStep|BoardingLanding|.*LockerStep|.*CoamingCap|.*CoamingRoll|.*WindowStep2)/.test(m.name))surfaces.push(m)
 })
 assert.equal(pads.length,13)
 const ray=new Raycaster(new Vector3(),new Vector3(0,-1,0),0,.007)
 for(const pad of pads){
  assert(pad.material.map&&pad.material.normalMap)
  const p=pad.geometry.attributes.position,seen=new Set()
  for(let i=0;i<p.count;i++){
   const v=new Vector3().fromBufferAttribute(p,i).applyMatrix4(pad.matrixWorld)
   const key=[v.x,v.z].join()
   if(seen.has(key))continue
   seen.add(key)
   for(const [dx,dz] of [[0,0],[.006,0],[-.006,0],[0,.006],[0,-.006]]){
    ray.ray.origin.set(v.x+dx,v.y+.003,v.z+dz)
    assert(ray.intersectObjects(surfaces,false).length,pad.name+' margin '+ray.ray.origin.toArray())
   }
   if(pad.name.includes('Swim'))assert(Math.abs(Math.abs(v.z)-.206)>.05)
  }
  console.log(pad.name,'inset verified')
 }
}
{
 const skins=groups[3].children.filter(m=>m.name.endsWith('NonSkid'))
 assert.equal(skins.length,12)
 const ray=new Raycaster(new Vector3(),new Vector3(0,-1,0),0,.01)
 for(const side of ['Port','Starboard']){
  const s=side==='Port'?-1:1
  const pads=['SideDeck','BowFace','BowSlope','Pulpit'].map(k=>scene.getObjectByName(side+k+'NonSkid'))
  for(const [j,pad] of pads.entries()){
   const src=scene.getObjectByName(side+['SideDeck','','BowSlope','PulpitDeck'][j])
   const p=pad.geometry.attributes.position
   assert(p.count>20&&pad.material===scene.getObjectByName('CenterSwimGripPad').material)
   for(let i=0;i<p.count;i++){
    const v=new Vector3().fromBufferAttribute(p,i)
    if(j===3)assert(s*v.z>.075&&v.y>1.26,'Pulpit slot and underside clear')
    if(j===1)assert(s*v.z>.49,'Inset from center roll')
    if(j!==1){
     ray.ray.origin.copy(v).y+=.003
     const hit=ray.intersectObject(src)[0]
     assert(hit&&Math.abs(hit.distance-.00385)<.00002,pad.name+' surface fit '+v.toArray())
    }
   }
  }
  const test=(x,z,pad,expected)=>{
   ray.ray.origin.set(x,2,s*z)
   ray.far=1
   assert.equal(ray.intersectObject(pad).length>0,expected,pad.name+' '+[x,z])
  }
  for(let i=0;i<5;i++){
   const shoe=scene.getObjectByName(side+'BowPost'+i+'Base'),p=shoe.geometry.attributes.position
   for(let j=0;j<p.count;j+=6){
    const v=new Vector3().fromBufferAttribute(p,j).applyMatrix4(shoe.matrixWorld)
    test(v.x,s*v.z,pads[i===4?3:0],true)
   }
  }
  for(const x of [8.32,8.54,8.76,9.02,9.32,9.56,9.67]){
   test(x,.144,pads[3],true)
   test(x,.07,pads[3],false)
  }
  test(4.11,1.58,pads[0],true)
  test(7.5,.7,pads[1],true)
  ray.far=.01
 }
 console.log('Deck non-skid matched to the side decks, bow slopes and pulpit, under rail shoes and clear of roller slot')
}
{
 const surface=name=>scene.getObjectByName(name)
 function mounted(item,pad){
  const center=new Box3().setFromObject(item,true).getCenter(new Vector3())
  const ray=new Raycaster(center.setY(3),new Vector3(0,-1,0))
  assert(ray.intersectObject(pad).length,item.name+' outside '+pad.name)
 }
 for(const side of ['Port','Starboard']){
  const deck=surface(side+'SideDeckNonSkid')
  for(const id of ['AftWindowCleat','SpringCleat','BowCleat','SidelightBase'])
   mounted(surface(side+id),deck)
 }
 mounted(surface('PulpitCleat'),surface('PulpitForwardNonSkid'))
 mounted(surface('WasteDeckFitting'),surface('PortSideDeckNonSkid'))
 mounted(surface('Water_deck_fill'),surface('PortWindowStepGripPad'))
 scene.traverse(m=>{
  if(m.name.startsWith('GrabRailFoot'))mounted(m,surface('ForedeckCenterNonSkid'))
 })
 console.log('Hardware lands on continuous diamond fields')
}
for(const side of ['Port','Starboard']){
 const bottle=railBounds(side+'LubeReservoir'),cap=railBounds(side+'LubeCap')
 assert(bottle.min.y<shelf.min.y && bottle.max.y>shelf.max.y && cap.max.y<board.min.y)
 for(const piece of groups[35].children)
  assert(!new Box3().setFromObject(piece,true).intersectsBox(bottle.clone().expandByScalar(.006)))
 const feed=scene.getObjectByName(side+'LubeFeed'),p=feed.geometry.attributes.position
 const point=i=>new Vector3().fromBufferAttribute(p,i).applyMatrix4(feed.matrixWorld)
 assert(railBounds(side+'LubeOutlet').containsPoint(point(0)))
 assert(railBounds(side+'LubeUnion').containsPoint(point(p.count-1)))
 assert(railBounds(side+'LubeUnion').intersectsBox(railBounds(side+'LubeFlange')))
 const grommet=railBounds(side+'LubeGrommet').getCenter(new Vector3())
 assert(new Raycaster(grommet.clone().add(new Vector3(0,.04,0)),new Vector3(0,-1,0),0,.08).intersectObject(scene.getObjectByName('LockerFloor')).length===0)
 const grip=railBounds(side+'UpperGrabRail')
 assert(grip.max.x-grip.min.x>2)
 for(const i of [0,4])assert(!scene.getObjectByName(side+'UpperRailFoot'+i))
 for(const end of ['Aft','Forward']){
  const tip=railBounds(side+'UpperRailTip'+end).getCenter(new Vector3())
  const inward=new Vector3(0,-.224/.662,side==='Port'?1:-1).normalize()
  const wing=groups[4].children.filter(m=>m.name.startsWith(side+'WingFacet0_'))
  const hit=new Raycaster(tip,inward).intersectObjects(wing)[0]
  assert(hit && Math.abs(hit.distance-.032)<.001)
 }
 for(let i=1;i<=3;i++){
  const foot=railBounds(side+'UpperRailFoot'+i).getCenter(new Vector3())
  assert(Math.abs(Math.abs(foot.z)-(1.584-.224*(foot.y-2.018)/.662))<.006)
 }
}
console.log('Twin shelf openings, lid clearance, feed endpoints, locker penetrations and six wing mounts and four free rail ends checked')
{
 const pad=scene.getObjectByName('HelmSoleNonSkid')
 assert(pad.material===scene.getObjectByName('CenterSwimGripPad').material)
 const floor=railBounds('SalonCeiling'),bounds=railBounds(pad.name)
 assert(Math.abs(bounds.min.y-floor.max.y)<.00001 && Math.abs(bounds.max.y-floor.max.y-.0009)<.00001)
 const covered=(x,z)=>new Raycaster(new Vector3(x,2.03,z),new Vector3(0,-1,0),0,.03).intersectObject(pad).length>0
 for(const [x,z] of [[2.42,-.77],[2.56,-1.035],[2.84,1.18],[3.55,0],[4.2,-1.2],[4.2,.97]])assert(covered(x,z))
 for(const [x,z] of [[2.13,-1.035],[2.36,-.77],[2.5,.2],[3.4,1.07],[4.28,0],[2.086,-1.25],[2.25,-.82],[2.42,-.62]])assert(!covered(x,z))
 for(const side of ['Port','Starboard']){
  const c=railBounds(side+'HelmSeatFoot').getCenter(new Vector3())
  assert(covered(c.x,c.z))
  for(let j=0;j<72;j++){
   const a=Math.PI*j/36,at=r=>covered(c.x+r*Math.cos(a),c.z+r*Math.sin(a))
   assert(at(.139)&&at(.186))
  }
 }
 const shell=scene.getObjectByName('HelmBenchBase'),bench=railBounds(shell.name),tread=railBounds('HelmLandingGripPad')
 assert(shell.isMesh && !scene.getObjectByName('HelmLanding'))
 const frontAt=z=>new Raycaster(new Vector3(2.8,2.17,z),new Vector3(-1,0,0)).intersectObject(shell)[0].point.x
 const edge=frontAt(-1.03)
 assert(frontAt(0)-edge>.16)
 for(const name of ['OuterGrabSocket','InnerGrabSocket'])
  assert(Math.abs(edge-railBounds(name).max.x-.05)<.0001)
 const across=new Raycaster(new Vector3(2.17,2.15,-1.5),new Vector3(0,0,1))
 const hits=across.intersectObject(shell)
 assert(hits.length===2 && hits[0].point.z< -1.30 && hits[1].point.z>1.30)
 assert(Math.abs(tread.min.y-bench.max.y)<1e-5 && bounds.min.x-edge>.044)
 assert(tread.min.x-bench.min.x>.044 && edge-tread.max.x>.044)
 const landing=scene.getObjectByName('HelmLandingGripPad')
 assert(landing.material===pad.material)
 const textured=(x,z)=>new Raycaster(new Vector3(x,2.36,z),new Vector3(0,-1,0),0,.03).intersectObject(landing).length>0
 for(const x of [2.08,2.172,2.25]){
  assert(textured(x,-.66) && textured(x,-1.04) && !textured(x,-.64))
 }
 assert(textured(2.172,-.801) && textured(2.096,-.801) && textured(2.248,-.801))
 console.log('Helm sole finish, ladder landing, seat footprints and console margins verified')
}
{
 const finish=scene.getObjectByName('CenterSwimGripPad').material
 for(const id of ['PortSole','StarboardSole','BoardingSole','BenchSole']){
  const pad=scene.getObjectByName(id+'GripPad'),b=railBounds(pad.name)
  assert(pad.material===finish && Math.abs(b.min.y-.649)<1e-5)
  assert(b.max.x<1.68 && b.min.z> -1.32 && b.max.z<1.32)
 }
 for(const id of ['AftEngine','PortFuel','StarboardFuel']){
  const lid=scene.getObjectByName(id),pad=scene.getObjectByName(id+'NonSkid')
  const b=railBounds(pad.name),face=railBounds(id+'Gelcoat')
  assert(pad.parent===lid && pad.material===finish && Math.abs(b.min.y-face.max.y)<1e-5)
  for(const k of ['x','z'])assert(b.min[k]-face.min[k]>.0399 && face.max[k]-b.max[k]>.0399)
  const pulls=lid.children.filter(m=>m.name.startsWith(id+'Pull'))
  assert.equal(pulls.length,id==='AftEngine'?2:1)
  for(const pull of pulls){
   const c=railBounds(pull.name).getCenter(new Vector3())
   const hit=(dx,dz)=>new Raycaster(new Vector3(c.x+dx,.66,c.z+dz),new Vector3(0,-1,0),0,.012).intersectObject(pad).length
   for(let j=0;j<72;j++)assert(hit(.035*Math.cos(j*Math.PI/36),.035*Math.sin(j*Math.PI/36)))
   assert(hit(-.08,0))
  }
 }
 console.log('Cockpit floor, three animated non-skid panels and four pull footprints verified')
}

// Exterior bands must cover the salon cabinetry on both sides.
for(const [s,side] of [[-1,'Port'],[1,'Starboard']]){
 const band=scene.getObjectByName(side+'SalonBlueBand')
 assert(band,side)
 const shell=band.parent
 for(const [y,name,color] of [[1.61,'WindowBrow',0xf8f5e9],[1.73,'WindowUpperWall',0xf8f5e9],[1.86,'SalonBlueBand',0x85aed3]]){
  for(const x of [2.66,3.25,4.1,4.95,5.47]){
   const ray=new Raycaster(new Vector3(x,y,1.51*s),new Vector3(0,0,-s),0,.15)
   const hit=ray.intersectObject(shell)[0]
   assert.equal(hit?.object.name,side+name,side+' at '+x+', '+y)
   assert.equal(hit.object.material.color.getHex(),color)
  }
 }
}
{
 const recess=scene.getObjectByName('BowHatchRecess')
 let clearance=Infinity
 for(const name of ['BerthLightBase','BerthLightBezel']){
  const mesh=scene.getObjectByName(name),p=mesh.geometry.attributes.position
  for(let i=0;i<p.count;i++){
   const v=new Vector3().fromBufferAttribute(p,i).applyMatrix4(mesh.matrixWorld)
   const hit=new Raycaster(v,new Vector3(0,1,0)).intersectObject(recess)[0]
   assert(hit&&hit.distance>.005,name+' breaks through the foredeck')
   clearance=Math.min(clearance,hit.distance)
  }
 }
 console.log('Minimum vertical berth housing clearance (mm)',clearance*1000)
 const seats=groups[17].children.filter(m=>m.name.startsWith('CockpitSeat'))
 assert.equal(seats.length,8)
 const ray=new Raycaster(new Vector3(),new Vector3(0,-1,0),0,.13)
 function backed(x,z){
  ray.ray.origin.set(x,.7,z)
  assert(ray.intersectObjects(seats).length,'Unbacked cockpit seam '+[x,z])
 }
 for(let i=0;i<=500;i++){
  const u=i/500
  for(const x of [.5955,1.204,1.709])backed(x,2.436*u-1.218)
  for(const z of [-1.218,1.218])backed(.5955+1.1135*u,z)
  backed(1.204+.505*u,0)
 }
 const top=Math.max(...seats.map(m=>new Box3().setFromObject(m,true).max.y))
 for(const id of ['AftEngine','StarboardFuel','PortFuel']){
  const a=openings.find(o=>o.g.name===id)
  for(let i=0;i<=60;i++){
   if(a.pose)a.pose(i/60)
   else a.g.rotation.z=a.amount*i/60
   assert(new Box3().setFromObject(a.g,true).min.y>=top-1e-6,id+' strikes seat')
  }
  if(a.pose)a.pose(0)
  else a.g.rotation.z=0
 }
 console.log('Cockpit seam backing and all three hatch sweeps verified')
}

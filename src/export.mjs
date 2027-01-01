import {boat,prepareLayers,pivot,ladderClip,clips,panelPrinters} from './boat.mjs'
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Box3,Group} from 'three'
import fs from 'node:fs'
import {createCanvas,loadImage} from '@napi-rs/canvas'
// Hide Napi's data() method on both source canvases and the exporter's
// intermediate canvases when it converts the normal-map green channel.
global.OffscreenCanvas=class extends createCanvas(1,1).constructor{
 constructor(w,h){
  super(w,h)
  Object.defineProperty(this,'data',{value:undefined})
 }
}
global.self=globalThis
global.createImageBitmap=async blob=>loadImage(Buffer.from(await blob.arrayBuffer()))
for(const print of panelPrinters)print(new OffscreenCanvas(1,1))
const {categories,names,presetIds}=prepareLayers()
const layers=boat.children.slice()
boat.userData.layerPresets=presetIds
for(const [title,ids] of categories){
 const folder=new Group()
 folder.name=title
 boat.add(folder)
 for(const id of ids){
  const node=layers[id]
  // Keep the animation track bound to the original SwimPivot node.
  const layer=node===pivot?new Group().add(node):node
  layer.name=names[id]
  layer.userData.layerId=id
  folder.add(layer)
 }
}
global.FileReader=class{async readAsArrayBuffer(b){this.result=await b.arrayBuffer();this.onloadend()}}
let data=await new GLTFExporter().parseAsync(boat,{binary:true,animations:[ladderClip,...clips]})
let model=(await new GLTFLoader().parseAsync(data,'')).scene
console.log(new Box3().setFromObject(model),model.children[0].children.map((m,i)=>[i,m.name,m.children.length]))
fs.writeFileSync('../outputs/Santego3067.glb',Buffer.from(data))

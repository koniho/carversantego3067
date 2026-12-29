import {boat,ladderClip,clips,panelPrinters} from './boat.mjs'
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Box3} from 'three'
import fs from 'node:fs'
import {createCanvas,loadImage} from '@napi-rs/canvas'
global.OffscreenCanvas=createCanvas(1,1).constructor
global.self=globalThis
global.createImageBitmap=async blob=>loadImage(Buffer.from(await blob.arrayBuffer()))
for(const print of panelPrinters){
 const canvas=createCanvas(1,1)
 // GLTFExporter treats a .data property as raw pixels. Napi uses a method.
 Object.defineProperty(canvas,'data',{value:undefined})
 print(canvas)
}
global.FileReader=class{async readAsArrayBuffer(b){this.result=await b.arrayBuffer();this.onloadend()}}
let data=await new GLTFExporter().parseAsync(boat,{binary:true,animations:[ladderClip,...clips]})
let model=(await new GLTFLoader().parseAsync(data,'')).scene
console.log(new Box3().setFromObject(model),model.children[0].children.map((m,i)=>[i,m.name,m.children.length]))
fs.writeFileSync('../outputs/Santego3067.glb',Buffer.from(data))

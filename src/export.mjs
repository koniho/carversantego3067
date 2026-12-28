import {boat,ladderClip,clips} from './boat.mjs'
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Box3} from 'three'
import fs from 'node:fs'
global.FileReader=class{async readAsArrayBuffer(b){this.result=await b.arrayBuffer();this.onloadend()}}
let data=await new GLTFExporter().parseAsync(boat,{binary:true,animations:[ladderClip,...clips]})
let model=(await new GLTFLoader().parseAsync(data,'')).scene
console.log(new Box3().setFromObject(model),model.children[0].children.map((m,i)=>[i,m.name,m.children.length]))
fs.writeFileSync('../outputs/Santego3067.glb',Buffer.from(data))

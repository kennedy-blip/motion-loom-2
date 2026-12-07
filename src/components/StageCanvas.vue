<script setup>
import { onMounted,onUnmounted,watch,ref } from 'vue'
import { evaluateLayer } from '../engines/compositionModel'
const props=defineProps({frame:{type:Number,default:0},layers:{type:Array,default:()=>[]},selectedId:{type:String,default:null}})
const emit=defineEmits(['select','move']),canvas=ref(null)
let ctx,raf=0,drag=null
function draw(){if(!ctx)return;const c=canvas.value,w=c.clientWidth,h=c.clientHeight,dpr=Math.min(devicePixelRatio||1,2);if(c.width!==Math.round(w*dpr)||c.height!==Math.round(h*dpr)){c.width=w*dpr;c.height=h*dpr}ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);ctx.fillStyle='#10131e';ctx.fillRect(0,0,w,h);ctx.save();ctx.scale(w/960,h/540);ctx.translate(0,0);for(const layer of props.layers){const l=evaluateLayer(layer,props.frame);ctx.save();ctx.translate(l.x,l.y);ctx.rotate(l.rotation*Math.PI/180);ctx.scale(l.scale,l.scale);ctx.globalAlpha=l.opacity;ctx.fillStyle=l.color;ctx.shadowColor=l.color+'66';ctx.shadowBlur=layer.id===props.selectedId?28:14;if(l.type==='rect'){ctx.beginPath();ctx.roundRect(-48,-38,96,76,14);ctx.fill()}else if(l.type==='star'){ctx.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?23:52;const x=Math.cos(a)*r,y=Math.sin(a)*r;i?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.closePath();ctx.fill()}else{ctx.beginPath();ctx.ellipse(0,0,48,48,0,0,Math.PI*2);ctx.fill()}if(layer.id===props.selectedId){ctx.shadowBlur=0;ctx.strokeStyle='#f8fafc';ctx.lineWidth=1.5;ctx.setLineDash([5,5]);ctx.strokeRect(-62,-62,124,124)}ctx.restore()}ctx.restore();raf=requestAnimationFrame(draw)}
function point(e){const r=canvas.value.getBoundingClientRect();return {x:(e.clientX-r.left)/r.width*960,y:(e.clientY-r.top)/r.height*540}}
function down(e){const p=point(e);for(const layer of [...props.layers].reverse()){const l=evaluateLayer(layer,props.frame);if(Math.hypot(p.x-l.x,p.y-l.y)<70){emit('select',layer.id);drag={id:layer.id,dx:p.x-l.x,dy:p.y-l.y};canvas.value.setPointerCapture(e.pointerId);break}}}
function move(e){if(drag){const p=point(e);emit('move',drag.id,{x:p.x-drag.dx,y:p.y-drag.dy})}}
function up(){drag=null}
function toggleOnion(){}
defineExpose({toggleOnion})
onMounted(()=>{ctx=canvas.value.getContext('2d');draw()});onUnmounted(()=>cancelAnimationFrame(raf));watch(()=>[props.frame,props.layers,props.selectedId],()=>{})
</script>
<template><div class="canvas-frame"><canvas ref="canvas" @pointerdown="down" @pointermove="move" @pointerup="up" @pointercancel="up"></canvas><div class="canvas-crosshair"></div></div></template>
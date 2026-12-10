const vm=require('vm'),fs=require('fs');
const TLd=JSON.parse(fs.readFileSync('timeline.json'));
const ctx=vm.createContext({TL:TLd,TLINES:TLd.lines,Math,JSON,Object,Array,String,Number,console,window:{}});
for(const f of ['kit.js','bg.js','bg2.js','bg3.js','bg4.js','bg5.js','bg6.js','bg7.js','helpers.js','shots.js','shots2.js','shots3.js'])vm.runInContext(fs.readFileSync(f,'utf8').replace(/^const /gm,'var ').replace(/^let /gm,'var ').replace(/^function (\w+)/gm,'var $1 = function $1'),ctx);
const ev={fall:new Set(),land:new Set(),pop:new Set(),spark:new Set(),cut:[],shake:new Set(),flash:new Set(),hit:new Set(),beam:new Set()};
let cur=0;
const wrap=(name,fn)=>{const o=ctx[name];ctx[name]=function(...a){fn(a);return o.apply(this,a)}};
wrap('fallingBill',a=>{const ts=a[1],d=a[7]??1;if(cur>=ts&&cur<ts+0.04)ev.fall.add(+ts.toFixed(2));if(cur>=ts+d-0.02&&cur<ts+d+0.02)ev.land.add(+(ts+d).toFixed(2))});
wrap('thwip',a=>{const ts=a[3];if(cur>=ts&&cur<ts+0.04)ev.land.add(+ts.toFixed(2))});
wrap('sparkle',a=>{const ts=a[3];if(cur>=ts&&cur<ts+0.04)ev.spark.add(+ts.toFixed(2))});
const popKey={};wrap('popText',a=>{const p=a[3],k=a[2];if(p>0&&p<0.12&&!popKey[k+Math.round(cur)]){popKey[k+Math.round(cur)]=1;ev.pop.add(+cur.toFixed(2))}});
wrap('impact',a=>{const ts=a[3];if(cur>=ts&&cur<ts+0.04)ev.hit.add(+ts.toFixed(2))});
wrap('beam',a=>{if(!ev._lb||cur-ev._lb>1.5){ev.beam.add(+cur.toFixed(2))}ev._lb=cur});
const SH=ctx.SH;
for(let i=1;i<SH.length;i++)ev.cut.push(+SH[i].a.toFixed(2));
let last=0;
for(let f=0;f<TLd.T*30;f++){const t=f/30;cur=t;let k=0;for(let i=0;i<SH.length;i++)if(SH[i].a<=t)k=i;const r=SH[k].fn(t,t-SH[k].a)||{};if(r.shake&&t-last>0.5){ev.shake.add(+t.toFixed(2));last=t}if(r.flash)ev.flash.add(+t.toFixed(2))}
delete ev._lb;const out={};for(const k in ev)out[k]=[...ev[k]].sort((a,b)=>a-b);
fs.writeFileSync('events.json',JSON.stringify(out));for(const k in out)console.log(k,out[k].length);

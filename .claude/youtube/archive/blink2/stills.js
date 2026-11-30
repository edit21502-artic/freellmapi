const { chromium } = require("playwright"); const fs=require("fs"),path=require("path");
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});const errs=[];p.on("pageerror",e=>errs.push(e.message));
await p.route("http://local.test/**",(r)=>{const f=path.join(__dirname,decodeURIComponent(new URL(r.request().url()).pathname));r.fulfill({status:200,body:fs.readFileSync(f),contentType:f.endsWith(".html")?"text/html":"text/javascript"})});
await p.goto("http://local.test/index.html");await p.evaluate(()=>document.fonts.ready);
const ts=process.argv[2]==="shots"?await p.evaluate(()=>SH.map((s,i)=>{const e=i+1<SH.length?SH[i+1].a:TL.T;return +(s.a+(e-s.a)*0.6).toFixed(2)})):process.argv[2].split(",").map(Number);
fs.mkdirSync("st",{recursive:true});
for(let i=0;i<ts.length;i++){await p.evaluate(t=>renderAt(t),ts[i]);await p.screenshot({path:`st/${String(i).padStart(3,"0")}.jpg`,type:"jpeg",quality:70});}
fs.writeFileSync("st/times.json",JSON.stringify(ts));
if(errs.length)console.log(errs.slice(0,5));await b.close();})();

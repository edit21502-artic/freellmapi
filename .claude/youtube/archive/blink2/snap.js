// node snap.js out_prefix t "expr1|||expr2..."
const { chromium } = require("playwright"); const fs=require("fs"),path=require("path");
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});const errs=[];p.on("pageerror",e=>errs.push(e.message));
await p.route("http://local.test/**",(r)=>{const f=path.join(__dirname,decodeURIComponent(new URL(r.request().url()).pathname));r.fulfill({status:200,body:fs.readFileSync(f),contentType:f.endsWith(".html")?"text/html":"text/javascript"})});
await p.goto("http://local.test/test.html");await p.evaluate(()=>document.fonts.ready);
const ex=process.argv[4].split("|||");const t=+process.argv[3];
for(let i=0;i<ex.length;i++){try{await p.evaluate(([e,t])=>show(e,t),[ex[i],t]);}catch(e){console.log("ERR",i,e.message.slice(0,300));}
await p.screenshot({path:`${process.argv[2]}_${i}.jpg`,type:"jpeg",quality:80});}
if(errs.length)console.log(errs.slice(0,3));await b.close();})();

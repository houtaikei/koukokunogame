// Usage: node tools/smoke.mjs [game]  — auto-plays by tapping groups until level 3, under 4x CPU throttle
import{createRequire}from'module';const{chromium}=createRequire(import.meta.url)('playwright');import{resolve}from'path';
const b=await chromium.launch(),p=await b.newPage({viewport:{width:360,height:640}});
const s=await p.context().newCDPSession(p);await s.send('Emulation.setCPUThrottlingRate',{rate:4});
await p.goto('file://'+resolve(`games/${process.argv[2]||'rubble'}/index.html`));
const t0=Date.now();
while(Date.now()-t0<120e3){
 const st=await p.evaluate(()=>{for(let y=ROWS-1;y>=0;y--)for(let i=0;i<COLS;i++)if(at(i,y)>=0&&(group(i,y).length>1||!anyPair()))return{level,t:[i*C+20,y*C+20]};return{level}});
 if(st.level>=3)break;if(st.t)await p.evaluate(([a,c])=>tap(a,c),st.t);await p.waitForTimeout(400)}
const lv=await p.evaluate(()=>level);console.log('reached level',lv,'in',(Date.now()-t0)/1e3,'s');await b.close();process.exit(lv>=3?0:1)

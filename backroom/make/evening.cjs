// node evening.cjs hands seed [shots.json]: plays the page by itself, without drawing, as fast as the computer can, and looks for errors and for chips that do not add up.
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');
const root=process.env.ROOT||path.join(__dirname,'..','..','out','backroom'),types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.css':'text/css','.mp3':'audio/mpeg','.wav':'audio/wav','.woff2':'font/woff2'};
const HANDS=+process.argv[2]||10,SEED=+process.argv[3]||1,LIMIT=+(process.env.LIMIT||50);
const srv=http.createServer((q,a)=>{const p=path.join(root,decodeURIComponent(q.url.split('?')[0]));fs.readFile(p,(e,d)=>{if(e){a.writeHead(404);a.end();return}a.writeHead(200,{'content-type':types[path.extname(p)]||'application/octet-stream','content-length':d.length});a.end(d)})}).listen(0,async()=>{
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']});const pg=await b.newPage({viewport:{width:+(process.env.W||640),height:+(process.env.H||360)}});
 pg.on('console',m=>{if(!/GPU stall|GL Driver|AudioContext/.test(m.text()))console.log('>',m.text().slice(0,700))});pg.on('pageerror',e=>console.log('ERR',(e.stack||e.message).slice(0,900)));
 await pg.route(/^https?:\/\/(?!127\.0\.0\.1)/,r=>r.abort());
 await pg.addInitScript(s=>{let a=s*7919>>>0;const R=()=>{a=a+0x6D2B79F5>>>0;let t=Math.imul(a^a>>>15,a|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296};Math.random=R},SEED);
 await pg.goto('http://127.0.0.1:'+srv.address().port+'/index.html?test=1'+(process.env.BRAIN?'&brain=1':''));await pg.waitForFunction('window.ready||!document.getElementById("trouble").hidden',null,{timeout:60000}).catch(()=>console.log('not ready'));
 const r=await pg.evaluate(async([HANDS,LIMIT,BRAIN])=>{
  const R=window.room,{game,hud,clock}=R,out={hands:[],lines:{},wrong:0,evenings:0,slow:0,worst:0,note:0,maxStep:0};R.sit(null);const t0=performance.now();let v=0,n=0,start=0,lastHand=0,moves=0;const all=()=>{const T=game.T,P=R.play;return P.stacks.me.sum+P.stacks.she.sum+P.bets.me.sum+P.bets.she.sum+P.heap.sum};
  let cur=null;while(out.hands.length<HANDS&&performance.now()-t0<LIMIT*1000){
   const a=performance.now();R.step(1/30);const d=performance.now()-a;out.worst=Math.max(out.worst,d);out.slow+=d;n++;v+=1/30;for(let i=0;i<12;i++)await 0;if(BRAIN)await new Promise(r=>{const c=new MessageChannel();c.port1.onmessage=r;c.port2.postMessage(0)});
   if(!document.getElementById('trouble').hidden){out.trouble=document.getElementById('trouble').textContent;break}
   if(hud.pick&&clock.now>start){start=clock.now+.6;moves++;const T=game.T,L=Table.legal(T);let c;if(Math.random()<.6){const o=Coach.advise(T,0,false).best;c=[o.a,o.to]}else{const x=Math.random();c=x<.12&&!L.check?['fold',0]:x<.62?[L.check?'check':'call',0]:L.raise?['raise',Table.fit(T,L.min+(L.max-L.min)*Math.random()**3)]:[L.check?'check':'call',0]}
     if(all()!==400)out.bad=(out.bad||'')+` H${T.hand}:${all()}`;document.getElementById(c[0]==='fold'?'fold':c[0]==='raise'?'raise':'call');hud.pick.done(c[0],c[1]);}
   if(hud.go&&clock.now>start){start=clock.now+.3;const T=game.T,s=game.stats;out.hands.push([T.hand,+(clock.now-lastHand).toFixed(1),T.result.show?'show':'fold',T.seats[0].stack]);out.res=out.res||[];if(out.res.length<14)out.res.push([document.querySelector('#res h2').textContent,document.getElementById('why').textContent,document.getElementById('coach').textContent]);lastHand=clock.now;if(T.end)out.evenings++;if(all()!==400)out.bad=(out.bad||'')+` E${T.hand}:${all()}`;hud.go()}
  }
  out.said=R.voice.said.length;R.voice.said.forEach(x=>out.lines[x]=(out.lines[x]||0)+1);out.wrong=game.wrong||0;out.brain=!!(game.brain&&game.brain.w);out.steps=n;out.ms=+(out.slow/n).toFixed(3);out.worst=+out.worst.toFixed(1);out.virtual=+v.toFixed(0);out.moves=moves;delete out.slow;return out;
 },[HANDS,LIMIT,!!process.env.BRAIN]);
 const L=r.lines;delete r.lines;const res=r.res;delete r.res;const h=r.hands;delete r.hands;console.log(JSON.stringify(r));console.log('hands',h.length,h.map(x=>x.join('/')).join(' '));if(process.env.TALK){console.log('lines',Object.keys(L).length,JSON.stringify(L));res.forEach(x=>console.log(' *',x.join(' | ')))}
 await b.close();srv.close()});

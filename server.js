const http=require('http'),fs=require('fs'),path=require('path');
const {WebSocketServer}=require('ws');
const PORT=process.env.PORT||3000,MAX=10;
const MIME={'.html':'text/html; charset=utf-8','.webmanifest':'application/manifest+json','.js':'text/javascript','.png':'image/png'};
const FILES={'/':'index.html','/manifest.webmanifest':'manifest.webmanifest','/sw.js':'sw.js','/icon-192.png':'icon-192.png','/icon-512.png':'icon-512.png'};
const server=http.createServer((req,res)=>{const u=req.url.split('?')[0];if(u==='/healthz'){res.end('ok');return}const f=FILES[u];if(!f){res.writeHead(404);res.end('Not found');return}
  try{res.writeHead(200,{'Content-Type':MIME[path.extname(f)]||'application/octet-stream','Cache-Control':'no-cache'});res.end(fs.readFileSync(path.join(__dirname,'public',f)))}catch(e){res.writeHead(500);res.end('error')}});
const wss=new WebSocketServer({server,maxPayload:16*1024});
const rooms=new Map();let n=0;
wss.on('connection',(ws,req)=>{
  const code=(new URL(req.url,'http://x').searchParams.get('room')||'PARTY').slice(0,8).toUpperCase();
  if(!rooms.has(code))rooms.set(code,{set:new Set(),eaten:new Map()});
  const R=rooms.get(code),room=R.set;
  if(room.size>=MAX){ws.send(JSON.stringify({k:'full'}));ws.close();return}
  ws.id='p'+(++n);ws.pres=null;
  ws.send(JSON.stringify({k:'ok'}));
  const now=Date.now(),a=[];for(const [i,t] of R.eaten){if(now-t>60000)R.eaten.delete(i);else a.push([i,now-t])}
  ws.send(JSON.stringify({k:'s',a}));
  for(const o of room)if(o.pres&&o.readyState===1)ws.send(JSON.stringify({k:'p',id:o.id,p:o.pres}));
  room.add(ws);
  const others=o=>{for(const c of room)if(c!==ws&&c.readyState===1)c.send(o)};
  ws.on('message',d=>{let m;try{m=JSON.parse(d)}catch(e){return}
    if(m.k==='p'){ws.pres=m.p;others(JSON.stringify({k:'p',id:ws.id,p:m.p}))}
    else if(m.k==='e'){if(m.t==='eat'&&m.d&&typeof m.d.i==='number')R.eaten.set(m.d.i,Date.now());others(JSON.stringify({k:'e',id:ws.id,t:m.t,d:m.d}))}});
  ws.on('close',()=>{room.delete(ws);others(JSON.stringify({k:'l',id:ws.id}));if(!room.size)rooms.delete(code)});
});
server.listen(PORT,()=>console.log('Greedy Snakes v2 on http://localhost:'+PORT));

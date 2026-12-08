'use strict';
const http=require('node:http');
const {readFileSync}=require('node:fs');
const {join}=require('node:path');
const health=require('./prover-health.cjs').createHealth();
const html=readFileSync(join(__dirname,'index.html'));
const port=Number(process.env.PORT||8080);
if(!Number.isInteger(port)||port<1||port>65535)throw Error('Invalid PORT');
const server=http.createServer(async(req,res)=>{
 const path=(req.url||'/').split('?')[0];
 res.setHeader('X-Content-Type-Options','nosniff');
 res.setHeader('Referrer-Policy','no-referrer');
 res.setHeader('X-Frame-Options','DENY');
 res.setHeader('Cache-Control','no-store');
 res.setHeader('Content-Security-Policy',"default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: 'self'; connect-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'");
 if(!['GET','HEAD'].includes(req.method)){res.writeHead(405,{'Allow':'GET, HEAD'});return res.end();}
 if(path==='/api/prover-health'){
  if(req.method==='HEAD'){res.writeHead(200,{'Content-Type':'application/json; charset=utf-8'});return res.end();}
  try{const result=await health();res.writeHead(200,{'Content-Type':'application/json; charset=utf-8'});return res.end(JSON.stringify(result));}catch{res.writeHead(503,{'Content-Type':'application/json; charset=utf-8'});return res.end('{"error":"health unavailable"}');}
 }
 if(path==='/healthz'){res.writeHead(200,{'Content-Type':'application/json; charset=utf-8'});return res.end(req.method==='HEAD'?undefined:JSON.stringify({status:'ok',mode:'research-preview'}));}
 if(path==='/'||path==='/index.html'){res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Content-Length':html.length});return res.end(req.method==='HEAD'?undefined:html);}
 res.writeHead(404,{'Content-Type':'text/plain; charset=utf-8'});res.end(req.method==='HEAD'?undefined:'Not found');
});
server.requestTimeout=10000;server.headersTimeout=10000;
server.listen(port,'0.0.0.0',()=>console.log('LeanChain research preview listening on '+port));
process.on('SIGTERM',()=>server.close(()=>process.exit(0)));

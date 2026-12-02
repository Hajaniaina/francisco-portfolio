// Optional, dependency-free Node.js contact proxy. Keys remain server-side.
const http = require('node:http');
const { URL } = require('node:url');
const key = process.env.CONTACT_WEB3FORMS_ACCESS_KEY;
const origin = process.env.CONTACT_ALLOWED_ORIGIN;
const port = Number(process.env.CONTACT_PORT || 8787);
if (!key || !origin) {
  console.error('Set CONTACT_WEB3FORMS_ACCESS_KEY and CONTACT_ALLOWED_ORIGIN on the server.');
  process.exit(1);
}
if (!['https:','http:'].includes(new URL(origin).protocol) || new URL(origin).origin !== origin) throw new Error('CONTACT_ALLOWED_ORIGIN must be an exact origin, without a path or trailing slash.');
const limits = new Map();
const cleanup = setInterval(()=>{for(const [ip,v] of limits)if(v.until<Date.now())limits.delete(ip)},60_000);cleanup.unref();
function json(res,status,body){res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(JSON.stringify(body));}
function rateOK(ip){let item=limits.get(ip);if(!item||item.until<Date.now()){item={count:0,until:Date.now()+600_000};limits.set(ip,item)}item.count++;return item.count<=5;}
function validString(s,max){return typeof s==='string'&&s.trim().length>0&&s.length<=max;}
const server=http.createServer(async(req,res)=>{
 if(req.url==='/health'&&req.method==='GET')return json(res,200,{status:'ok'});
 if(req.url!=='/api/contact')return json(res,404,{success:false});
 if(req.headers.origin!==origin)return json(res,403,{success:false});
 res.setHeader('Access-Control-Allow-Origin',origin);res.setHeader('Vary','Origin');res.setHeader('Access-Control-Allow-Methods','POST, OPTIONS');res.setHeader('Access-Control-Allow-Headers','Content-Type');
 if(req.method==='OPTIONS'){res.writeHead(204);return res.end();}
 if(req.method!=='POST')return json(res,405,{success:false});
 if(!/^application\/json(?:\s*;|$)/i.test(req.headers['content-type']||''))return json(res,415,{success:false});
 if(!rateOK(req.socket.remoteAddress||'unknown'))return json(res,429,{success:false});
 // Limit actual bytes, even if Content-Length is absent or inaccurate.
 const chunks=[];let length=0;let tooLarge=false;
 try{for await(const chunk of req){length+=chunk.length;if(length>8192){tooLarge=true;continue;}chunks.push(chunk);}}catch{return;}
 if(tooLarge){if(!res.destroyed)json(res,413,{success:false});return;}
 let data;try{data=JSON.parse(Buffer.concat(chunks).toString('utf8'))}catch{return json(res,400,{success:false});}
 if(!data||typeof data!=='object'||data.website||!validString(data.name,120)||!validString(data.email,254)||!validString(data.subject,120)||!validString(data.message,1800)||!/^\S+@[^\s@]+\.[^\s@]+$/.test(data.email)||/\r|\n/.test(data.subject))return json(res,400,{success:false});
 try{
  const upstream=await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({access_key:key,name:data.name.trim(),email:data.email.trim(),subject:data.subject.trim(),message:data.message.trim()}),signal:AbortSignal.timeout(10000)});
  const result=await upstream.json();if(!upstream.ok||result.success!==true)return json(res,502,{success:false});return json(res,200,{success:true});
 }catch{return json(res,502,{success:false});}
});
server.requestTimeout=20_000;server.headersTimeout=10_000;server.listen(port,process.env.CONTACT_BIND_HOST||'127.0.0.1',()=>console.log(`Contact proxy listening on port ${port}`));

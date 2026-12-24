// Mete los archivos de ../levantamiento en un solo Worker que los sirve tal cual.
import{readdirSync,readFileSync,mkdirSync,writeFileSync}from'node:fs';
import{createHash}from'node:crypto';
const raiz=new URL('../levantamiento/',import.meta.url),A={};
const TIPO={html:'text/html; charset=utf-8',js:'text/javascript; charset=utf-8',webmanifest:'application/manifest+json; charset=utf-8',txt:'text/plain; charset=utf-8',png:'image/png',woff2:'font/woff2'};
(function ver(d){for(const e of readdirSync(new URL(d,raiz),{withFileTypes:true})){const r=d+e.name;if(e.isDirectory()){ver(r+'/');continue}
 const b=readFileSync(new URL(r,raiz)),x=e.name.split('.').pop(),t=TIPO[x];if(!t)throw Error('Tipo de archivo sin definir: '+r);
 const bin=x==='png'||x==='woff2';A['/'+r.replace(/^\.\//,'')]={t,bin,e:'"'+createHash('sha256').update(b).digest('hex').slice(0,20)+'"',c:b.toString(bin?'base64':'utf8')}}})('./');
mkdirSync(new URL('salida/',import.meta.url),{recursive:true});
writeFileSync(new URL('salida/worker.js',import.meta.url),`const A=${JSON.stringify(A)};
export default{fetch(q){
 if(q.method!=='GET'&&q.method!=='HEAD')return new Response('Método no permitido',{status:405,headers:{allow:'GET, HEAD'}});
 const p=new URL(q.url).pathname,k=p==='/'?'/index.html':p,a=Object.hasOwn(A,k)?A[k]:null;if(!a)return new Response('No encontrado',{status:404});
 const h={'content-type':a.t,etag:a.e,'cache-control':'no-cache','x-content-type-options':'nosniff','referrer-policy':'no-referrer'};
 if((q.headers.get('if-none-match')||'').replace('W/','')===a.e)return new Response(null,{status:304,headers:h});
 return new Response(q.method==='HEAD'?null:a.bin?Uint8Array.from(atob(a.c),c=>c.charCodeAt(0)):a.c,{headers:h})}};
`);

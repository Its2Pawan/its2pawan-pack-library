// Smoke test: start the built Next server, check key routes + SEO + sitemap.
import {spawn} from 'child_process';
const PORT=8793,BASE=`http://127.0.0.1:${PORT}`;
const server=spawn('npx',['next','start','-p',String(PORT)],{stdio:'pipe',detached:true});
const wait=ms=>new Promise(r=>setTimeout(r,ms));
let fail=0;
const check=(name,ok)=>{console.log((ok?'PASS':'FAIL')+' '+name);if(!ok)fail++;};
try{
 for(let i=0;i<40;i++){try{const r=await fetch(BASE+'/');if(r.ok)break;}catch{}await wait(500);}
 const home=await (await fetch(BASE+'/')).text();
 check('home 200 + title',home.includes('Editing Pack'));
 check('home notch navbar + menu',home.includes('notchnav')&&home.includes('burger'));
 check('home meta description',home.includes('name="description"'));
 const cat=await (await fetch(BASE+'/thumbnail/minecraft/background/')).text();
 check('category page own title',cat.includes('Minecraft Background — Thumbnail Pack Free Download | Assets Library'));
 check('category canonical+OG+JSON-LD',cat.includes('rel="canonical"')&&cat.includes('og:title')&&cat.includes('CollectionPage'));
 const ed=await (await fetch(BASE+'/editing/free-fire/gif/')).text();
 check('editing gif page',ed.includes('Free Fire Gif'));
 const sm=await (await fetch(BASE+'/sitemap.xml')).text();
 check('sitemap urls+images',(sm.match(/<loc>/g)||[]).length>=1750&&sm.includes('<image:image>'));
 const rb=await (await fetch(BASE+'/robots.txt')).text();
 check('robots sitemap line',rb.includes('sitemap.xml'));
 const cj=await (await fetch(BASE+'/catalog.json')).json();
 check('catalog.json assets',cj.count>=1);
 check('no copy path, direct download only',home.includes('Direct Download')&&!home.includes('Copy path'));
 const dl=await fetch(BASE+'/download/library/thumbnail/minecraft/icon/wellasmp-server-icon.png');
 check('direct download attachment',dl.ok&&(dl.headers.get('content-disposition')||'').includes('attachment'));
}catch(e){console.error(e);fail++;}
try{process.kill(-server.pid,'SIGTERM');}catch{server.kill('SIGTERM');}
console.log(fail?`\n${fail} FAILED`:'\nALL TESTS PASS');
process.exit(fail?1:0);

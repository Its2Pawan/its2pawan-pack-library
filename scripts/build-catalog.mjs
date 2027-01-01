import {readdirSync,statSync,writeFileSync,existsSync} from 'fs';
import {join,relative,extname} from 'path';
const root=new URL('..',import.meta.url).pathname;
const lib=join(root,'library');
const media=new Set(['.png','.jpg','.jpeg','.webp','.gif','.svg','.mp4','.webm','.mov','.mp3','.wav','.ogg','.ttf','.otf','.woff2','.psd','.ai','.zip']);
const items=[];
function walk(dir){for(const e of readdirSync(dir,{withFileTypes:true})){const p=join(dir,e.name);
 if(e.isDirectory())walk(p);
 else if(media.has(extname(e.name).toLowerCase())){
  const rel=relative(root,p).split('\\').join('/');
  const parts=rel.split('/'); // library,type,game,category,file...
  items.push({name:e.name,path:rel,type:parts[1],game:parts[2],category:parts[3],
   ext:extname(e.name).slice(1).toLowerCase(),size:statSync(p).size});
 }}}
if(existsSync(lib))walk(lib);
items.sort((a,b)=>a.path.localeCompare(b.path));
const catalog={generatedAt:new Date().toISOString(),repo:'Its2Pawan/its2pawan-pack-library',branch:'main',count:items.length,items};
writeFileSync(join(root,'src/catalog.json'),JSON.stringify(catalog,null,2)+'\n');
console.log('catalog:',items.length,'assets');

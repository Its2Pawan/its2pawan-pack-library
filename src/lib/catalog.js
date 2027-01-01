import {readdirSync,statSync,existsSync} from 'fs';
import {join,relative,extname} from 'path';
const MEDIA=new Set(['.png','.jpg','.jpeg','.webp','.gif','.svg','.mp4','.webm','.mov','.mp3','.wav','.ogg','.ttf','.otf','.woff2','.psd','.ai','.zip']);
export function getCatalog(){
 const root=process.cwd(),lib=join(root,'library'),items=[];
 function walk(dir){for(const e of readdirSync(dir,{withFileTypes:true})){const p=join(dir,e.name);
  if(e.isDirectory())walk(p);
  else if(MEDIA.has(extname(e.name).toLowerCase())){
   const rel=relative(root,p).split('\\').join('/'),parts=rel.split('/');
   items.push({name:e.name,path:rel,type:parts[1],game:parts[2],category:parts[3],
    ext:extname(e.name).slice(1).toLowerCase(),size:statSync(p).size});
  }}}
 if(existsSync(lib))walk(lib);
 return items.sort((a,b)=>a.path.localeCompare(b.path));
}
export const rawUrl=p=>`https://raw.githubusercontent.com/Its2Pawan/its2pawan-pack-library/main/${p.split('/').map(encodeURIComponent).join('/')}`;

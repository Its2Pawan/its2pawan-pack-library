// Direct download: streams the file with attachment header,
// so the browser saves it instead of opening a preview tab.
import {readFile} from 'fs/promises';
import {join} from 'path';
const TYPES={png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',webp:'image/webp',gif:'image/gif',svg:'image/svg+xml',mp4:'video/mp4',webm:'video/webm',mov:'video/quicktime',mp3:'audio/mpeg',wav:'audio/wav',ogg:'audio/ogg',zip:'application/zip',psd:'application/octet-stream'};
export async function GET(req,{params}){
 const {path}=await params;
 const rel=path.join('/');
 if(!rel.startsWith('library/')||rel.includes('..'))return new Response('Not found',{status:404});
 const name=rel.split('/').pop(),ext=name.split('.').pop().toLowerCase();
 const headers={'Content-Type':TYPES[ext]||'application/octet-stream',
  'Content-Disposition':`attachment; filename="${name}"`,'Cache-Control':'public, max-age=3600'};
 try{const data=await readFile(join(process.cwd(),rel));return new Response(data,{headers});}catch{}
 const url=`https://raw.githubusercontent.com/Its2Pawan/its2pawan-pack-library/main/${rel.split('/').map(encodeURIComponent).join('/')}`;
 const upstream=await fetch(url);
 if(!upstream.ok)return new Response('Not found',{status:404});
 return new Response(upstream.body,{headers});
}

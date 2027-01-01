import catalog from '../catalog.json';
import {readdirSync,statSync,existsSync} from 'fs';
import {join,relative,extname} from 'path';
const MEDIA=new Set(['.png','.jpg','.jpeg','.webp','.gif','.svg','.mp4','.webm','.mov','.mp3','.wav','.ogg','.ttf','.otf','.woff2','.psd','.ai','.zip']);
export function getCatalog(){ return catalog.items; }
export const rawUrl=p=>`https://raw.githubusercontent.com/Its2Pawan/assets-library-packs/main/${p.split('/').map(encodeURIComponent).join('/')}`;

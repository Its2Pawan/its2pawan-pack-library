import tax from '../lib/taxonomy.json';
import {SITE} from '../lib/site';
import {getCatalog} from '../lib/catalog';
const RAW='https://raw.githubusercontent.com/Its2Pawan/its2pawan-pack-library/main/';
export default function sitemap(){
 const items=getCatalog();
 const entries=[{url:`${SITE}/`,changeFrequency:'daily'},
  {url:`${SITE}/about/`,changeFrequency:'monthly'},
  {url:`${SITE}/contributors/`,changeFrequency:'weekly'},
  {url:`${SITE}/upload/`,changeFrequency:'monthly'}];
 for(const type of ['editing','thumbnail']){
  entries.push({url:`${SITE}/${type}/`,changeFrequency:'weekly'});
  for(const game of tax.games){
   entries.push({url:`${SITE}/${type}/${game}/`,changeFrequency:'weekly'});
   for(const cat of tax[type]){
    const imgs=items.filter(i=>i.type===type&&i.game===game&&i.category===cat&&
     ['png','jpg','jpeg','webp','gif'].includes(i.ext)).map(i=>RAW+i.path);
    entries.push({url:`${SITE}/${type}/${game}/${cat}/`,changeFrequency:'weekly',images:imgs});
   }
  }
 }
 // every asset gets its own page + image entry in sitemap.xml
 for(const i of items){
  const slug=i.path.replace(/^library\//,'').replace(/\.[^.]+$/,'');
  entries.push({url:`${SITE}/asset/${slug}/`,changeFrequency:'monthly',
   images:['png','jpg','jpeg','webp','gif'].includes(i.ext)?[RAW+i.path]:[]});
 }
 return entries;
}

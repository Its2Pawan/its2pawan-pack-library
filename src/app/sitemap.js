import tax from '../lib/taxonomy.json';
import {SITE} from '../lib/site';
export default function sitemap(){
 const urls=[`${SITE}/`];
 for(const type of ['editing','thumbnail']){
  urls.push(`${SITE}/${type}/`);
  for(const game of tax.games){
   urls.push(`${SITE}/${type}/${game}/`);
   for(const cat of tax[type])urls.push(`${SITE}/${type}/${game}/${cat}/`);
  }
 }
 return urls.map(url=>({url,changeFrequency:'weekly'}));
}

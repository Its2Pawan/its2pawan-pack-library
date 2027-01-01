import {writeFileSync} from 'fs';
try{
 const r=await fetch('https://raw.githubusercontent.com/Its2Pawan/assets-library-packs/main/catalog.json');
 if(!r.ok) throw new Error(r.status);
 const j=await r.json();
 if(j.items&&j.items.length){writeFileSync(new URL('../src/catalog.json',import.meta.url),JSON.stringify(j,null,2)+'\n');console.log('catalog synced',j.items.length);}
}catch(e){console.log('catalog sync skipped',e.message)}

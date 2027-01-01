import Link from 'next/link';
import {notFound} from 'next/navigation';
import tax from '../../../../lib/taxonomy.json';
import {getCatalog} from '../../../../lib/catalog';
import {SITE,REPO,pretty} from '../../../../lib/site';
import AssetGrid from '../../../../components/AssetGrid';
export const dynamicParams=false;
export function generateStaticParams(){
 return ['editing','thumbnail'].flatMap(type=>tax.games.flatMap(game=>
  tax[type].map(category=>({type,game,category}))));
}
export async function generateMetadata({params}){
 const {type,game,category}=await params;
 const n=getCatalog().filter(i=>i.type===type&&i.game===game&&i.category===category).length;
 const title=`${pretty(game)} ${pretty(category)} — ${pretty(type)} Pack Free Download`;
 const description=`Download free ${pretty(game)} ${pretty(category)} ${type} assets (${n} in library). Image, GIF and video packs for ${pretty(game)} creators. Upload your own ${pretty(category)} pack with a GitHub pull request.`;
 const first=getCatalog().find(i=>i.type===type&&i.game===game&&i.category===category&&['png','jpg','jpeg','webp'].includes(i.ext));
 const og=first?`https://raw.githubusercontent.com/Its2Pawan/its2pawan-pack-library/main/${first.path}`:undefined;
 return {title,description,keywords:[`${game} ${category}`,`${game} ${type} pack`,`free ${category} download`,`${game} gfx`,`${category} png`],
  alternates:{canonical:`/${type}/${game}/${category}/`},robots:{index:true,follow:true},
  openGraph:{title,description,url:`${SITE}/${type}/${game}/${category}/`,type:'website',siteName:'Assets Library',images:og?[og]:[]},
  twitter:{card:'summary_large_image',title,description,images:og?[og]:[]}};
}
export default async function CategoryPage({params}){
 const {type,game,category}=await params;
 if(!tax[type]||!tax.games.includes(game)||!tax[type].includes(category))notFound();
 const list=getCatalog().filter(i=>i.type===type&&i.game===game&&i.category===category);
 const ld={"@context":"https://schema.org","@type":"CollectionPage",
  name:`${pretty(game)} ${pretty(category)} — ${pretty(type)} Pack`,
  url:`${SITE}/${type}/${game}/${category}/`,
  breadcrumb:{"@type":"BreadcrumbList",itemListElement:[
   ["Home","/"],[pretty(type),`/${type}/`],[pretty(game),`/${type}/${game}/`],
   [pretty(category),`/${type}/${game}/${category}/`]].map((c,i)=>(
   {"@type":"ListItem",position:i+1,name:c[0],item:SITE+c[1]}))}};
 return <main>
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(ld)}}/>
 <p className="crumbs"><Link href="/">Home</Link> / <Link href={`/${type}/`}>{pretty(type)}</Link> / <Link href={`/${type}/${game}/`}>{pretty(game)}</Link> / {pretty(category)}</p>
 <h1>{pretty(game)} {pretty(category)}</h1>
 <p className="sub">Free {pretty(game)} {pretty(category)} {type} assets — {list.length} in the library.</p>
 {list.length?<AssetGrid items={list}/>
 :<p className="empty">No {pretty(game)} {pretty(category)} assets yet. Be the first to upload this pack.</p>}
 <section className="contribute"><h2>Upload {pretty(game)} {pretty(category)}</h2>
  <p>Add your file to <code>library/{type}/{game}/{category}/</code> and open a pull request.
  Image, GIF, video, audio, font, PSD and zip allowed, max 50 MB.</p>
  <a className="btn primary" href={`https://github.com/${REPO}/upload/main/library/${type}/${game}/${category}`} target="_blank" rel="noopener">Upload on GitHub</a></section>
 <h2>More {pretty(game)} {pretty(type)} categories</h2>
 <p>{tax[type].filter(c=>c!==category).map(c=><span key={c}><Link href={`/${type}/${game}/${c}/`}>{pretty(c)}</Link>{' · '}</span>)}</p>
 </main>;
}

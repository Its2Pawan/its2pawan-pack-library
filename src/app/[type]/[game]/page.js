import Link from 'next/link';
import {notFound} from 'next/navigation';
import tax from '../../../lib/taxonomy.json';
import {getCatalog} from '../../../lib/catalog';
import {SITE,pretty} from '../../../lib/site';
export const dynamicParams=false;
export function generateStaticParams(){
 return ['editing','thumbnail'].flatMap(type=>tax.games.map(game=>({type,game})));
}
export async function generateMetadata({params}){
 const {type,game}=await params;
 const title=`${pretty(game)} ${pretty(type)} Pack — Free Download`;
 const description=`Free ${pretty(game)} ${type} pack: ${tax[type].map(pretty).join(', ')}. Browse and download ${pretty(game)} ${type} assets, or contribute your own pack via GitHub PR.`;
 return {title,description,keywords:[`${game} ${type} pack`,`free ${game} ${type} download`,`${game} gfx pack`],robots:{index:true,follow:true},alternates:{canonical:`/${type}/${game}/`},
  openGraph:{title,description,url:`${SITE}/${type}/${game}/`},twitter:{card:'summary_large_image',title,description}};
}
export default async function GamePage({params}){
 const {type,game}=await params;if(!tax[type]||!tax.games.includes(game))notFound();
 const items=getCatalog();
 return <main><p className="crumbs"><Link href="/">Home</Link> / <Link href={`/${type}/`}>{pretty(type)}</Link> / {pretty(game)}</p>
 <h1>{pretty(game)} {pretty(type)} Pack</h1><p className="sub">Choose a category.</p>
 <div className="grid">{tax[type].map(c=><Link className="card catcard" key={c} href={`/${type}/${game}/${c}/`}><div className="body">
  <h3>{pretty(game)} {pretty(c)}</h3>
  <p>{items.filter(i=>i.type===type&&i.game===game&&i.category===c).length} assets</p><span className="viewcat">Click to view</span></div></Link>)}</div></main>;
}

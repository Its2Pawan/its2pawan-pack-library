import Link from 'next/link';
import {notFound} from 'next/navigation';
import tax from '../../lib/taxonomy.json';
import {getCatalog} from '../../lib/catalog';
import {SITE,pretty} from '../../lib/site';
export const dynamicParams=false;
export function generateStaticParams(){return ['editing','thumbnail'].map(type=>({type}));}
export async function generateMetadata({params}){
 const {type}=await params,title=`${pretty(type)} Pack — Free Download`;
 const description=`Free ${type} pack library by game: ${tax.games.map(pretty).join(', ')}. Categories: ${tax[type].map(pretty).join(', ')}. Download assets or upload yours with a pull request.`;
 return {title,description,keywords:[`${type} pack`,`free ${type} pack download`,'gfx pack','thumbnail pack'],robots:{index:true,follow:true},alternates:{canonical:`/${type}/`},
  openGraph:{title,description,url:`${SITE}/${type}/`},twitter:{card:'summary_large_image',title,description}};
}
export default async function TypePage({params}){
 const {type}=await params;if(!tax[type])notFound();
 const items=getCatalog();
 return <main><p className="crumbs"><Link href="/">Home</Link> / {pretty(type)}</p>
 <h1>{pretty(type)} Pack</h1><p className="sub">Choose a game.</p>
 <div className="grid">{tax.games.map(g=><Link className="card catcard" key={g} href={`/${type}/${g}/`}><div className="body">
  <h3>{pretty(g)} {pretty(type)} Pack</h3>
  <p>{items.filter(i=>i.type===type&&i.game===g).length} assets</p><span className="viewcat">Click to view</span></div></Link>)}</div></main>;
}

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
 return {title,description,alternates:{canonical:`/${type}/`},
  openGraph:{title,description,url:`${SITE}/${type}/`},twitter:{card:'summary',title,description}};
}
export default async function TypePage({params}){
 const {type}=await params;if(!tax[type])notFound();
 const items=getCatalog();
 return <main><p className="crumbs"><Link href="/">Home</Link> / {pretty(type)}</p>
 <h1>{pretty(type)} Pack</h1><p className="sub">Choose a game.</p>
 <div className="grid">{tax.games.map(g=><article className="card" key={g}><div className="body">
  <h3><Link href={`/${type}/${g}/`}>{pretty(g)} {pretty(type)} Pack</Link></h3>
  <p>{items.filter(i=>i.type===type&&i.game===g).length} asset(s)</p></div></article>)}</div></main>;
}

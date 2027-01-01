import Link from 'next/link';
import {notFound} from 'next/navigation';
import {getCatalog} from '../../../lib/catalog';
import {SITE,pretty} from '../../../lib/site';
import {Preview} from '../../../components/AssetGrid';
export const dynamicParams=false;
const slugOf=i=>i.path.replace(/^library\//,'').replace(/\.[^.]+$/,'').split('/');
export function generateStaticParams(){return getCatalog().map(i=>({slug:slugOf(i)}));}
async function find(params){const {slug}=await params;const key=slug.join('/');
 return getCatalog().find(i=>slugOf(i).join('/')===key);}
export async function generateMetadata({params}){
 const i=await find(params);if(!i)return {};
 const title=`${i.name} — ${pretty(i.game)} ${pretty(i.category)} Free Download`;
 const description=`Download ${i.name} free: ${pretty(i.game)} ${pretty(i.category)} ${i.type} asset from Assets Library. Direct download, no signup.`;
 const raw=`https://raw.githubusercontent.com/Its2Pawan/its2pawan-pack-library/main/${i.path}`;
 return {title,description,keywords:[i.name,`${i.game} ${i.category}`,`free ${i.category} download`],
  alternates:{canonical:`/asset/${slugOf(i).join('/')}/`},robots:{index:true,follow:true},
  openGraph:{title,description,url:`${SITE}/asset/${slugOf(i).join('/')}/`,type:'website',siteName:'Assets Library',images:[raw]},
  twitter:{card:'summary_large_image',title,description,images:[raw]}};}
export default async function AssetPage({params}){
 const i=await find(params);if(!i)notFound();
 const raw=`https://raw.githubusercontent.com/Its2Pawan/its2pawan-pack-library/main/${i.path}`;
 const ld={"@context":"https://schema.org","@type":"ImageObject",name:i.name,contentUrl:raw,
  url:`${SITE}/asset/${slugOf(i).join('/')}/`,license:`${SITE}/about/`};
 return <main>
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(ld)}}/>
 <p className="crumbs"><Link href="/">Home</Link> / <Link href={`/${i.type}/`}>{pretty(i.type)}</Link> / <Link href={`/${i.type}/${i.game}/`}>{pretty(i.game)}</Link> / <Link href={`/${i.type}/${i.game}/${i.category}/`}>{pretty(i.category)}</Link></p>
 <h1>{i.name}</h1>
 <p className="sub">{pretty(i.game)} {pretty(i.category)} — {pretty(i.type)} pack asset, free direct download.</p>
 <div className="asset-hero"><Preview item={i}/></div>
 <div className="cta"><a className="btn primary" href={'/download/'+i.path}>Direct Download</a>
 <Link className="btn" href={`/${i.type}/${i.game}/${i.category}/`}>More {pretty(i.category)}</Link></div>
 </main>;}

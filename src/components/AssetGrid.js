'use client';
import {useMemo,useState} from 'react';
const pretty=s=>s.replace(/-/g,' ').replace(/\b\w/g,c=>c.toUpperCase());
const size=n=>n>1048576?(n/1048576).toFixed(1)+' MB':Math.max(1,Math.round(n/1024))+' KB';
const raw=p=>`https://raw.githubusercontent.com/Its2Pawan/its2pawan-pack-library/main/${p.split('/').map(encodeURIComponent).join('/')}`;
export function Preview({item}){
 const url=raw(item.path);
 if(['png','jpg','jpeg','webp','gif','svg'].includes(item.ext))return <img loading="lazy" decoding="async" src={`/_next/image?url=${encodeURIComponent(url)}&w=640&q=75`} onError={e=>{if(e.currentTarget.src!==url)e.currentTarget.src=url;}} alt={item.name}/>;
 if(['mp4','webm','mov'].includes(item.ext))return <video muted loop playsInline preload="metadata" src={url}
   onMouseOver={e=>e.currentTarget.play()} onMouseOut={e=>e.currentTarget.pause()}/>;
 if(['mp3','wav','ogg'].includes(item.ext))return <audio controls preload="none" src={url}/>;
 if(['ttf','otf','woff2'].includes(item.ext)){const fam='f-'+item.path.replace(/[^a-z0-9]/gi,'-');
  return <span className="fontprev"><style>{`@font-face{font-family:'${fam}';src:url('${url}');font-display:swap}`}</style>
  <span style={{fontFamily:`'${fam}',sans-serif`}}>Assets Library</span><small>AaBbCc 123</small></span>;}
 return <span className="file">.{item.ext}</span>;
}
export function Card({item}){
 return <article className="card"><div className="thumb"><Preview item={item}/></div><div className="body">
  <h3>{item.name}</h3>
  <div className="tags"><span className="tag">{pretty(item.type)}</span><span className="tag">{pretty(item.game)}</span>
  <span className="tag">{pretty(item.category)}</span><span className="tag">{size(item.size)}</span></div>
  <div className="actions"><a className="btn primary small" href={'/download/'+item.path}>Direct Download</a></div>
 </div></article>;
}
export default function AssetGrid({items}){
 const [q,setQ]=useState(''),[type,setType]=useState(''),[game,setGame]=useState(''),[cat,setCat]=useState(''),[shown,setShown]=useState(48);
 const games=[...new Set(items.map(i=>i.game))].sort(),cats=[...new Set(items.map(i=>i.category))].sort();
 const list=useMemo(()=>[...items].reverse().filter(i=>(!type||i.type===type)&&(!game||i.game===game)&&(!cat||i.category===cat)&&
  (!q||(i.name+' '+i.type+' '+i.game+' '+i.category).toLowerCase().includes(q.toLowerCase()))),[items,q,type,game,cat]);
 return <><div className="controls">
  <input type="search" placeholder="Search assets… e.g. minecraft background" aria-label="Search assets" value={q} onChange={e=>setQ(e.target.value)}/>
  <select aria-label="Type" value={type} onChange={e=>setType(e.target.value)}><option value="">All types</option><option value="editing">Editing</option><option value="thumbnail">Thumbnail</option></select>
  <select aria-label="Game" value={game} onChange={e=>setGame(e.target.value)}><option value="">All games</option>{games.map(g=><option key={g} value={g}>{pretty(g)}</option>)}</select>
  <select aria-label="Category" value={cat} onChange={e=>setCat(e.target.value)}><option value="">All categories</option>{cats.map(c=><option key={c} value={c}>{pretty(c)}</option>)}</select>
 </div>
 <p className="count">{list.length} asset(s)</p>
 {list.length?<><section className="grid">{list.slice(0,shown).map(i=><Card key={i.path} item={i}/>)}</section>{shown<list.length&&<p className="more"><button className="btn" onClick={()=>setShown(shown+48)}>Show more assets ({list.length-shown} left)</button></p>}</>
 :<p className="empty">No assets here yet. Be the first — upload this pack with a PR.</p>}</>;
}

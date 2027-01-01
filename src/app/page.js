import Link from 'next/link';
import AssetGrid,{Card} from '../components/AssetGrid';
import Contributors from '../components/Contributors';
import {getCatalog} from '../lib/catalog';
export default function Home(){
 const items=getCatalog();
 const bgs=items.filter(i=>i.game==='minecraft'&&i.category==='background'&&['jpg','jpeg','png'].includes(i.ext));
 const heroBg=bgs[2]||bgs[0];
 const heroUrl=heroBg?`https://raw.githubusercontent.com/Its2Pawan/assets-library-packs/main/${heroBg.path}`:'';
 return <><section className="hero" style={heroUrl?{backgroundImage:`linear-gradient(rgba(255,255,255,.82),rgba(245,245,247,.94)),url(${heroUrl})`,backgroundSize:'cover',backgroundPosition:'center'}:{}}>
  <h1>Editing Pack <span>&</span> Thumbnail Pack</h1>
  <p className="sub">GFX, GIF, overlays, transitions, backgrounds, icons, UI — sorted by game and category.
  A free library for all creators — browse, direct download, and upload your own pack with a pull request.</p>
  <div className="stats">
   <div><b>{items.length}</b><small>assets</small></div>
   <div><b>{items.filter(i=>i.type==='editing').length}</b><small>editing</small></div>
   <div><b>{items.filter(i=>i.type==='thumbnail').length}</b><small>thumbnail</small></div>
   <div><b>9</b><small>games</small></div>
  </div>
  <div className="cta"><Link className="btn primary" href="/library/">Visit Library</Link>
  <a className="btn" href="https://github.com/Its2Pawan/assets-library-packs/upload/main/library" target="_blank" rel="noopener">Upload your pack</a></div>
 </section>
 <main id="library">
  <section className="featured"><h2>Minecraft Backgrounds</h2>
  <p className="sub">Default featured — free Minecraft background images, direct download.</p>
  <div className="grid">{bgs.slice(0,8).map(i=><Card key={i.path} item={i}/>)}</div>
  <p className="more"><Link className="btn" href="/thumbnail/minecraft/background/">View all Minecraft backgrounds</Link></p></section>
  <AssetGrid items={items}/>
  <section className="contribute" id="contribute"><h2>Contribute your pack</h2>
   <ol><li>Open the repo on GitHub and fork it (or use <b>Add file → Upload files</b>).</li>
   <li>Put your file at <code>library/editing/&lt;game&gt;/&lt;category&gt;/your-file</code> or
   <code>library/thumbnail/&lt;game&gt;/&lt;category&gt;/your-file</code>.</li>
   <li>Image, GIF, video, audio, font, PSD and zip packs allowed (max 50 MB per file).</li>
   <li>Open a pull request. After merge it appears here automatically.</li></ol>
   <a className="btn primary" href="https://github.com/Its2Pawan/assets-library-packs/blob/main/CONTRIBUTING.md" target="_blank" rel="noopener">Full upload guide</a>
  </section><Contributors/></main></>;
}

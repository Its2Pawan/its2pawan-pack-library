import Link from 'next/link';
import AssetGrid from '../components/AssetGrid';
import Contributors from '../components/Contributors';
import {getCatalog} from '../lib/catalog';
export default function Home(){
 const items=getCatalog();
 return <><section className="hero">
  <h1>Editing Pack <span>&</span> Thumbnail Pack</h1>
  <p className="sub">GFX, GIF, overlays, transitions, backgrounds, icons, UI — sorted by game and category.
  A free library for all creators — browse, direct download, and upload your own pack with a pull request.</p>
  <div className="stats">
   <div><b>{items.length}</b><small>assets</small></div>
   <div><b>{items.filter(i=>i.type==='editing').length}</b><small>editing</small></div>
   <div><b>{items.filter(i=>i.type==='thumbnail').length}</b><small>thumbnail</small></div>
   <div><b>9</b><small>games</small></div>
  </div>
  <div className="cta"><Link className="btn primary" href="#library">Visit Library</Link>
  <a className="btn" href="https://github.com/Its2Pawan/its2pawan-pack-library/upload/main/library" target="_blank" rel="noopener">Upload your pack</a></div>
 </section>
 <main id="library"><AssetGrid items={items}/>
  <section className="contribute" id="contribute"><h2>Contribute your pack</h2>
   <ol><li>Open the repo on GitHub and fork it (or use <b>Add file → Upload files</b>).</li>
   <li>Put your file at <code>library/editing/&lt;game&gt;/&lt;category&gt;/your-file</code> or
   <code>library/thumbnail/&lt;game&gt;/&lt;category&gt;/your-file</code>.</li>
   <li>Image, GIF, video, audio, font, PSD and zip packs allowed (max 50 MB per file).</li>
   <li>Open a pull request. After merge it appears here automatically.</li></ol>
   <a className="btn primary" href="https://github.com/Its2Pawan/its2pawan-pack-library/blob/main/CONTRIBUTING.md" target="_blank" rel="noopener">Full upload guide</a>
  </section><Contributors/></main></>;
}

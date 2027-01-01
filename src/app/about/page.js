import {SITE} from '../../lib/site';
export const metadata={title:'About — Assets Library',description:'Assets Library is a free community library of editing packs and thumbnail packs for all creators. Browse, direct download, contribute with a pull request.',
 alternates:{canonical:'/about/'},openGraph:{title:'About — Assets Library',url:`${SITE}/about/`,siteName:'Assets Library'}};
export default function About(){return <main><h1>About Assets Library</h1>
<p className="sub">A free library for all creators — editing packs and thumbnail packs sorted by game and category. GFX, GIF, overlays, backgrounds, icons, UI, fonts and more.</p>
<section className="contribute"><h2>How it works</h2><ol>
<li>Browse by game and category, or search.</li><li>Direct download any asset, free, no signup.</li>
<li>Upload your own pack with a GitHub pull request and your name appears in Contributors.</li></ol>
<p>Only upload work you made or may share. No stolen or paid packs.</p></section></main>;}

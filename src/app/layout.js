import './globals.css';
import {Sora,Plus_Jakarta_Sans} from 'next/font/google';
const display=Sora({subsets:['latin'],weight:['600','700','800'],variable:'--font-display'});
const body=Plus_Jakarta_Sans({subsets:['latin'],weight:['400','500','600','700'],variable:'--font-body'});
import Nav from '../components/Nav';
import {SITE} from '../lib/site';
export const metadata={
 metadataBase:new URL(SITE),
 title:{default:'Assets Library — Editing Pack & Thumbnail Pack',template:'%s | Assets Library'},
 description:'Free community library of editing packs and thumbnail packs by game: GFX, GIF, overlays, transitions, backgrounds, icons, UI and more. Upload yours with a pull request.',
 keywords:['editing pack','thumbnail pack','gfx pack','gif pack','minecraft thumbnail','free fire thumbnail','bgmi','overlays','transitions'],
 authors:[{name:'Assets Library contributors'}],
 robots:{index:true,follow:true},
 alternates:{canonical:'/'},
 openGraph:{type:'website',siteName:'Assets Library',url:SITE+'/',
  title:'Assets Library — Editing Pack & Thumbnail Pack',
  description:'Editing pack + thumbnail pack library. Browse, download, contribute via PR.'},
 twitter:{card:'summary',title:'Assets Library',description:'Editing pack + thumbnail pack library.'},
 icons:{icon:'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22%3E%3Crect width=%22100%22 height=%22100%22 rx=%2224%22 fill=%22%230071e3%22/%3E%3Cpath d=%22M38 28 L74 50 L38 72Z%22 fill=%22white%22/%3E%3C/svg%3E'}
};
export default function RootLayout({children}){
 const ld={"@context":"https://schema.org","@type":"WebSite",name:"Assets Library",url:SITE+'/',
  author:{"@type":"Organization",name:"Assets Library"}};
 return <html lang="en" className={`${display.variable} ${body.variable}`}><body>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(ld)}}/>
  <Nav/>{children}
  <footer>Assets Library — free for all creators · <a href="/about/">About</a> · <a href="/contributors/">Contributors</a> · <a href="/upload/">Upload</a> · Only upload work you made or may share.</footer>
 </body></html>;
}

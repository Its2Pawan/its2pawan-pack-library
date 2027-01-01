import {SITE} from '../../lib/site';
export const metadata={title:'Upload Your Pack — Assets Library',description:'Upload your editing pack or thumbnail pack to Assets Library with a GitHub pull request. Image, GIF, video, audio, font, PSD and zip allowed, max 50 MB per file.',
 alternates:{canonical:'/upload/'},openGraph:{title:'Upload Your Pack — Assets Library',url:`${SITE}/upload/`,siteName:'Assets Library'}};
export default function Upload(){return <main><h1>Upload your pack</h1>
<section className="contribute"><ol>
<li>Open the repo on GitHub and fork it, or use <b>Add file → Upload files</b>.</li>
<li>Put your file at <code>library/editing/&lt;game&gt;/&lt;category&gt;/your-file</code> or <code>library/thumbnail/&lt;game&gt;/&lt;category&gt;/your-file</code>.</li>
<li>Image, GIF, video, audio, font, PSD and zip packs allowed (max 50 MB per file).</li>
<li>Open a pull request. After merge it appears here automatically and your name joins Contributors.</li></ol>
<a className="btn primary" href="https://github.com/Its2Pawan/its2pawan-pack-library/upload/main/library" target="_blank" rel="noopener">Upload on GitHub</a>
</section></main>;}

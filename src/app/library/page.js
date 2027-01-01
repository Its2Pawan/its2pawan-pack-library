import Link from 'next/link';
import {getCatalog} from '../../lib/catalog';
import AssetGrid from '../../components/AssetGrid';
import Contributors from '../../components/Contributors';
export const metadata={title:'Library — All Editing & Thumbnail Packs',description:'Browse all free editing pack and thumbnail pack assets by game and category. Direct download, no sign-up.',alternates:{canonical:'/library/'},openGraph:{title:'Library — Assets Library',description:'All free editing and thumbnail assets in one library.',url:'/library/'}};
export default function Library(){const items=getCatalog();return(<main>
<p className="crumb"><Link href="/">Home</Link> / Library</p>
<h1 className="page-title">Library</h1>
<p className="sub">{items.length} free assets. Search, filter by game and category, direct download.</p>
<AssetGrid items={items}/>
<Contributors/>
</main>)}

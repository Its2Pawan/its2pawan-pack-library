import Contributors from '../../components/Contributors';
import {SITE} from '../../lib/site';
export const metadata={title:'Contributors — Assets Library',description:'The creators who contributed editing and thumbnail packs to Assets Library. Contribute your pack with a pull request and join them.',
 alternates:{canonical:'/contributors/'},openGraph:{title:'Contributors — Assets Library',url:`${SITE}/contributors/`,siteName:'Assets Library'}};
export default function Page(){return <main><h1>Contributors</h1><Contributors/></main>;}

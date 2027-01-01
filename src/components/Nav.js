'use client';
import {useState} from 'react';
import Link from 'next/link';
export default function Nav(){
 const [open,setOpen]=useState(false);
 return <header className="navwrap"><nav className="notchnav" aria-label="Main">
  <Link className="brand" href="/"><span className="logo" aria-hidden="true"><i className="l1"></i><i className="l2"></i><i className="l3"></i></span><b>Assets</b> Library</Link>
  <span className="notch" aria-hidden="true"></span>
  <div className={"links"+(open?" open":"")}>
   <Link href="/editing/" onClick={()=>setOpen(false)}>Editing</Link>
   <Link href="/thumbnail/" onClick={()=>setOpen(false)}>Thumbnail</Link>
   <Link href="/thumbnail/minecraft/fonts/" onClick={()=>setOpen(false)}>Fonts</Link>
   <Link href="/#library" onClick={()=>setOpen(false)}>Visit Library</Link>
   <a href="https://github.com/Its2Pawan/its2pawan-pack-library" target="_blank" rel="noopener">GitHub</a>
   <a className="btn primary small" href="https://github.com/Its2Pawan/its2pawan-pack-library/upload/main/library" target="_blank" rel="noopener">Upload pack</a>
  </div>
  <button className="burger" aria-label="Menu" aria-expanded={open} onClick={()=>setOpen(!open)}><span className={"burger-lines"+(open?" open":"")} aria-hidden="true"><i></i><i></i><i></i></span></button>
 </nav></header>;
}

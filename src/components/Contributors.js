'use client';
import {useEffect,useState} from 'react';
export default function Contributors(){
 const [list,setList]=useState([]);
 useEffect(()=>{fetch('https://api.github.com/repos/Its2Pawan/its2pawan-pack-library/contributors?per_page=100')
  .then(r=>r.ok?r.json():[]).then(d=>Array.isArray(d)&&setList(d)).catch(()=>{});},[]);
 const names=list.length?list:[{login:'Its2Pawan',html_url:'https://github.com/Its2Pawan',avatar_url:'https://github.com/Its2Pawan.png?size=80'},
  {login:'ALLAY-XD-20',html_url:'https://github.com/ALLAY-XD-20',avatar_url:'https://github.com/ALLAY-XD-20.png?size=80'}];
 return <section className="contribute" id="contributors"><h2>Contributors</h2>
  <p>Assets Library sab creators ke liye hai — in logo ne packs contribute kiye hain. Tum bhi PR bhej kar apna naam yahan lao.</p>
  <div className="contrib-grid">{names.map(c=><a key={c.login} className="contrib" href={c.html_url} target="_blank" rel="noopener">
   <img loading="lazy" src={c.avatar_url} alt={c.login}/><span>{c.login}</span>
   {c.contributions?<small>{c.contributions} contributions</small>:null}</a>)}</div></section>;
}

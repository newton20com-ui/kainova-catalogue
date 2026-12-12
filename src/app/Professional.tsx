'use client'
import React,{useEffect,useState} from 'react'
import {products} from '../data/products'
const english=['Monocrystalline solar panel','Hybrid inverter','Lithium solar battery','MPPT charge controller','Circuit breaker','Distribution board','Professional electrical cable','Voltage stabiliser','Submersible pump','Surface pump','Pump controller','Pressure tank','Professional drill','Welding machine','Air compressor','Generator','Business desktop computer','Uninterruptible power supply','Network switch','Business router']
const categories=['Solar','Electrical','Water systems','Industrial','IT']
const prompts=['Power (W) and quantity','Continuous power and battery voltage','Capacity (kWh)','Charge current (A)','Rated current and pole count','Number of circuits','Length and cross-section','Power rating (kVA)','Flow rate and head','Flow rate and inlet size','Motor rating','Volume and pressure','Power and chuck size','Process and current','Tank capacity and pressure','Power and fuel type','Processor, RAM and storage','Power and backup time','Port count and PoE','Speed and connections']
const questions=['Puissance (W) et quantité','Puissance et tension batterie','Capacité (kWh)','Courant de charge (A)','Calibre et nombre de pôles','Nombre de circuits','Longueur et section','Puissance (kVA)','Débit et hauteur','Débit et diamètre','Puissance moteur','Volume et pression','Puissance et mandrin','Procédé et intensité','Volume et pression','Puissance et carburant','Processeur, mémoire et stockage','Puissance et autonomie','Ports et PoE','Débit et connectique']
export default function Professional({children}:{children:React.ReactNode}){
 const [en,E]=useState(false),[ng,N]=useState(false),[pro,P]=useState(false),[cat,C]=useState(-1),[search,S]=useState(''),[basket,B]=useState<Record<number,number>>({}),[org,O]=useState(''),[city,D]=useState(''),[note,A]=useState(''),[budget,V]=useState('')
 const l=(a:string,b:string)=>en?b:a
 useEffect(()=>{const q=new URLSearchParams(location.search);E(q.get('lang')==='en');N(q.get('market')==='NG'||(!q.has('market')&&q.get('lang')==='en'));P(q.has('market')||q.has('lang')||location.hash==='#pro')},[])
 useEffect(()=>{document.documentElement.lang=en?'en':'fr'},[en])
 function switchView(e:boolean,n:boolean,p=true){if(ng!==n)V("");E(e);N(n);P(p);const u=new URL(location.href);u.search='';u.hash='';if(p){u.searchParams.set('lang',e?'en':'fr');u.searchParams.set('market',n?'NG':'BF')}history.replaceState(null,'',u)}
 const title=(i:number)=>en?english[i]:products[i].name
 const keys=Object.keys(basket).map(Number)
 function qty(i:number,n:number){const next={...basket};if(n>0)next[i]=n;else delete next[i];B(next)}
 const currency=ng?'₦':'FCFA'
 const msg=[l('Bonjour KALYA, merci de chiffrer ces références et de préciser vos délais.','Hello KALYA, could you quote for these items and confirm lead times?'),org,city,...keys.map(i=>basket[i]+' × '+title(i)+' · '+products[i].reference),budget?l('Budget indicatif ','Target budget ')+currency+' '+budget:l('Devis en ','Quote in ')+currency,note].filter(Boolean).join('\n')
 const field='block w-full bg-white text-[#102238] rounded border border-slate-300 p-3 my-2'
 return <><div style={{display:'flex',flexWrap:'wrap',alignItems:'center',gap:12,padding:'12px 5%',background:'#102238',color:'white'}}>
 <button style={{marginRight:'auto',fontWeight:800}} onClick={()=>switchView(en,ng)}>KALYA · {l('Devis professionnel','Trade quotes')} ↗</button>
 {pro&&<button onClick={()=>switchView(false,false,false)}>{l('Site classique','Classic site (FR)')}</button>}
 <select aria-label="Language" style={{background:'#102238'}} value={en?'en':'fr'} onChange={e=>switchView(e.target.value==='en',e.target.value==='en')}><option value="fr">FR</option><option value="en">EN</option></select>
 <select aria-label="Market" style={{background:'#102238'}} value={ng?'NG':'BF'} onChange={e=>switchView(en,e.target.value==='NG')}><option>BF</option><option>NG</option></select></div>
 {!pro?children:<main>
 <div style={{background:'linear-gradient(90deg,#102238 5%,#102238bb 60%,#10223822),url('+products[0].image+') center/cover',padding:'60px 6%',color:'white'}}>
 <p>KALYA ÉQUIPEMENTS · {ng?'NIGERIA':'BURKINA FASO'}</p><h1 style={{fontSize:'clamp(36px,5vw,82px)',lineHeight:1.06,maxWidth:800,fontWeight:800,margin:'20px 0'}}>{l('Équipez votre chantier','Source equipment for your project')}</h1>
 <p>{l('Réunissez les références dans un seul devis.','Combine multiple items in one quote.')} · {currency}</p></div>
 <div style={{padding:'26px 5%'}}><a href="#quote" style={{position:'sticky',top:8,float:'right',background:'#ffbd44',padding:12,fontWeight:700,zIndex:5}}>{l('Mon devis','Quote')} ({keys.length}) ↓</a>
 <input aria-label="Search" style={{padding:14,width:'min(52%,400px)',border:'1px solid #aab4bb'}} placeholder={l('Produit, référence','Product or reference')} value={search} onChange={e=>S(e.target.value)}/>
 <div style={{display:'flex',gap:8,flexWrap:'wrap',margin:'20px 0'}}>{[l('Tout','All'),...categories.map((n,i)=>en?n:products[i*4].categoryName)].map((n,i)=><button key={n} onClick={()=>C(i-1)} style={{padding:10,background:i-1===cat?'#102238':'#e4ebef',color:i-1===cat?'white':'#102238'}}>{n}</button>)}</div>
 <div style={{display:'grid',gap:16,gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,275px),1fr))'}}>
 {products.map((p,i)=>(cat===-1||Math.floor(i/4)===cat)&&(title(i)+' '+p.reference).toLowerCase().includes(search.toLowerCase().trim())?<article key={p.id} style={{background:'white',padding:22,borderTop:'4px solid #ffbd44'}}><small>{p.reference}</small><h2 style={{fontSize:22,fontWeight:700,marginBlock:10}}>{title(i)}</h2><p>{l('À préciser','Please specify')} · {en?prompts[i]:questions[i]}</p><button style={{color:'#174e71',fontWeight:700,paddingBlock:16}} onClick={()=>qty(i,(basket[i]||0)+1)}>+ {l('Ajouter au devis','Add to quote')} ({basket[i]||0})</button></article>:null)}
 {!products.some((p,i)=>(cat===-1||Math.floor(i/4)===cat)&&(title(i)+' '+p.reference).toLowerCase().includes(search.toLowerCase().trim()))&&<p>{l('Aucun résultat','No matches')}</p>}</div>
 <form id="quote" style={{maxWidth:740,margin:'48px auto'}} onSubmit={e=>{e.preventDefault();if(keys.length)window.open('https://wa.me/'+(ng?'2349153580615':'22674313552')+'?text='+encodeURIComponent(msg),'_blank','noopener,noreferrer')}}>
 <h2 className="text-3xl font-bold">{l('Demande de devis','Request a quote')}</h2>
 {!keys.length&&<p>{l('Ajoutez au moins une référence.','Add at least one item.')}</p>}
 {keys.map(i=><div key={i} style={{margin:'15px 0'}}>{title(i)} × <input aria-label="Quantity" style={{width:75,padding:6,border:'1px solid'}} type="number" required min="1" value={basket[i]} onChange={e=>qty(i,+e.target.value)}/> <button type="button" onClick={()=>qty(i,0)}>{l('Retirer','Remove')}</button></div>)}
 <label>{l('Entreprise ou nom','Company or name')}<input className={field} required value={org} onChange={e=>O(e.target.value)}/></label>
 <label>{l('Ville de livraison','Delivery city')}<input className={field} required value={city} onChange={e=>D(e.target.value)}/></label>
 <label>{l('Budget facultatif','Optional budget')} ({currency})<input type="number" min="1" className={field} value={budget} onChange={e=>V(e.target.value)}/></label>
 <label>{l('Spécifications et délai souhaité','Specifications and requested delivery date')}<textarea className={field} value={note} onChange={e=>A(e.target.value)}/></label>
 <button disabled={!keys.length} style={{background:'#102238',color:'white',padding:16,opacity:keys.length?1:.5}}>{l('Demander sur WhatsApp','Enquire on WhatsApp')}</button>
 <p className="my-4">{l('Démonstration par Kainova Web · Prix et stock à confirmer','Demo by Kainova Web · Price and availability to be confirmed')}</p></form></div></main>}</>
}

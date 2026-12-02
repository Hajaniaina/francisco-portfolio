import React, {useState,useEffect} from 'react';
const nav=[['home','Accueil'],['about','À propos'],['project','Projets'],['services','Compétences'],['experiences','Parcours'],['contactus','Contact']];
export default function Header(){
 const [open,setOpen]=useState(false); const [scrolled,setScrolled]=useState(false);
 useEffect(()=>{const handler=()=>setScrolled(window.scrollY>50); handler(); window.addEventListener('scroll',handler,{passive:true});return()=>window.removeEventListener('scroll',handler)},[]);
 useEffect(()=>{const close=e=>{if(e.key==='Escape')setOpen(false)};window.addEventListener('keydown',close);return()=>window.removeEventListener('keydown',close)},[]);
 return <header className={`header-top-fixed one-page-nav ${open?'menu-open':''} ${scrolled?'fixed-header':''}`}><div className="container"><a className="portfolio-logo" href="#home" aria-label="Francisco – accueil" onClick={()=>setOpen(false)}><span>FM<span className="logo-dot">.</span></span><small>PORTFOLIO</small></a><nav aria-label="Navigation principale" id="main-navigation"><ul className="main-menu">{nav.map(([id,label])=><li key={id}><a href={`#${id}`} onClick={()=>setOpen(false)}>{label}</a></li>)}</ul></nav><div className="d-flex align-items-center"><a className="px-btn cv-nav" href="/cv/CV_HAJANIAINA_Mahatia_Francisco.pdf" download>CV PDF ↓</a><button type="button" className="toggler-menu d-lg-none" aria-label={open?'Fermer le menu':'Ouvrir le menu'} aria-expanded={open} aria-controls="main-navigation" onClick={()=>setOpen(!open)}><span/></button></div></div></header>
}

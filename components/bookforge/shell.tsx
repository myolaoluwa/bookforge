'use client';
/* eslint-disable @next/next/no-html-link-for-pages -- Native navigation avoids stalled Vinext client transitions. */
import {useEffect,useRef,useState,useSyncExternalStore} from 'react';
import {setSound,startDefaultSound,soundMediaEvent,subscribeSound,soundSnapshot,serverSoundSnapshot} from './sound';
import type {RefObject,SyntheticEvent} from 'react';
import {Menu,X} from 'lucide-react'
import {usePathname} from 'next/navigation';
import {BrandLogo} from './ui';

const links=[['/portfolio','Work'],['/services','Services'],['/pricing','Pricing'],['/about','About Adele'],['/resources','Resources'],['/contact','Contact']]
export function Header(){
 const path=usePathname()
 const ready=useSyncExternalStore(subscribeReady,()=>true,()=>false)
 const [open,setOpen]=useState(false)
 const trigger=useRef<HTMLButtonElement>(null)
 const nav=useRef<HTMLElement>(null)
 useEffect(()=>{if(open)nav.current?.querySelector('a')?.focus()},[open])
 return <header className="mast" onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setOpen(false)}} onKeyDown={e=>{if(e.key==='Escape'){setOpen(false);trigger.current?.focus()}}}>
 <div className="wrap mast-inner"><a href="/" aria-label="BookForge home"><BrandLogo id="header-brand"/></a>
 <a className="mobile-contact" href="/contact">Contact</a>
 <button ref={trigger} disabled={!ready} className="mast-toggle" aria-expanded={open} aria-controls="studio-nav" onClick={()=>setOpen(!open)}>{open?'Close':'Menu'}<span aria-hidden="true">{open?<X/>:<Menu/>}</span></button>
 <nav ref={nav} id="studio-nav" data-open={open} aria-label="Main navigation">{links.map(([href,title])=><a key={href} href={href} aria-current={path===href||path.startsWith(href+'/')||(href==='/about'&&path==='/team/adele')?'page':undefined}>{title}</a>)}</nav></div></header>
}
const subscribeReady=()=>()=>{};
export function SoundControl(){
 const hydrated=useSyncExternalStore(subscribeReady,()=>true,()=>false);
 const state=useSyncExternalStore(subscribeSound,soundSnapshot,serverSoundSnapshot);
 useEffect(()=>{if(hydrated)void startDefaultSound()},[hydrated]);
 const label=state==='on'?'Pause soundtrack':state==='starting'?'Cancel soundtrack start':state==='error'?'Retry soundtrack':'Play soundtrack';
 const hint=state==='blocked'?'Tap to enable sound':state==='on'?'Soundtrack playing':state==='starting'?'Starting soundtrack':state==='error'?'Sound unavailable. Tap to retry':'Soundtrack paused';
 return <><audio id="bookforge-soundtrack" loop preload="auto" src="/reference/ambience.mp3" onPlay={()=>soundMediaEvent('play')} onPause={()=>soundMediaEvent('pause')} onError={()=>soundMediaEvent('error')}/><button type="button" className="film-sound" disabled={!hydrated} data-state={state} onClick={()=>void setSound(state!=='on'&&state!=='starting')} aria-pressed={state==='on'} aria-label={label} title={hint}><svg viewBox="0 0 26 24" aria-hidden="true"><path d="M2 9v6h4l5 4V5L6 9H2Z"/><path d={state==='on'?'M17 6v12M23 6v12':'m17 6 8 6-8 6Z'}/></svg><span className="film-hint" aria-hidden="true">{hint}</span></button></>;
}
export function ReferenceFilm({cinematic=false,videoRef,onTimeUpdate,onPlay,onPause,onError}:{cinematic?:boolean;videoRef?:RefObject<HTMLVideoElement|null>;onTimeUpdate?:(event:SyntheticEvent<HTMLVideoElement>)=>void;onPlay?:()=>void;onPause?:()=>void;onError?:()=>void}){return <figure className={cinematic?'reference-film cinematic-film':'reference-film'}><video ref={videoRef} controls={!cinematic} playsInline muted loop={cinematic} preload={cinematic?'metadata':'none'} poster="/reference/poster.webp" aria-label="Animated character walking through a blue city street. No spoken dialogue." onTimeUpdate={onTimeUpdate} onPlay={onPlay} onPause={onPause} onError={onError}><source src="/reference/city-loop-mobile.mp4" type="video/mp4" media="(max-width: 760px), (max-width: 1100px) and (max-height: 560px)"/><source src="/reference/city-loop.mp4" type="video/mp4"/></video>{!cinematic&&<figcaption>A pause between chapters. The original animated city film. No spoken dialogue.</figcaption>}</figure>}


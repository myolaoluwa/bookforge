'use client'
import {PrintSpread,chapter,paragraphs} from './print-spread'
import Image from 'next/image'
import {useState,useSyncExternalStore} from 'react'

const views=[
 {id:'cover',label:'Cover',note:'Gold lettering sits inside a border of ferns. The leaves stop short of the title so it stays legible at thumbnail size.'},
 {id:'print',label:'Print interior',note:'The book title runs above the left page and the chapter name above the right. The page numbers stay on the same baseline.'},
 {id:'ebook',label:'eBook preview',note:'The same chapter reflows as you enlarge the text. This browser preview shows the reading layout.'}
]
const subscribe=()=>()=>{}
export function SampleViewer({initial}:{initial?:string}){
 const ready=useSyncExternalStore(subscribe,()=>true,()=>false)
 const [view,select]=useState(views.find(v=>v.id===initial)??views[0])
 const [large,enlarge]=useState(false)
 function choose(next:typeof view){
  select(next)
  const url=new URL(location.href)
  url.searchParams.set('view',next.id)
  history.replaceState(history.state,'',url)
 }

 return <div className="sample-viewer">
  <div className="sample-toolbar">
   <div className="sample-switch" role="group" aria-label="Book sample views">{views.map(v=>
    <button key={v.id} disabled={!ready} aria-pressed={view.id===v.id} onClick={()=>choose(v)}>{v.label}</button>
   )}</div>
   <button className="sample-size" disabled={!ready} aria-pressed={large} onClick={()=>enlarge(!large)}>{large?'Standard view':view.id==='cover'?'Enlarge cover':'Enlarge reading view'}</button>
  </div>
  <div key={view.id} className={'sample-canvas'+(large?' enlarged':'')} role="region" aria-label={view.label+' demonstration'} tabIndex={0}>
   {view.id==='cover'?<Image className="sample-jacket" src="/craft/study-hardback-small.webp" alt="The Space Between Words, gold type and fern leaves on a green cloth cover" unoptimized width={840} height={840} priority/>:
    view.id==='print'?<PrintSpread/>:<article className="ebook-study">{chapter}{paragraphs.map(p=><p key={p}>{p}</p>)}</article>}
  </div>
  <div className="sample-annotation"><p aria-live="polite">{view.note}</p><span>BookForge studio study</span></div>
 </div>
}

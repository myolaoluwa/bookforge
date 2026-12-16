'use client'

import {useEffect,useRef,useState} from 'react'
import {CTA} from './ui'
import {DocumentLink} from './document-link'

const frames=[
 {
  file:'hardback',label:'Publishing services for independent authors',
  title:['From manuscript','to finished book.'],
  copy:'I’m Adele Affie. I edit manuscripts, design covers and lay out books for print and Kindle.',
  alt:'A studio concept for The Space Between Words in emerald cloth and gold foil.',
 },
 {
  file:'pages',label:'Editing & formatting',
  title:['A closer look','at every page.'],
  copy:'I check the wording first, then the layout, down to the last line of each chapter.',
  alt:'An open chapter spread with a swallow illustration and a ribbon bookmark.',
 },
 {
  file:'children',label:'Children’s books & animation',
  title:['A fox, a firefly','and a page turn.'],
  copy:'Plan each spread of your picture book, from the first character sketch to a short animation.',
  alt:'Fox & Firefly, a picture book concept with a little fox under a glowing moon.',
 },
 {
  file:'publishing',label:'Publishing & book listings',
  title:['Your book on','Amazon KDP.'],
  copy:'I’ll check your files and help write the description readers see beside your cover.',
  alt:'A paperback and eBook concept for The Art of Stillness displayed side by side.',
 },
 {
  file:'paperback',label:'Book marketing & Goodreads',
  title:['Who will read','your book?'],
  copy:'We’ll look at similar titles, plan your launch and check how your books appear on Goodreads.',
  alt:'The Last Tide, a paperback concept with an illustrated ocean sunset.',
 },
]

export function Opening(){
 const section=useRef<HTMLElement>(null)
 const [index,show]=useState(0)
 const [loadedThrough,loadThrough]=useState(0)

 useEffect(()=>{
  const motion=matchMedia('(prefers-reduced-motion: reduce)')
  let inView=false
  let timer:number|undefined
  let preload:number|undefined
  function update(){
   window.clearInterval(timer)
   window.clearTimeout(preload)
   if(!inView||document.hidden||motion.matches)return
   const next=(index+1)%frames.length
   preload=window.setTimeout(()=>loadThrough(n=>Math.max(n,next)),2000)
   timer=window.setInterval(()=>{
    const image=section.current?.querySelectorAll<HTMLImageElement>('picture img')[next]
    if(image?.complete&&image.naturalWidth)show(next)
   },6000)
  }
  const observer=new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;update()})
  observer.observe(section.current!)
  motion.addEventListener('change',update)
  document.addEventListener('visibilitychange',update)
  return ()=>{
   window.clearInterval(timer)
   window.clearTimeout(preload)
   observer.disconnect()
   motion.removeEventListener('change',update)
   document.removeEventListener('visibilitychange',update)
  }
 },[index])

 return <section className="opening" ref={section} aria-label="Publishing services for authors">
  <div className="book-scenes">
   {frames.slice(0,loadedThrough+1).map(({file,alt},i)=><picture key={file} data-current={index===i} className={'scene-'+file}>
    <source media="(max-width:760px)" srcSet={'/craft/study-'+file+'-small.webp'}/>
    <img aria-hidden={index!==i} src={'/craft/study-'+file+'.webp'} alt={alt} fetchPriority={i===0?'high':'low'} width={1672} height={941}/>
   </picture>)}
  </div>
  <div className="wrap opening-inner">
   <div className="opening-copy">
    <div className="opening-text" aria-live="off">
     {frames.map(({file,label},i)=><p key={file} className="signature" aria-hidden={index!==i}>{label}</p>)}
     <h1>{frames.map(({file,title},i)=><span key={file} aria-hidden={index!==i}>{title[0]}<br/>{title[1]}</span>)}</h1>
     {frames.map(({file,copy},i)=><p key={file} className="opening-summary" aria-hidden={index!==i}>{copy}</p>)}
    </div>
    <div className="opening-links">
     <CTA/>
     <DocumentLink className="button secondary" href="/services">All services</DocumentLink>
    </div>
   </div>
   <span className="study-credit">Cover and interior concepts by BookForge</span>
  </div>
 </section>
}

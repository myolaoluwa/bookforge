import type {ReactNode} from 'react'
const scenes={
 editing:'A pencil rests on a marked manuscript.',
 cloth:'Detail of a clothbound book.',
 reading:'An open book in afternoon light.',
 binding:'Linen thread joining folded sections of a book.',
 'study-hardback':'Botanical lettering on the cover of The Space Between Words.',
 'study-pages':'A chapter opening with a small swallow illustration.',
 'study-publishing':'The Art of Stillness in paperback and on an e-reader.',
 'study-paperback':'The Last Tide with an illustrated ocean cover.',
 'study-children':'A fox under the moon on the cover of Fox & Firefly.'
}
export type IntroScene=keyof typeof scenes
export function CinematicIntro({scene,label,title,children}:{scene:IntroScene;label?:string;title:string;children?:ReactNode}){
 const study=scene.startsWith('study-')
 const small='/craft/'+scene+(study?'-small':'-mobile')+'.webp'
 return <section className={'inner-intro inner-intro-'+scene} aria-labelledby="inner-title">
  <figure className="inner-intro-image"><picture><source media="(max-width:760px)" srcSet={small}/><img src={study?small:'/craft/'+scene+'.webp'} alt={scenes[scene]} width={study?840:1600} height={study?840:900} fetchPriority="high"/></picture></figure>
  <div className="wrap inner-intro-content"><div className="inner-intro-copy">
   {label&&<p className="kicker">{label}</p>}
   <h1 id="inner-title">{title}</h1>
   {children&&<div className="inner-intro-description">{children}</div>}
  </div></div>
 </section>
}

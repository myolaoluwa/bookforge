'use client'

import {useRef,useState} from 'react'
import type {FeaturedReview} from '@/lib/bookforge/featured-reviews'
import {Arrow,CTA} from './ui'
import {DocumentLink} from './document-link'

function Quote({review,link}:{review:FeaturedReview;link:boolean}){
 return <figure>
  {review.rating!==undefined&&<div className="review-rating" role="img" aria-label={review.rating+' out of 5 stars'}>
   <span aria-hidden="true">{'★'.repeat(review.rating)}{'☆'.repeat(5-review.rating)}</span>
  </div>}
  <blockquote>“{review.body}”</blockquote>
  <figcaption>
   <strong>{review.title}</strong>
   {review.summary&&<span>{review.summary}</span>}
   {link&&<a className="text-link" href={review.source} target="_blank" rel="noopener noreferrer">Read original review <Arrow/></a>}
  </figcaption>
 </figure>
}

export function ReviewScenes({reviews,standalone,gig}:{reviews:FeaturedReview[];standalone:boolean;gig?:string}){
 const video=useRef<HTMLVideoElement>(null)
 const [started,setStarted]=useState(false)
 const [failed,setFailed]=useState(false)
 const Heading=standalone?'h1':'h2'
 const visible=reviews.slice(0,3)
 const more=reviews.slice(3)
 return <section id="author-reviews" className="author-reviews" aria-labelledby="author-reviews-title">
  <div className="wrap review-feature">
   <Heading id="author-reviews-title">Working with Adele</Heading>
   <div className="review-film">
    <video ref={video} src="/author-review.mp4" poster="/author-review.jpg" preload="none"
     playsInline controls={started} aria-label="Matthew Fiedler’s review of working with Adele"
     onPlay={()=>setStarted(true)} onEnded={()=>setStarted(false)} onError={()=>setFailed(true)}>
     <track kind="captions" src="/author-review.vtt" srcLang="en" label="English" default/>
    </video>
    {failed?<a href="/author-review.mp4">Open video file</a>:!started&&
     <button type="button" aria-label="Play Matthew Fiedler’s review, 57 seconds" onClick={()=>{
      const player=video.current
      if(!player)return
      player.play().then(()=>player.focus()).catch(()=>setStarted(true))
     }}>
      <svg aria-hidden="true" viewBox="0 0 48 48"><circle cx="24" cy="24" r="24"/><path d="M19 15 33 24 19 33Z"/></svg>
      Watch review <span>0:57</span>
     </button>}
   </div>
   <div className="review-story">
    <figure>
     <blockquote>“I really believe she’s been a blessing to my writing career.”</blockquote>
     <figcaption><strong>Matthew Fiedler</strong>
      <span>Author of <cite>Transitions</cite> and <cite>The Genie’s Ring</cite></span>
     </figcaption>
    </figure>
    <DocumentLink className="text-link" href="/portfolio?from=manuscript-editing#copyediting">See Adele’s edits to Chapter 1 <Arrow/></DocumentLink>
   </div>
  </div>
  <div className="paper-section"><div className="wrap review-library">
   <div className="review-collection">{visible.map(review=><Quote key={review.id} review={review} link={!gig}/>)}</div>
   {more.length>0&&<details open={standalone}>
    <summary>More author reviews ({more.length})</summary>
    <div className="review-collection">{more.map(review=><Quote key={review.id} review={review} link={!gig}/>)}</div>
   </details>}
   <div className="review-links">
    {gig&&<a className="text-link" href={gig} target="_blank" rel="noopener noreferrer">Read formatting reviews on Fiverr <Arrow/></a>}
    <CTA>Discuss your book</CTA>
   </div>
  </div></div>
 </section>
}

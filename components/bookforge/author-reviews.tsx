import {optionalEntries} from '@/lib/bookforge/database'
import {featuredFiverrReviews} from '@/lib/bookforge/featured-reviews'
import {ReviewScenes} from './review-scenes'

// Supplied buyer screenshot, separate from the formatting gig.
const returningBuyer = {
 id:'returning-buyer', title:'mfiedler0904', summary:'Returning client',
 body:'I am moving all of my works to her. She is absolutely amazing.',
 rating:5, source:''
}

export async function AuthorReviews({standalone=false}:{standalone?:boolean}){
 const published=(await optionalEntries('testimonials')).filter(review=>
  review.permission_approved && review.body.trim() &&
  typeof review.data.source==='string' && /^https?:\/\//i.test(review.data.source)
 ).slice(0,6).map(({id,title,body,summary,data})=>({id,title,body,summary,source:String(data.source)}))

 return <ReviewScenes standalone={standalone}
  reviews={published.length?published:[returningBuyer,...featuredFiverrReviews]}
  gig={published.length?undefined:featuredFiverrReviews[0].source}/>
}

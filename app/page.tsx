import {StudioData} from '@/components/bookforge/studio-data'
import {SelectedWork} from '@/components/bookforge/selected-work'
import {Opening} from '@/components/bookforge/opening'
import {PublishingPlatforms} from '@/components/bookforge/publishing-platforms'
import {Adele,ServiceIndex,Invitation} from '@/components/bookforge/studio-sections'
import {AuthorReviews} from '@/components/bookforge/author-reviews'
import {metadata as pageMetadata} from '@/lib/bookforge/seo'
export const metadata=pageMetadata('Book design, editing, publishing & marketing','Work with Adele Affie on book editing, formatting, cover design, children’s illustration, animation, publishing, book listings and Goodreads marketing.','/')
export default function Home(){
 return <>
 <StudioData/>
 <Opening/>
 <section className="paper-section"><SelectedWork/></section>
 <ServiceIndex/>
 <PublishingPlatforms/>
 <AuthorReviews/>
 <Adele/>

 <Invitation/>
 </>
}

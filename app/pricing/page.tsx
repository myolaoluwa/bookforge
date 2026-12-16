import {DocumentLink} from '@/components/bookforge/document-link'
import {PageIntro,Arrow,CTA} from '@/components/bookforge/ui'
import {PricingRows} from '@/components/bookforge/trust'
import {priceLabel} from '@/lib/bookforge/trust'
import {services} from '@/lib/bookforge/content'
import {metadata as pageMetadata} from '@/lib/bookforge/seo'
export const metadata=pageMetadata('Project pricing','What affects the cost of book editing and design.','/pricing')

export default async function Pricing({searchParams}:{searchParams:Promise<{service?:string}>}){
 const {service}=await searchParams
 const selected=services.find(s=>s.slug===service)
 return <>
  <PageIntro title={selected?selected.name+' pricing':'Project pricing'}>
   <p>Adele quotes each book individually. Send your word count, the editions you want and your target date. You can leave out the manuscript.</p>
   <CTA service={selected?.slug}>Ask Adele for a quote</CTA>
  </PageIntro>
  <section className="paper-section"><div className="wrap body-section">
   {services.some(s=>priceLabel(s.slug))&&<PricingRows/>}
   <div className="pricing-intro"><h2>What affects the price?</h2><div>
    <p><strong>Editing.</strong> Word count and the kind of editing you need. A final proofread is a different job from revising sentences throughout a draft.</p>
    <p><strong>Design.</strong> Illustrations, tables, footnotes and custom artwork. A cookbook can take longer to lay out than a novel of the same length.</p>
    <p><strong>Formats.</strong> A paperback, a hardcover and a Kindle edition each need their own file checks.</p>
    <p>Your proposal sets out the fee, delivery dates, included revisions and final files before you agree. You pay nothing on this site.</p>
    <DocumentLink className="text-link" href="/sample-proposal">See a sample proposal <Arrow/></DocumentLink>
   </div></div>
  </div></section>
 </>
}

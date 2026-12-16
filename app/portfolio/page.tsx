
import {DocumentLink} from '@/components/bookforge/document-link'
import Image from 'next/image';
import {PageIntro,EmptyState,CTA} from '@/components/bookforge/ui';
import {CopyeditStudy} from '@/components/bookforge/copyedit-study'
import {EditionGallery} from '@/components/bookforge/edition-gallery'
import {SampleViewer} from '@/components/bookforge/sample-viewer';
import {optionalEntries} from '@/lib/bookforge/database';
import {services} from '@/lib/bookforge/content';
import {metadata as pageMetadata} from '@/lib/bookforge/seo';
export const metadata=pageMetadata('Book design & formatting portfolio','Compare a clothbound cover, a typeset spread and a reflowable eBook in this BookForge design study.','/portfolio');
export default async function Portfolio({searchParams}:{searchParams:Promise<{service?:string;q?:string;view?:string;from?:string}>}){const filter=await searchParams;const source=services.find(s=>s.slug===filter.from);const all=await optionalEntries('projects');const entries=all.filter(p=>(!filter.service||(Array.isArray(p.data.services)&&p.data.services.includes(filter.service)))&&(!filter.q||(p.title+' '+p.summary).toLowerCase().includes(filter.q.toLowerCase())));return <><PageIntro title="Selected work">
  <nav className="collection-nav" aria-label="Portfolio sections">
    <a href="#covers">Covers</a><a href="#children">Children’s books</a><a href="#interiors">Book interiors</a><a href="#copyediting">Copyediting</a><a href="#samples">Interactive sample</a>
  </nav>
 </PageIntro>
 <section id="covers" className="paper-section"><div className="wrap collection">
   <h2>Cover design</h2>
   <p>Open a cover for a closer look at the lettering, artwork and composition.</p>
   <EditionGallery/>
 </div></section>
 <section id="children" className="wrap collection">
   <h2>Children’s books</h2>
   <p>Open a Christmas chapter book or a first-day-of-school picture book to see how the text and illustrations share the page.</p>
   <EditionGallery kids/>
 </section>
 <section id="interiors" className="wrap collection">
   <h2>Print interiors</h2>
   <p>Open a book to read two sample pages. Use the arrows to turn the page or select a thumbnail to jump straight to the chapter.</p>
   <EditionGallery print service={source?.slug==='hardcover-formatting'?source.slug:undefined}/>
 </section>
 <CopyeditStudy/>
 <div className="wrap study-heading">
   <h2>The Space Between Words</h2>
   <p>A fictional studio sample. Compare the same chapter in print and as an eBook, or enlarge the cover to inspect the lettering.</p>
 </div><section className="wrap sample-section edition" id="samples"><SampleViewer initial={filter.view}/></section><section className="paper-section"><div className="wrap body-section">{all.length>0&&<><form method="get" className="portfolio-search"><label htmlFor="project-search">Search published projects</label><div className="form-row"><input id="project-search" name="q" defaultValue={filter.q||''} placeholder="Book title or project description"/>{filter.service&&<input type="hidden" name="service" value={filter.service}/>}<button className="button">Search projects</button></div></form><nav className="filter-bar" aria-label="Project filters"><DocumentLink href="/portfolio" aria-current={!filter.service?'page':undefined}>All work</DocumentLink>{services.map(s=><a key={s.slug} href={'/portfolio?'+new URLSearchParams({service:s.slug,q:filter.q||''})} aria-current={filter.service===s.slug?'page':undefined}>{s.name}</a>)}</nav>{entries.length?<><p className="fine-print">{entries.length} published project{entries.length!==1?'s':''}</p><div className="project-grid">{entries.map(item=><article key={item.id} className="project-card">{typeof item.data.cover==='string'&&<Image src={item.data.cover} alt={String(item.data.alt||'')} width={360} height={480}/>}<h2><a href={'/portfolio/'+item.slug}>{item.title}</a></h2><p>{item.summary}</p></article>)}</div></>:<EmptyState title="No matching projects"><DocumentLink href="/portfolio">Clear filters and see all projects</DocumentLink></EmptyState>}</>}<div className="page-end"><h2>{source?'Ask about '+source.name:'What are you working on?'}</h2><CTA service={source?.slug}/></div></div></section></>}

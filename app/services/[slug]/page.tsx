
import {DocumentLink} from '@/components/bookforge/document-link'
import {notFound} from 'next/navigation';
import {CTA,PageIntro,Arrow} from '@/components/bookforge/ui';
import {services} from '@/lib/bookforge/content';
import {metadata,paragraphs} from '@/lib/bookforge/seo';
import {optionalEntries} from '@/lib/bookforge/database';
import {ServiceScope,AuthorProof,ConsultationLink} from '@/components/bookforge/trust';
import {Goodreads} from '@/components/bookforge/goodreads';
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const s=services.find(s=>s.slug===slug);return metadata(s?.name||'Service not found',s?.intro||'Explore BookForge publishing services.','/services/'+slug)}
const visuals={
 'book-cover-design':'study-hardback',
 'paperback-formatting':'study-pages',
 'ebook-formatting':'study-publishing',
 'hardcover-formatting':'binding',
 'book-marketing':'study-paperback',
 'kdp-publishing-preparation':'study-publishing',
 'manuscript-editing':'editing'
} as const
export default async function ServicePage({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const service=services.find(s=>s.slug===slug);if(!service)notFound();if(slug==='goodreads-author-setup')return <Goodreads/>;const overrides=await optionalEntries('services');const saved=overrides.find(e=>e.slug===slug);return <><PageIntro scene={visuals[slug as keyof typeof visuals]||'editing'} title={saved?.title||service.name}><p>{saved?.summary||service.intro}</p><CTA service={slug}/>{slug==='manuscript-editing'&&<DocumentLink className="text-link service-example" href="/portfolio?from=manuscript-editing#copyediting">View a copyedit <Arrow/></DocumentLink>}{(slug.includes('formatting')||slug==='book-cover-design')&&<a className="text-link service-example" href={slug==='book-cover-design'?'/portfolio?from=book-cover-design#covers':'/portfolio?view='+(slug==='ebook-formatting'?'ebook':'print')+'&from='+slug+'#samples'}>View a sample <Arrow/></a>}</PageIntro><section className="paper-section"><div className="wrap detail-grid"><div><h2>What you receive</h2><ul className="deliverables">{service.deliverables.map(d=><li key={d}>{d}</li>)}</ul></div><div><h3>What to send Adele</h3><p>{service.prepare}</p><details className="scope-note"><summary>What to confirm before booking</summary><p>{service.note}</p></details>{saved?.body&&paragraphs(saved.body).map((p,i)=><p key={i}>{p}</p>)}</div></div></section><ServiceScope slug={slug}/><section className="wrap proof-section"><AuthorProof service={slug}/></section><section className="wrap page-end"><h2>Get a quote for your book</h2><CTA service={slug}/><ConsultationLink/><DocumentLink className="text-link" href="/services">Compare all services <Arrow/></DocumentLink></section></>}

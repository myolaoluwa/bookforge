import {PageIntro,Arrow} from '@/components/bookforge/ui';
import {authorResources} from '@/lib/bookforge/resources';
import {metadata as pageMetadata} from '@/lib/bookforge/seo';
export const metadata=pageMetadata('Practical author checklists','Prepare your manuscript brief, review proofs and understand your final book production handoff.','/resources');
export default function Resources(){return <><PageIntro title="Author checklists"><p>Use these guides before you ask for a quote, approve a proof or archive your final files.</p></PageIntro><section className="paper-section"><div className="wrap body-section resource-list">{authorResources.map(r=><article key={r.slug}><h2><a href={'/resources/'+r.slug}>{r.title}</a></h2><p>{r.summary}</p><a className="text-link" href={'/resources/'+r.slug}>Read the checklist <Arrow/></a></article>)}</div></section></>}

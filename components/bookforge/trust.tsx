
import {DocumentLink} from '@/components/bookforge/document-link'
import Image from 'next/image';
import {optionalEntries} from '@/lib/bookforge/database';
import {authorQuestions,consultationUrl,priceLabel,studioProfile} from '@/lib/bookforge/trust';
import {services} from '@/lib/bookforge/content';
import {Arrow,CTA} from './ui';
import {CraftExperience} from './craft-experience';
import {ServiceExample} from './service-example'
import {StudioEnsemble} from './studio-ensemble';

export function AuthorFAQ(){return <section className="paper-section"><div className="wrap faq-layout author-faq"><div><h2>Scope, fees & revisions</h2><DocumentLink className="text-link" href="/working-together">Working together <Arrow/></DocumentLink></div><div>{authorQuestions.map(([q,a])=><details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div></div></section>}
export function ConsultationLink(){const url=consultationUrl();if(!url)return null;return <a className="text-link" href={url||'/consultation'} {...(url?{target:'_blank',rel:'noopener noreferrer'}:{})}>{url?'Choose a conversation time':'Talk about your book'}<Arrow/></a>}
export function ServiceScope({slug}:{slug:string}){
 const details=studioProfile.pricing.find(item=>item.service===slug)
 const price=priceLabel(slug)
 return <section className="paper-section"><div className="wrap service-cost">
  <div>{price&&<p>From {price} · {details?.scope}</p>}
   {details?.turnaround&&<p>{details.turnaround}</p>}
   {details?.revisions&&<p>{details.revisions}</p>}
   <DocumentLink className="text-link" href={'/pricing?service='+slug}>How pricing works <Arrow/></DocumentLink>
  </div>
  <DocumentLink className="text-link" href="/testimonials">Author reviews <Arrow/></DocumentLink>
  <DocumentLink className="text-link" href="/faq">Common questions <Arrow/></DocumentLink>
 </div></section>
}
export async function StudioPeople(){const people=await optionalEntries('team');return <StudioEnsemble people={people.map(person=>({id:person.id,name:person.title,role:String(person.data.role||'In the studio'),summary:person.summary,portrait:typeof person.data.cover==='string'?person.data.cover:undefined,alt:typeof person.data.alt==='string'?person.data.alt:undefined,href:'/team/'+person.slug}))}/>}
export async function AuthorProof({service,standalone=false}:{service?:string;standalone?:boolean}){const all=(await optionalEntries('testimonials')).filter(item=>item.permission_approved);const entries=service?all.filter(e=>Array.isArray(e.data.services)&&e.data.services.includes(service)):all;return <div className="author-proof">{entries.length?entries.slice(0,2).map(item=><figure key={item.id}><blockquote><p>{item.body}</p></blockquote><figcaption>{item.title}{item.summary&&<span>{item.summary}</span>}{typeof item.data.source==='string'&&<a href={item.data.source} target="_blank" rel="noopener noreferrer">Read the original feedback <Arrow/></a>}</figcaption></figure>):service&&!standalone?<ServiceExample slug={service}/>:null}</div>}
export async function SelectedWork(){const work=(await optionalEntries('projects')).slice(0,2);return <div className="selected-work"><div className="trust-heading"><div><p className="kicker">From the studio</p><h2>See the care<br/><em>on the page.</em></h2></div><DocumentLink className="text-link" href="/portfolio">Explore our work <Arrow/></DocumentLink></div>{work.length?<div className="selected-work-grid">{work.map(item=><article key={item.id}>{typeof item.data.cover==='string'&&<Image src={item.data.cover} alt={String(item.data.alt||'')} width={400} height={520}/>}<h3><a href={'/portfolio/'+item.slug}>{item.title}</a></h3><p>{item.summary}</p></article>)}</div>:<><div className="craft-work-grid"><CraftExperience scene="cloth"/><CraftExperience scene="reading"/></div><p className="craft-provenance">An exploration of the craft, not client publications.</p></>}</div>}
export function BookingNextSteps(){return <div className="booking-next"><h2>What happens next?</h2><ol><li>We review the brief and clarify the scope.</li><li>You receive a proposal covering files, cost, timing and reviews.</li><li>Work begins only after the proposal and payment arrangements are agreed.</li></ol>{studioProfile.responseTime&&<p>{studioProfile.responseTime}</p>}<ConsultationLink/><DocumentLink className="text-link" href="/sample-proposal">See a sample proposal <Arrow/></DocumentLink></div>}
export function PricingRows(){return <div className="pricing-rows">{services.map(s=>{const p=studioProfile.pricing.find(item=>item.service===s.slug);const price=priceLabel(s.slug);return <article key={s.slug}><div><h3><a href={'/services/'+s.slug}>{s.name}</a></h3><p>{price?p?.scope:s.category}</p></div><div><strong>{price?'From '+price:'Tailored quote'}</strong><CTA service={s.slug}>Request this service</CTA></div></article>})}</div>}

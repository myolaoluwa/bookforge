import {DocumentLink} from '@/components/bookforge/document-link'
import {ChevronRight} from 'lucide-react'
import Image from 'next/image'
import {inquiryTopics} from '@/lib/bookforge/inquiry-topics'
import {services} from '@/lib/bookforge/content'
import {adeleProfile} from '@/lib/bookforge/team'
import {CTA} from './ui'
const groups=[
 ['Editing & illustration',['Editorial']],
 ['Book design',['Design','Book production']],
 ['Publishing & marketing',['Publishing','Discoverability']]
] as const
export function ServiceIndex(){
 return <section className="wrap chapters">{groups.map(([title,categories])=><div key={title}>
 <h2>{title}</h2>
 {services.filter(s=>categories.some(c=>c===s.category)).map(s=><a key={s.slug} href={'/services/'+s.slug}>{s.name}<ChevronRight aria-hidden="true"/></a>)}
 {inquiryTopics.filter(topic=>categories.some(c=>c===topic.category)).map(topic=><a key={topic.slug} href={'/contact?service='+topic.slug}>{topic.name}<ChevronRight aria-hidden="true"/></a>)}
 </div>)}</section>
}
export function Adele(){
 return <section className="wrap director">
 <Image unoptimized width={480} height={480} src={adeleProfile.portrait} loading="lazy" alt={adeleProfile.alt}/>
 <div><p className="signature">Book designer & studio director</p><h2>Adele Affie</h2>
 <p>A poem with a long last line, a drawing that runs across two pages, a footnote that needs to work on a phone. These are the details I look for when I open a manuscript.</p>
 <DocumentLink className="text-link" href="/team/adele">Meet Adele</DocumentLink></div></section>
}
export function Invitation(){
 return <section className="paper-section"><div className="wrap invitation"><div><h2>What are you writing?</h2><p>For a quote, send your genre, rough word count and preferred formats.</p></div><CTA/></div></section>
}

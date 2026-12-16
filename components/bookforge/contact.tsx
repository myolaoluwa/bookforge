'use client'
import Image from 'next/image'
import {useState,useSyncExternalStore} from 'react'
import {adeleProfile} from '@/lib/bookforge/team'
import {inquiryTopics} from '@/lib/bookforge/inquiry-topics'
import {services,packages} from '@/lib/bookforge/content'
import {Arrow} from './ui'
const prompts: Record<string,string> = {
 'manuscript-editing':'How long is your draft? Mention the genre and any passages you’re unsure about.',
 'ebook-formatting':'What file are you starting with? Mention any images, tables or footnotes.',
 'paperback-formatting':'How long is your manuscript? Include your printer and page size if you know them.',
 'hardcover-formatting':'Which printer and binding are you considering? An approximate page count helps.',
 'book-cover-design':'What’s the book about? Mention your genre, editions and a cover you like.',
 'childrens-books':'What age are you writing for? Tell me about the story, page count and any illustrations you already have.',
 'book-animation':'Which scene would you like to animate? Mention the length and any artwork you already have.',
 'kdp-publishing-preparation':'Which editions are you uploading to KDP? Tell me where you are in the process.',
 'book-marketing':'Who is the book for? Include your genre, launch date and any promotion you’ve tried.',
 'book-listing':'Where will you list the book? Share the title and what you need help writing or updating.',
 'goodreads-author-setup':'Share your book title or public Goodreads link and what you’d like to change.'
}
const subscribe=()=>()=>{}
export function Contact({address,service,tier,ready}:{address:string;service?:string;tier?:string;ready:boolean}){
 const readyToEdit=useSyncExternalStore(subscribe,()=>true,()=>false)
 const selected=[...services,...inquiryTopics].find(s=>s.slug===service)
 const plan=selected?.slug==='goodreads-author-setup'?packages.find(p=>p.slug===tier):undefined
 const subject=selected?selected.name+(plan?' / '+plan.name:''):'My book project'
 const [addressStatus,reportAddress]=useState('')
 const [status,report]=useState('')
 const [name,setName]=useState('')
 const [message,write]=useState('')
 const body='Hello Adele,\n\n'+message.trim()+'\n\n'+name.trim()
 async function copy(text:string,label:string){
  const feedback=text===address?reportAddress:report
  try{await navigator.clipboard.writeText(text);feedback(label+' copied.')}
  catch{feedback('Select the text and copy it manually.')}
 }
 return <div className="wrap correspondence">
 <div><h1>Contact Adele</h1>
 <p>{(selected && prompts[selected.slug]) || 'For a quote, tell me about your book, its rough word count and the formats you have in mind.'}</p>
 <div className="recipient"><Image unoptimized width={480} height={480} src={adeleProfile.portrait} alt={adeleProfile.alt}/><div>Adele Affie<br/><a href={'mailto:'+address}>{address}</a></div></div>
 <button disabled={!readyToEdit} className="copy" onClick={()=>copy(address,'Email address')}>Copy address</button>
 <a className="text-link" href={adeleProfile.source} target="_blank" rel="noopener noreferrer">Find Adele on Fiverr <Arrow/></a>
 <p aria-live="polite">{addressStatus}</p>
 </div>
 <form className="paper-section" onSubmit={e=>{e.preventDefault();if(!name.trim()||!message.trim()){report('Enter your name and a short message.');return}report('Send the draft in your email app. If it didn’t open, copy the message and email it to '+address+'.');location.href='mailto:'+address+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)}}>
 <h2>{subject}</h2><noscript>Email Adele directly using the address on this page. Preparing a draft here requires JavaScript.</noscript>
 <label>Your name<input disabled={!readyToEdit} required autoComplete="name" maxLength={80} value={name} onChange={e=>setName(e.target.value)}/></label>
 <label>What would you like help with?<textarea disabled={!readyToEdit} required maxLength={1000} rows={5} value={message} placeholder={selected ? undefined : "I’ve finished a 65,000-word novel and need a paperback and Kindle edition…"} onChange={e=>{write(e.target.value);report('')}}/></label>
 <p>You’ll review and send this in your email app. You can also copy the message.</p>
 <button disabled={!readyToEdit} className="button">Open email draft <Arrow/></button>
 <button type="button" className="copy" disabled={!readyToEdit||!message.trim()} onClick={()=>copy(subject+'\n\n'+body,'Message')}>Copy message</button>
 <p role="status">{status}</p>
 <a className="text-link" href={'/request-a-proposal?'+new URLSearchParams({service:selected?.slug||'',tier:plan?.slug||''})}>{ready?'Send a detailed inquiry online':'Prepare a downloadable brief'} <Arrow/></a>
 </form></div>
}

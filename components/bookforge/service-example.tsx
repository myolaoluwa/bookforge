import {DocumentLink} from './document-link'
import edits from '@/lib/bookforge/copyedits.json'
import {SelectedWork} from './selected-work'
import {Arrow} from './ui'

const examples:Record<string,{title:string;body:string;link:string;action:string}>={
 'manuscript-editing':{title:'The Genie’s Ring',body:'Matthew Fiedler, Chapter 1. ' + edits[2].note,link:'/portfolio?from=manuscript-editing#copyediting',action:'Compare three edits'},
 'ebook-formatting':{title:'The reader sets the type size',body:'Try enlarging the chapter in our eBook sample. Notice where the lines break and how the heading stays with the opening paragraph.',link:'/portfolio?view=ebook#samples',action:'Try the eBook preview'},
 'kdp-publishing-preparation':{title:'A listing that opens with the story',body:'An example for our fictional book, The Space Between Words. The first lines of a listing can give a reader the central mystery without revealing the answer.',link:'/resources/understand-your-handoff',action:'Check your publishing files'},
 'book-marketing':{title:'Who would pick up this book?',body:'For our fictional story about Ada, one starting point is a book club that reads family mysteries. A useful launch idea is a short reading paired with a discussion question.',link:'/portfolio?view=print#samples',action:'Read the story'},
 'goodreads-author-setup':{title:'One author, several editions',body:'Start with the name on each cover. A missing middle initial or an old pen name is worth flagging when you review the books attached to your profile.',link:'/contact?service=goodreads-author-setup',action:'Ask about your listings'}
}
export function ServiceExample({slug}:{slug:string}){
 if(['book-cover-design','paperback-formatting','hardcover-formatting'].includes(slug)) return <SelectedWork service={slug}/>
 const example=examples[slug]
 if(!example)return null
 return <div className="work-note">
  <div><h2>{example.title}</h2>
  <DocumentLink className="text-link" href={example.link.replace('#samples','&from='+slug+'#samples')}>{example.action} <Arrow/></DocumentLink></div>
  <div>
   {slug==='manuscript-editing'&&<blockquote>{edits[2].after}</blockquote>}
   {slug==='kdp-publishing-preparation'&&<blockquote>A letter arrives at Ada’s house. It’s addressed to the house itself, in a handwriting she knows by heart.</blockquote>}
   {slug==='book-marketing'&&<blockquote>If a letter came addressed to your childhood home, who would you trust to open it?</blockquote>}
   <p>{example.body}</p>
  </div>
 </div>
}

import Image from 'next/image'
import {covers} from '@/lib/bookforge/editions'
import {DocumentLink} from './document-link'
import {Arrow} from './ui'

const shelf = ['exodus','weaver','blueprint'].flatMap(id => covers.filter(book => book.id === id))

export function SelectedWork({service}: {service?: string}) {
  const print = service === 'paperback-formatting' || service === 'hardcover-formatting'
  const hardcover = service === 'hardcover-formatting'
  const sample = hardcover ? 'blueprint-hardcover' : 'through-you'
  const path = '/portfolio' + (service ? '?from=' + service : '')
  return <div className="wrap selected-work">
    <div>
      <h2>{print ? 'Inside the book' : service ? 'Covers in detail' : 'Selected work'}</h2>
      <p>{print ? 'Compare the opening pages of seven books. See how a part divider, chapter list or subtitle fits the page.' :
        service ? 'See how the title and author credit sit alongside a portrait, an illustration or a landscape.' :
        'Explore children’s books, full cover wraps and print interiors, or compare three sentences before and after copyediting.'}</p>
      <DocumentLink className="text-link" href={path + (print ? '#interiors' : '#covers')}>{print ? 'Browse book interiors' : service ? 'Browse cover designs' : 'View the portfolio'} <Arrow/></DocumentLink>
      {!service && <DocumentLink className="text-link kids-link" href="/portfolio#children">Children’s books <Arrow/></DocumentLink>}
    </div>
    {print ? <DocumentLink className="edition-pair" href={path + '#interiors'} aria-label="Explore print samples">
      <Image unoptimized width={hardcover ? 700 : 690} height={1050} loading="lazy" src={'/editions/' + sample + '.webp'} alt={hardcover ? 'The Blueprint Philosophy, title page' : 'Through You to You, title page'}/>
      <Image unoptimized width={hardcover ? 700 : 690} height={1050} loading="lazy" src={'/editions/' + sample + '-sample-1.webp'} alt="Chapter opening"/>
    </DocumentLink> :
    <div className="edition-shelf">
      {shelf.map(book => <a key={book.id} href={path + '#' + book.id} aria-label={'Find ' + book.title + ' in the portfolio'}>
        <Image unoptimized width={book.width} height={book.height} loading="lazy" fetchPriority="low" src={'/editions/' + book.id + '-shelf.webp'} alt={book.title}/>
      </a>)}
    </div>}
  </div>
}

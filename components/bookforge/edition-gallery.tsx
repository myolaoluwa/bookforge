'use client'

import Image from 'next/image'
import {useRef, useState, useSyncExternalStore} from 'react'
import {ChevronLeft, ChevronRight, Maximize2, X} from 'lucide-react'
import {childrensBooks, covers, interiors, type Edition} from '@/lib/bookforge/editions'

function pagesFor(book: Edition) {
  const pages: NonNullable<Edition['picturePages']> = [{suffix: '', label: book.id === 'scrambled' ? 'Cover' : book.id === 'doubt' ? 'Part divider' : 'Title page', alt: book.alt}]
  if (book.picturePages) return [...pages, ...book.picturePages]
  if (book.contents) pages.push({suffix: '-contents', label: 'Contents', alt: book.contents})
  if (book.excerpt) {
    const {heading, start} = book.excerpt
    for (const offset of [0, 1]) {
      const label = start === null ? 'Sample ' + (offset + 1) : 'Page ' + (start + offset)
      pages.push({suffix: '-sample-' + (offset + 1), label, alt: heading + ', ' + label})
    }
  }
  return pages
}

const subscribe = () => () => {}
export function EditionGallery({print = false, service, kids = false}: {print?: boolean; service?: string; kids?:boolean}) {
  const ready = useSyncExternalStore(subscribe,()=>true,()=>false)
  const dialog = useRef<HTMLDialogElement>(null)
  const [current, choose] = useState<Edition>()
  const [page, setPage] = useState(0)
  const pages = current ? pagesFor(current) : []
  function turn(next: number) {
    if (next < 0 || next >= pages.length) return
    setPage(next)
    if (dialog.current) dialog.current.scrollTop = 0
  }
  const [expanded, expand] = useState(false)
  const active = pages[page]
  const readable = print || kids
  const books = kids ? childrensBooks : print ? interiors : covers
  const topic = kids ? 'childrens-books' : service || (print ? 'paperback-formatting' : 'book-cover-design')
  return <>
    <div data-ready={ready} className={'edition-list' + (kids ? ' children-list' : print ? ' print-list' : '')}>
      {books.map(book => <a key={book.id} id={book.id} className={book.wrap ? "edition-item jacket-feature" : "edition-item"}
        href={'/editions/' + book.id + '.webp'} aria-haspopup="dialog"
        onClick={event => {
          if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !dialog.current) return
          event.preventDefault()
          expand(false)
          choose(book)
          setPage(0)
          dialog.current.showModal()
          dialog.current.scrollTop = 0
        }}>
        <div className="edition-art" aria-hidden="true">
          <Image unoptimized width={book.width} height={book.height} loading="lazy" src={'/editions/' + book.id + '.webp'} alt={book.alt}/>
          {book.picturePages && <Image unoptimized width={book.width} height={book.height} loading="lazy"
            src={'/editions/' + book.id + book.picturePages[1].suffix + '.webp'} alt={book.picturePages[1].alt}/>}
          {book.excerpt && <Image unoptimized width={book.width} height={book.height} loading="lazy"
            src={'/editions/' + book.id + '-sample-1.webp'} alt={book.excerpt.heading}/>}
        </div>
        {book.wrap ? <div className="jacket-caption">
          <span>Full cover wrap</span>
          <h3>{book.title}</h3>
          <span>{book.credit}</span>
          <p>Look closely at the name crossed off the list. The first clue is on the cover.</p>
          <span className="text-link">Inspect the wrap <Maximize2 aria-hidden="true"/></span>
        </div> : <>
          <h3><span className="sr-only">View </span>{book.title}<Maximize2 aria-hidden="true"/></h3>
          <span>{book.credit}</span>
        </>}
      </a>)}
    </div>
    <dialog className="edition-dialog" data-wrap={current?.wrap || active?.suffix === '-wrap'} onKeyDown={event => {
        if (expanded || !readable || event.altKey || event.ctrlKey || event.metaKey) return
        if (event.key === 'ArrowLeft') turn(page - 1)
        if (event.key === 'ArrowRight') turn(page + 1)
      }} ref={dialog} aria-label={current?.title || 'Book preview'}
      onClick={event => {if(event.target === event.currentTarget) dialog.current?.close()}}>
      <div className="edition-detail">
        <button className="edition-close" aria-label="Close preview" onClick={() => dialog.current?.close()}><X/></button>
        {current && <>
          <div className="edition-full">
            <div className="edition-viewport" data-expanded={expanded} key={current.id + page + expanded}
              tabIndex={expanded ? 0 : undefined} role="region" aria-label="Artwork">
              <Image unoptimized width={active.width ?? current.width} height={active.height ?? current.height} src={'/editions/' + current.id + active.suffix + '.webp'} alt={pages[page].alt}/>
            </div>
            <div className="edition-controls">
              {readable && <button aria-label="Previous page" aria-disabled={page === 0} onClick={() => turn(page - 1)}><ChevronLeft/></button>}
              <button className="edition-zoom" aria-pressed={expanded} onClick={() => expand(!expanded)}>
                {expanded ? 'Fit to screen' : 'Enlarge image'}
              </button>
              {readable && <button aria-label="Next page" aria-disabled={page === pages.length - 1} onClick={() => turn(page + 1)}><ChevronRight/></button>}
            </div>
          </div>
          <div className="edition-info">
            <h2>{current.title}</h2>
            <p>{current.credit}</p>
            {readable && <div className="edition-reader">
              <p aria-live="polite">{current.excerpt?.heading ?? 'Selected pages'} <span className="sr-only">{active.label}</span></p>
              <div className="edition-pages" role="group" aria-label="Interior pages">
                {pages.map((item, i) => <button key={item.suffix} aria-pressed={i === page} onClick={() => turn(i)}>
                  <Image unoptimized width={item.width ?? current.width} height={item.height ?? current.height} src={'/editions/' + current.id + item.suffix + '.webp'} alt=""/>
                  {item.label}
                </button>)}
              </div>
            </div>}
            <p>{current.detail}</p>
            <a className="button" href={'/contact?service=' + (current.id === 'blueprint-hardcover' ? 'hardcover-formatting' : topic)}>{kids ? 'Discuss a children’s book' : print ? 'Ask about formatting' : 'Discuss your cover'}</a>
          </div>
        </>}
      </div>
    </dialog>
  </>
}

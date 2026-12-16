'use client'

import {useState,useSyncExternalStore} from 'react'
import edits from '@/lib/bookforge/copyedits.json'
import {CTA} from './ui'

function EditedLine({edit}: {edit: typeof edits[number]}) {
  let start = 0
  const parts = []
  for (const change of edit.changes) {
    const index = edit.after.indexOf(change, start)
    const prefix = edit.after.slice(start, index)
    start = index + change.length
    parts.push(<span key={change}>{prefix}<mark>{change}</mark></span>)
  }
  return <>{parts}{edit.after.slice(start)}</>
}

const subscribe=()=>()=>{}
export function CopyeditStudy(){
  const ready=useSyncExternalStore(subscribe,()=>true,()=>false)
  const [edit, select] = useState(edits[0])
  return <section className="paper-section" id="copyediting" aria-labelledby="edit-title">
    <div className="wrap edit-study">
      <div>
        <h2 id="edit-title">Copyediting</h2>
        <h3>The Genie’s Ring</h3>
        <p>Matthew Fiedler · Chapter 1</p>
        <p>In the opening scene, Sumeema is trapped inside a gold ring. Compare three sentences from the author’s draft with the delivered copyedit.</p>
        <CTA service="manuscript-editing">Ask about copyediting</CTA>
      </div>
      <div>
        <div className="edit-options" role="group" aria-label="Choose a sentence">
          {edits.map(item => <button key={item.label} type="button" disabled={!ready} aria-pressed={item===edit} onClick={()=>select(item)}>{item.label}</button>)}
        </div>
        <div aria-live="polite" aria-atomic="true">
          <div className="edit-lines">
            <div><h4>Original draft</h4><blockquote>{edit.before}</blockquote></div>
            <div><h4>After copyediting</h4><blockquote><EditedLine edit={edit}/></blockquote></div>
          </div>
          <p className="edit-note">{edit.note}</p>
        </div>
      </div>
    </div>
  </section>
}

export const paragraphs=[
 'At the bottom of the postbag, under the bills and the seed catalogues, was a letter addressed to the house.',
 'No name. Just the blue door, the breadfruit tree, and the road that ran down to the ferry. Somebody had drawn a map in the corner where the stamp should have been.',
 'Ada set it on the kitchen table and put the kettle on. She knew the handwriting. For eleven years she had copied it onto labels for the jars of pepper sauce her mother sold at the market.',
 'By the time the water boiled, the envelope was open.',
 'Inside was a single key and a square of paper, folded twice.',
 '“You were right about the piano.”'
]

export const chapter=<><span className="sample-running">The Space Between Words</span><h3>The letter</h3></>

export function PrintSpread(){
 return <div className="sample-spread">
     <article>{chapter}{paragraphs.slice(0,2).map(p=><p key={p}>{p}</p>)}<span className="sample-page-number">6</span></article>
     <article><span className="sample-running">The letter</span>{paragraphs.slice(2).map(p=><p key={p}>{p}</p>)}<span className="sample-page-number">7</span></article>
    </div>
}

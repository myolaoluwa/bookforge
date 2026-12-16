'use client';
import {DocumentLink} from '@/components/bookforge/document-link'

export default function ErrorPage({reset}:{reset:()=>void}){return <section className="wrap page-end"><h1>A pause in the story.</h1><p>This page could not load. Please try again. Your inquiry has not been submitted by this page.</p><button className="button" onClick={reset}>Try this page again</button><DocumentLink className="text-link" href="/">Return to the studio</DocumentLink></section>}

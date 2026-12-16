import type { ReactNode } from 'react';
import {CinematicIntro,type IntroScene} from './cinematic-intro';
export function Arrow({down=false}:{down?:boolean}){return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d={down?'M12 4v16m-6-6 6 6 6-6':'M5 19 19 5M5 5h14v14'}/></svg>}
export function Mark(){return <svg viewBox="0 0 54 48" aria-hidden="true"><image href="/brand/binding.svg" width="54" height="48"/></svg>}
export function BrandLogo({id}:{id?:string}){return <span className="folio-logo" id={id}><Mark/>BookForge</span>}
export function CTA({children='Contact Adele',service,tier,secondary=false}:{children?:ReactNode;service?:string;tier?:string;secondary?:boolean}){const query=new URLSearchParams();if(service)query.set('service',service);if(tier)query.set('tier',tier);return <a className={secondary?'button secondary':'button'} href={'/contact'+(query.size?'?'+query:'')}>{children}<Arrow/></a>}
export function PageIntro({label,title,children,scene}:{label?:string;title:string;children?:ReactNode;scene?:IntroScene}){if(scene)return <CinematicIntro scene={scene} label={label} title={title}>{children}</CinematicIntro>;return <section className="page-intro wrap">{label&&<p className="kicker">{label}</p>}<h1>{title}</h1>{children&&<div className="intro-copy">{children}</div>}</section>}
export function EmptyState({title,children}:{title:string;children:ReactNode}){return <div className="empty-state"><Mark/><h2>{title}</h2><p>{children}</p></div>}

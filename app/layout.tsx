
import {DocumentLink} from '@/components/bookforge/document-link'
import type {Metadata} from 'next';
import {metadata as pageMetadata} from '@/lib/bookforge/seo';
import {site} from '@/lib/bookforge/config';
import {Header} from '@/components/bookforge/shell';
import {BrandLogo} from '@/components/bookforge/ui';
import './globals.css';
import './editorial.css';
import './cinematic.css';
import './trust.css';
import './responsive.css';
import './ensemble.css';
import './craft.css';
import './inner-cinema.css';
import './platforms.css';
import './reviews.css';
import './studio.css';
import './editions.css';
export const metadata:Metadata={...pageMetadata('BookForge Publishing Studio','Book editing, formatting, cover design and publishing support for independent authors.','/'),title:{default:'BookForge | Publishing Services for Independent Authors',template:'%s | BookForge'},applicationName:site.name,referrer:'strict-origin-when-cross-origin'};
export const viewport={themeColor:'#0c201d',viewportFit:'cover'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><head><link rel="icon" type="image/png" sizes="32x32" href="/brand/tab-32.png"/><link rel="icon" type="image/svg+xml" sizes="any" href="/favicon.svg?v=bf1"/><link rel="apple-touch-icon" sizes="180x180" href="/brand/tab-touch.png"/><link rel="preload" href="/fonts/manrope-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous"/><link rel="preload" href="/fonts/cormorant-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous"/></head><body><a className="skip" href="#main">Skip to content</a><Header/><main id="main">{children}</main><footer className="site-footer wrap"><div><DocumentLink href="/" className="wordmark" aria-label="BookForge home"><BrandLogo id="footer-brand"/></DocumentLink><p>Book design and publishing<br/>for independent authors.</p></div><div><span className="footer-label">The studio</span><DocumentLink href="/services">Publishing services</DocumentLink><DocumentLink href="/portfolio">Book samples</DocumentLink><DocumentLink href="/process">How a project works</DocumentLink><DocumentLink href="/pricing">Scope & pricing</DocumentLink><DocumentLink href="/working-together">Working together</DocumentLink><DocumentLink href="/about">About BookForge</DocumentLink></div><div><span className="footer-label">For authors</span><DocumentLink href="/contact">Contact Adele</DocumentLink><a href={'mailto:'+site.contact}>{site.contact}</a><DocumentLink href="/resources">Author resources</DocumentLink><DocumentLink href="/faq">Frequently asked questions</DocumentLink><DocumentLink href="/testimonials">Client reviews</DocumentLink></div><div className="footer-bottom"><span>© {new Date().getFullYear()} BookForge Publishing Studio</span><div><DocumentLink href="/privacy">Privacy</DocumentLink><DocumentLink href="/terms">Terms</DocumentLink><DocumentLink href="/cookies">Cookies</DocumentLink><DocumentLink href="/accessibility">Accessibility</DocumentLink></div></div></footer></body></html>}

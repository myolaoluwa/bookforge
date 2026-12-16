import {describe,it,expect} from 'vitest'
import {publicRoutes,type Entry} from '../../lib/bookforge/content'
import {authorMetadata} from '../../lib/bookforge/metadata-copy'
import {metadata} from '../../lib/bookforge/seo'
import {site} from '../../lib/bookforge/config'
import {sitemapEntries} from '../../app/sitemap'

const entry=(slug:string,changes:Partial<Entry>={}):Entry=>({id:slug,slug,title:'A real book',summary:'A specific account of this book project.',body:'The author approved the manuscript and cover for display.',status:'published',permission_approved:true,data:{cover:'/media/cover',alt:'The approved cover',deliverables:['Print cover']},seo_title:null,seo_description:null,updated_at:'2026-12-01T00:00:00Z',...changes})

describe('public search pages',()=>{
 it('has distinct search copy for every planned indexable route',()=>{
  const paths=publicRoutes.filter(path=>!['/request-a-proposal','/insights'].includes(path))
  expect(paths.filter(path=>!authorMetadata[path])).toEqual([])
  expect(new Set(paths.map(path=>authorMetadata[path].title)).size).toBe(paths.length)
  expect(new Set(paths.map(path=>authorMetadata[path].description)).size).toBe(paths.length)
 })
 it('keeps canonical, Open Graph and social URLs on the configured origin',()=>{
  for(const path of publicRoutes){
   const result=metadata('Fallback','Fallback description',path)
   expect(result.alternates?.canonical).toBe(site.origin+path)
   expect(result.openGraph?.url).toBe(site.origin+path)
   expect(result.openGraph?.images).toBeTruthy()
  }
 })
 it('includes only approved, substantive CMS records in the sitemap',()=>{
  const entries=sitemapEntries(
   [entry('approved'),entry('unapproved',{permission_approved:false}),entry('empty',{body:''})],
   [entry('useful-article',{data:{}})],
   [entry('editor',{data:{}})]
  )
  const urls=entries.map(item=>item.url)
  expect(urls).toContain(site.origin+'/portfolio/approved')
  expect(urls).toContain(site.origin+'/insights/useful-article')
  expect(urls).toContain(site.origin+'/insights')
  expect(urls).toContain(site.origin+'/team/editor')
  expect(urls).not.toContain(site.origin+'/portfolio/unapproved')
  expect(urls).not.toContain(site.origin+'/portfolio/empty')
  expect(urls).not.toContain(site.origin+'/request-a-proposal')
  expect(new Set(urls).size).toBe(urls.length)
  expect(entries.find(item=>item.url===site.origin+'/portfolio/approved')?.lastModified).toBe('2026-12-01T00:00:00.000Z')
 })
})

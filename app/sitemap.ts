import {site} from '@/lib/bookforge/config'
import {publicRoutes} from '@/lib/bookforge/content'
import {optionalEntries} from '@/lib/bookforge/database'
import {adeleProfile} from '@/lib/bookforge/team'
import type {Entry} from '@/lib/bookforge/content'

export function sitemapEntries(projects:Entry[],articles:Entry[],people:Entry[]){
 const paths=new Map<string,string|undefined>()
 for(const path of publicRoutes){
  if(path!=='/request-a-proposal'&&path!=='/insights')paths.set(path,undefined)
 }
 paths.set('/team/'+adeleProfile.slug,undefined)
 for(const [prefix,entries] of [['/portfolio/',projects],['/insights/',articles],['/team/',people]] as const){
  for(const entry of entries){
   if(entry.status!=='published'||!entry.title.trim()||!entry.summary.trim()||!entry.body.trim()||!entry.slug.match(/^[a-z0-9]+(?:-[a-z0-9]+)*$/))continue
   if((prefix==='/portfolio/'||prefix==='/team/')&&!entry.permission_approved)continue
   if(prefix==='/portfolio/'&&(!entry.data.cover||!entry.data.alt||!Array.isArray(entry.data.deliverables)||!entry.data.deliverables.length))continue
   const date=new Date(entry.updated_at)
   paths.set(prefix+entry.slug,Number.isFinite(date.getTime())?date.toISOString():undefined)
  }
 }
 if([...paths.keys()].some(path=>path.startsWith('/insights/')))paths.set('/insights',undefined)
 return [...paths].map(([path,lastModified])=>({url:site.origin+path,...(lastModified?{lastModified}: {})}))
}

export default async function sitemap(){
 if(!site.indexable)return []
 const [projects,articles,people]=await Promise.all([
  optionalEntries('projects'),optionalEntries('articles'),optionalEntries('team')
 ])
 return sitemapEntries(projects,articles,people)
}

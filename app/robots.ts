import {site} from '@/lib/bookforge/config'
export default function robots(){
 const rules=site.indexable
  ? {userAgent:'*',allow:'/',disallow:['/admin','/api/']}
  : {userAgent:'*',disallow:'/'}
 return {rules,sitemap:site.origin+'/sitemap.xml'}
}

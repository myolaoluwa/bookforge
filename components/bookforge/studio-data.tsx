import {site} from '@/lib/bookforge/config'
import {adeleProfile} from '@/lib/bookforge/team'
import {services} from '@/lib/bookforge/content'

export function StudioData(){
 const organization=site.origin+'/#studio'
 const director=site.origin+'/team/adele#person'
 const data={'@context':'https://schema.org','@graph':[
  {'@type':'WebSite',url:site.origin+'/',name:'BookForge',publisher:{'@id':organization}},
  {'@type':'Organization','@id':organization,name:site.name,url:site.origin+'/',
   logo:site.origin+'/brand/binding-touch.png',email:site.contact,
   hasOfferCatalog:{'@type':'OfferCatalog',name:'Publishing services',itemListElement:services.map(s=>({
    '@type':'Offer',itemOffered:{'@type':'Service',name:s.name,url:site.origin+'/services/'+s.slug}
   }))}},
  {'@type':'Person','@id':director,name:adeleProfile.name,url:site.origin+'/team/adele',
   image:site.origin+adeleProfile.portrait,jobTitle:adeleProfile.role,worksFor:{'@id':organization},sameAs:[adeleProfile.source]}
 ]}
 return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(data).replace(/</g,'\\u003c')}}/>
}

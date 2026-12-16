import type {ComponentPropsWithoutRef} from 'react'

// Use a full document navigation for public pages. Vinext client transitions
// can stall when loading a different server-rendered route.
export function DocumentLink(props:ComponentPropsWithoutRef<'a'> & {href:string}){
 return <a {...props}/>
}

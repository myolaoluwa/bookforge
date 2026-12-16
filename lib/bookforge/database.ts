import { createServerClient } from '@supabase/ssr';
import { createClient } from '@supabase/supabase-js';
import { cookies } from 'next/headers';
import { backendReady } from './config';
import type { Entry, Resource } from './content';

export async function sessionClient(){
 if(!backendReady())return null;
 const jar=await cookies();
 return createServerClient(process.env.SUPABASE_URL!,process.env.SUPABASE_ANON_KEY!,{cookieOptions:{httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:'lax',path:'/'},cookies:{getAll:()=>jar.getAll(),setAll:values=>{try{values.forEach(({name,value,options})=>jar.set(name,value,options))}catch{/* RSC reads cannot refresh cookies; API requests refresh. */}}}});
}
export function serviceClient(){
 if(!backendReady()||!process.env.SUPABASE_SERVICE_ROLE_KEY)return null;
 return createClient(process.env.SUPABASE_URL!,process.env.SUPABASE_SERVICE_ROLE_KEY,{auth:{persistSession:false,autoRefreshToken:false}});
}
export async function adminIdentity(){
 const db=await sessionClient();if(!db)return null;
 const {data:{user},error}=await db.auth.getUser();if(error||!user)return null;
 const {data:profile}=await db.from('profiles').select('role,status,display_name').eq('id',user.id).eq('status','active').maybeSingle();
 if(!profile)return null;return {db,user,role:profile.role as 'owner'|'editor'|'viewer',name:profile.display_name as string};
}
export async function published(resource:Resource,signal?:AbortSignal):Promise<Entry[]>{
 if(!backendReady())return [];
 const db=createClient(process.env.SUPABASE_URL!,process.env.SUPABASE_ANON_KEY!,{auth:{persistSession:false}});
 const query=db.from(resource).select('*').eq('status','published').order('updated_at',{ascending:false}).limit(100);
 const {data,error}=await (signal?query.abortSignal(signal):query);
 if(error)throw new Error('Published content is temporarily unavailable');return (data||[]) as Entry[];
}

// Keep built-in studies, profiles and service copy usable during a CMS outage.
// Individual project and article routes still surface errors instead of false 404s.
export async function optionalEntries(resource:Resource):Promise<Entry[]>{
 try{return await published(resource,AbortSignal.timeout(2500))}
 catch{console.warn('Using local studio content for',resource);return []}
}

import {authorMetadata} from './metadata-copy';
import socialCards from './share-cards.json';
export {socialCards};
export type SocialCard=keyof typeof socialCards;
export function socialCardFor(path:string):SocialCard{
 if(path==='/portfolio'||path.startsWith('/portfolio/'))return 'portfolio';
 if(path.startsWith('/resources')||path.startsWith('/insights'))return 'resources';
 if(path==='/services/manuscript-editing')return 'editing';
 if(path==='/services/book-cover-design')return 'covers';
 if(path==='/services/goodreads-author-setup'||path==='/services/book-marketing')return 'discovery';
 if(/^\/services\/(ebook|paperback|hardcover)-formatting$/.test(path)||path==='/services/kdp-publishing-preparation')return 'formatting';
 return 'home';
}
export function socialCopyFor(path:string,title:string,description:string){
 const copy=authorMetadata[path];
 return {title:copy?.shareTitle||copy?.title||title,description:copy?.description||description};
}

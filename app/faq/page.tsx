import {PageIntro,CTA} from '@/components/bookforge/ui';
import {AuthorFAQ} from '@/components/bookforge/trust';
import {metadata as pageMetadata} from '@/lib/bookforge/seo';

export const metadata=pageMetadata('Frequently asked questions','Answers to common questions about editing, book design, publishing preparation, pricing and working with BookForge.','/faq');

export default function FAQ(){return <>
 <PageIntro title="Frequently asked questions"/>
 <AuthorFAQ/>
 <section className="wrap page-end"><h2>Ask about your own manuscript</h2><CTA/></section>
</>}

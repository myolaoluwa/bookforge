import {ServiceIndex} from '@/components/bookforge/studio-sections'
import {PublishingPlatforms} from '@/components/bookforge/publishing-platforms'
import {PageIntro,CTA} from '@/components/bookforge/ui';

import {metadata as pageMetadata} from '@/lib/bookforge/seo';
export const metadata=pageMetadata('Publishing services for independent authors','Compare editing, ebook and print formatting, cover design, KDP preparation, book marketing and Goodreads author support.','/services');
export default function Services(){return <><PageIntro scene="study-children" title="Publishing services"><p>Choose one service or combine several. If you already have a cover or an edited manuscript, tell me what’s finished.</p></PageIntro><ServiceIndex/><PublishingPlatforms/><section className="wrap page-end"><h2>Which service fits your draft?</h2><p>Tell me what you’ve finished and where you’re stuck. A few sentences are enough.</p><CTA/></section></>}

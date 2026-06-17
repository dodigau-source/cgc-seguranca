import ScrollExpandMedia from '@/components/ui/scroll-expansion-hero';
import { HeroIntro } from '@/components/sections/hero-intro';
import { Services } from '@/components/sections/services';
import { WhyUs } from '@/components/sections/why-us';
import { SecurityHighlight } from '@/components/sections/security-highlight';
import { Reviews } from '@/components/sections/reviews';
import { CTA } from '@/components/sections/cta';
import { Contact } from '@/components/sections/contact';
import { SiteFooter } from '@/components/sections/site-footer';
import { images } from '@/lib/images';

export default function Home() {
  return (
    <main id="top">
      <ScrollExpandMedia
        mediaType="image"
        mediaSrc={images.heroMedia}
        bgImageSrc={images.heroBg}
        title="CGC Segurança & Serviços"
        date="São José dos Campos – SP"
        scrollToExpand="Role para explorar ↓"
      >
        <HeroIntro />
      </ScrollExpandMedia>

      <Services />
      <WhyUs />
      <SecurityHighlight />
      <Reviews />
      <CTA />
      <Contact />
      <SiteFooter />
    </main>
  );
}

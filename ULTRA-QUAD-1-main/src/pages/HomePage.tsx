import { useEffect } from 'react';
import { HomeHero } from '../components/home/HomeHero';
import { ExperiencesGrid } from '../components/ExperiencesGrid';
import { LandscapeSection } from '../components/home/LandscapeSection';
import { DetailsBlock } from '../components/DetailsBlock';
import { Gallery } from '../components/Gallery';
import { SocialSection } from '../components/SocialSection';
import { SectionHeading } from '../components/ui/SectionHeading';
import { ButtonLink } from '../components/ui/Button';
import { GALLERY_IMAGES } from '../data';

export function HomePage() {
  useEffect(() => {
    document.title = 'Ultra Quad Marrakech — Desert Adventure Experiences';
  }, []);

  return (
    <>
      <HomeHero />

      {/* Choose your experience */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Six ways to ride"
            title="Choose your experience"
            description="Six ways to meet the Moroccan landscape — from quad and buggy to camel, balloon, motocross and paragliding."
          />
          <ButtonLink to="/experiences" variant="outline" className="shrink-0">
            All experiences
          </ButtonLink>
        </div>
        <div className="mt-12">
          <ExperiencesGrid />
        </div>
      </section>

      <LandscapeSection />

      {/* Details */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <SectionHeading
          eyebrow="Practical"
          title="How it works"
          description="Locally run, fully organized, and easy to book — with hotel pickup and a fast WhatsApp reply."
        />
        <div className="mt-12">
          <DetailsBlock />
        </div>
      </section>

      {/* Gallery */}
      <section className="border-t border-line bg-panel/40 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading
            eyebrow="Gallery"
            title="Scenes from the desert"
            description="Tap any frame to view it full-screen — use the arrows or swipe to browse."
          />
          <div className="mt-12">
            <Gallery images={GALLERY_IMAGES} columns={4} />
          </div>
        </div>
      </section>

      {/* Social */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <SectionHeading
          eyebrow="Follow the adventure"
          title="Find us online"
        />
        <div className="mt-10">
          <SocialSection />
        </div>
      </section>
    </>
  );
}

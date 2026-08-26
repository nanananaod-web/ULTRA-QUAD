import { useEffect } from 'react';
import { PageHeader } from '../components/ui/PageHeader';
import { ExperiencesGrid } from '../components/ExperiencesGrid';

export function ExperiencesPage() {
  useEffect(() => {
    document.title = 'Experiences — Ultra Quad Marrakech';
  }, []);

  return (
    <>
      <PageHeader
        eyebrow="The Directory"
        title="Choose your experience"
        description="Six ways to meet the Moroccan landscape. Pick an experience to see its packages, what's included, and how to book."
      />
      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
        <ExperiencesGrid />
      </section>
    </>
  );
}

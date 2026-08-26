import { EXPERIENCES } from '../data';
import { ExperienceCard } from './ExperienceCard';

export function ExperiencesGrid() {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {EXPERIENCES.map((exp) => (
        <ExperienceCard key={exp.slug} experience={exp} />
      ))}
    </div>
  );
}

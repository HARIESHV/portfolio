import { profile } from '../../data/profile';
import { Section } from '../ui/Section';
import { TimelineExplorer } from './TimelineExplorer';

const { education } = profile;

export const educationItems = [
  {
    id: 'edu-btech-it',
    navTitle: 'B.Tech Information Technology',
    organization: education.institution,
    navMeta: '2024 – 2028 · Currently pursuing',
    kind: 'Education',
    title: 'B.Tech – Information Technology',
    duration: education.duration,
    location: education.location,
    status: education.status,
    icon: 'GraduationCap',
    description: `Currently pursuing a B.Tech in Information Technology at ${education.institution}.`,
    listTitle: 'Academic focus',
    points: [
      'Full Stack Web Development',
      'Generative AI',
      'Artificial Intelligence',
      'Software Development',
      'Database Technologies',
      'Cloud & Modern Web Technologies',
    ],
    tags: [
      'Generative AI',
      'Artificial Intelligence',
      'Full Stack Development',
      'Databases',
      'Cloud Technologies',
    ],
  },
];

export function Education() {
  return (
    <Section id="education" labelledBy="education-heading" surface="cream" reveal>
      <header className="max-w-[48rem]">
        <h2
          id="education-heading"
          className="text-3xl font-bold uppercase leading-[1.2] tracking-[0.06em] text-[#292820] sm:text-4xl"
        >
          Education
        </h2>
        <p className="mt-3 max-w-[62ch] text-base leading-relaxed text-[#716B60] sm:text-[1.0625rem]">
          My academic journey and technical foundation.
        </p>
      </header>
      <TimelineExplorer id="education" label="Education entries" entries={educationItems} />
    </Section>
  );
}

export default Education;

import { certificates } from '../../data/certificates';
import { Section } from '../ui/Section';
import { TimelineExplorer } from './TimelineExplorer';


const fullStackProgram = certificates.find((certificate) => certificate.id === 'full-stack-development');
const generativeAiProgram = certificates.find((certificate) => certificate.id === 'generative-ai');
const generativeAiclass=certificates.find((certificate)=> certificate.id === 'generative-ai-infosys');

export const experienceItems = [
  {
    id: 'novitech-full-stack',
    navTitle: 'Full Stack Development',
    organization: 'Novitech',
    navMeta: 'Completed · October 09, 2025 – November 19, 2025',
    kind: 'Development program',
    title: 'Full Stack Development Program',
    status: 'Completed',
    duration:'09-10-2026 to 19-11-2025',
    icon: 'Code',
    description: fullStackProgram.description,
    listTitle: 'Key contributions',
    points: [
      'Worked across client-side and server-side development.',
      'Structured application components and handled user requests.',
      'Connected services and implemented functional features.',
      'Focused on usability and performance.',
    ],
    tags: ['React.js', 'JavaScript', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB'],
  },
  {
    id: 'rinex-full-stack',
    navTitle: 'Full Stack Development',
    organization: 'Rinex',
    navMeta: 'Completed · January 10, 2026 – March 4, 2026',
    kind: 'Development program',
    title: 'Full Stack Development Program',
    duration:'10-01-2026 to 04-03-2026',
    status: 'Completed',
    icon: 'Layers',
    description: fullStackProgram.description,
    listTitle: 'Key contributions',
    points: [
      'Worked across client-side and server-side development.',
      'Structured application components and handled user requests.',
      'Connected services and implemented functional features.',
      'Focused on usability and performance.',
    ],
    tags: ['React.js', 'JavaScript', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB'],
  },
  {
    id: 'rinex-generative-ai',
    navTitle: 'Generative AI',
    organization: 'Rinex',
    navMeta: 'Completed · January 5, 2026 – March 4, 2026',
    kind: 'Technical program',
    title: 'Generative AI Program',
    duration:'05-01-2026 to 04-03-2026',
    status: 'Completed',
    icon: 'Sparkles',
    description: generativeAiProgram.description,
    listTitle: 'Key contributions',
    points: [
      'Explored large language models and AI-driven systems.',
      'Practiced prompt design and content generation.',
      'Worked with AI-assisted workflows.',
      'Studied how Generative AI can be incorporated into software solutions.',
    ],
    tags: ['Generative AI', 'Large Language Models', 'Prompt Design', 'AI Workflows'],
  },
  {
    id: 'infosys-generative-ai',
    navTitle: 'Generative AI',
    organization: 'Infosys',
    navMeta: 'Completed · July 01, 2026 – October 18, 2026',
    kind: 'Technical program',
    title: 'Generative AI Program',
    duration:'01-07-2026 to 18-10-2026',
    status: 'Completed',
    icon: 'Sparkles',
    description: generativeAiclass.description,
    listTitle: 'Key contributions',
    points: [
      ' Explored LLMs and their applications in modern software development',
      'Gained hands-on experience in prompt engineering and AI-powered content generation',
      'Experimented with AI agents and intelligent automation workflows',
      'Studied RAG architectures and the integration of Generative AI into full-stack applications',
    ],
    tags: ['Generative AI', 'Large Language Models', 'Prompt Design', 'AI Workflows','RAG'],
  }
];

export function Experience() {
  return (
    <Section id="experience" labelledBy="experience-heading" surface="cream" reveal>
      <header className="max-w-[48rem]">
        <h2
          id="experience-heading"
          className="text-3xl font-bold uppercase leading-[1.2] tracking-[0.06em] text-[#292820] sm:text-4xl"
        >
          Experience
        </h2>
        <p className="mt-3 max-w-[62ch] text-base leading-relaxed text-[#716B60] sm:text-[1.0625rem]">
          My academic journey and technical foundation.
        </p>
      </header>
      <TimelineExplorer id="experience" label="Experience entries" entries={experienceItems} />
    </Section>
  );
}

export default Experience;
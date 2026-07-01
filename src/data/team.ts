export type TeamMember = {
  name: string;
  role: string;
  focus: string;
};

export const teamMembers: TeamMember[] = [
  {
    name: 'Team Member 01',
    role: 'Concept & Research',
    focus: 'Explores the core idea behind blue., target users, use cases, and the festival-on-water concept.',
  },
  {
    name: 'Team Member 02',
    role: 'Visual Design',
    focus: 'Shapes the visual identity, moodboard direction, typography, color system, and page atmosphere.',
  },
  {
    name: 'Team Member 03',
    role: 'Web Design / UX',
    focus: 'Plans the page structure, navigation, content flow, and how users understand the concept.',
  },
  {
    name: 'Team Member 04',
    role: 'Implementation',
    focus: 'Builds the React prototype, shared components, layout system, and responsive page behavior.',
  },
  {
    name: 'Team Member 05',
    role: 'Content',
    focus: 'Works on page copy, concept explanation, project wording, and presentation-friendly structure.',
  },
  {
    name: 'Team Member 06',
    role: 'Media / Assets',
    focus: 'Collects, prepares, and integrates imagery, logo assets, and visual references for the website.',
  },
  {
    name: 'Team Member 07',
    role: 'Documentation',
    focus: 'Documents the project idea, design decisions, credits, legal placeholders, and development process.',
  },
  {
    name: 'Team Member 08',
    role: 'Presentation',
    focus: 'Prepares the final project framing, storytelling, and how blue. is explained to reviewers or visitors.',
  },
];

export const projectRoles = [
  'Concept',
  'Research',
  'Moodboard',
  'Visual Design',
  'UX Structure',
  'React Implementation',
  'Media Assets',
  'Documentation',
  'Presentation',
  'Project Framing',
];
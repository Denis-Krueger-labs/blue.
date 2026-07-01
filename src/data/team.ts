export type TeamMember = {
  name: string;
  role: string;
  focus: string;
};

export const teamMembers: TeamMember[] = [
  {
    name: 'Team Member 01',
    role: 'Concept & Research',
    focus: 'Explores the idea behind blue, target users, use cases, and the festival-on-water concept.',
  },
  {
    name: 'Team Member 02',
    role: 'Visual Design',
    focus: 'Shapes the visual identity, moodboard direction, typography, colors, and page atmosphere.',
  },
  {
    name: 'Team Member 03',
    role: 'Web Design / UX',
    focus: 'Plans the page structure, navigation, content flow, and how users understand the concept.',
  },
  {
    name: 'Team Member 04',
    role: 'Implementation',
    focus: 'Builds the React prototype, components, layout system, and responsive page behavior.',
  },
];

export const projectRoles = [
  'Concept',
  'Research',
  'Moodboard',
  'Visual Design',
  'UX Structure',
  'React Implementation',
  'Presentation',
  'Documentation',
];
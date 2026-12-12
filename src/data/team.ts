import type { ImageSlotId } from './images';

export type TeamDepartment = 'Projektleitung & Marketing' | 'Technik' | 'Finanzen';

export type TeamMember = {
  name: string;
  role: string;
  description?: string;
  department: TeamDepartment;
  imageId: ImageSlotId;
  hotspot: { x: number; y: number; width: number; height: number };
};

// Hier Namen, Rolle, Bereich und optional description bearbeiten.
// imageId verweist auf das Porträt in images.ts.
// hotspot: Prozentwerte (linke obere Ecke, Breite, Höhe) im unveränderten Gruppenfoto.
// Namen stammen aus den Originaldateinamen. Hotspot- und Bereichszuordnung bitte prüfen.
export const teamMembers: TeamMember[] = [
  {
    name: 'Anton Erb',
    role: 'Finanzen',
    department: 'Finanzen',
    imageId: 'team-01',
    hotspot: { x: 27.86, y: 35.25, width: 6.51, height: 6.64 },
  },
  {
    name: 'Benjamin Farnung',
    role: 'Technik',
    department: 'Technik',
    imageId: 'team-02',
    hotspot: { x: 71.88, y: 36.04, width: 8.20, height: 8.79 },
  },
  {
    name: 'Eliah Köhler',
    role: 'Finanzen',
    department: 'Finanzen',
    imageId: 'team-03',
    hotspot: { x: 46.35, y: 34.86, width: 6.77, height: 6.93 },
  },
  {
    name: 'Lara Friedrich',
    role: 'Projektleitung & Marketing',
    department: 'Projektleitung & Marketing',
    imageId: 'team-04',
    hotspot: { x: 24.74, y: 42.09, width: 9.11, height: 8.11 },
  },
  {
    name: 'Marcel Wagenbrenner',
    role: 'Technik',
    department: 'Technik',
    imageId: 'team-05',
    hotspot: { x: 37.63, y: 37.21, width: 7.29, height: 7.42 },
  },
  {
    name: 'Nico Günther',
    role: 'Finanzen',
    department: 'Finanzen',
    imageId: 'team-06',
    hotspot: { x: 62.50, y: 35.25, width: 6.77, height: 6.74 },
  },
  {
    name: 'Patric Kuhn',
    role: 'Projektleitung & Marketing',
    department: 'Projektleitung & Marketing',
    imageId: 'team-07',
    hotspot: { x: 54.69, y: 37.11, width: 7.03, height: 7.32 },
  },
  {
    name: 'Pia Spachmann',
    role: 'Technik',
    department: 'Technik',
    imageId: 'team-08',
    hotspot: { x: 46.61, y: 44.04, width: 6.90, height: 7.42 },
  },
];

export const subteams: { title: TeamDepartment; imageId: ImageSlotId }[] = [
  { title: 'Projektleitung & Marketing', imageId: 'team-09' },
  { title: 'Technik', imageId: 'team-10' },
  { title: 'Finanzen', imageId: 'team-11' },
];

export type NavigationItem = {
  label: string;
  href: string;
};

export const mainNavigation: NavigationItem[] = [
  { label: 'Startseite', href: '/' },
  { label: 'Konzept', href: '/concept' },
  { label: 'Plattformen', href: '/platforms' },
  { label: 'Leistungen', href: '/leistungen' },
  { label: 'Team', href: '/team' },
  { label: 'Kontakt', href: '/contact' },
];

export const footerNavigation: NavigationItem[] = [
  { label: 'Impressum', href: '/legal#impressum' },
  { label: 'Datenschutz', href: '/legal#datenschutz' },
  { label: 'Bildnachweise', href: '/legal#credits' },
];

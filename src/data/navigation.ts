export type NavigationItem = {
  label: string;
  href: string;
};

export const mainNavigation: NavigationItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Concept', href: '/concept' },
  { label: 'Platforms', href: '/platforms' },
  { label: 'Locations', href: '/locations' },
  { label: 'Team', href: '/team' },
  { label: 'Contact', href: '/contact' },
];

export const footerNavigation: NavigationItem[] = [
  ...mainNavigation,
  { label: 'Impressum', href: '/legal#impressum' },
  { label: 'Datenschutz', href: '/legal#datenschutz' },
  { label: 'Credits', href: '/legal#credits' },
];
export interface NavItem {
  path: string;
  label: string;
  icon: string;
}

export const NAV_ITEMS: NavItem[] = [
  { path: '/home', label: 'Home', icon: 'home' },
  // { path: '/portfolio', label: 'Portfolio', icon: 'work' },
  { path: '/education', label: 'Education', icon: 'school' },
  // { path: '/resume', label: 'Resume', icon: 'description' },
  { path: '/gallery', label: 'Gallery', icon: 'collections' },
  { path: '/contact', label: 'Contact', icon: 'email' }
];
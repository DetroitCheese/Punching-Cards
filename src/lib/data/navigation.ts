export type NavLink = {
  href: string;
  label: string;
  slug: string;
  requiresAuth?: boolean;
  hideWhenAuthenticated?: boolean;
};

export const navLinks: NavLink[] = [
  { href: '/', label: 'Home', slug: '' },
  { href: '/about', label: 'About', slug: 'about' },
  { href: '/blog', label: 'Blog', slug: 'blog' },
  { href: '/login', label: 'Login', slug: 'login', hideWhenAuthenticated: true },
  { href: '/register', label: 'Register', slug: 'register', hideWhenAuthenticated: true },
  { href: '/admin', label: 'Admin', slug: 'admin', requiresAuth: true }
];

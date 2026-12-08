export const SITE_URL = 'https://votedanbury.org';
export const SITE_NAME = 'VoteDanbury';
export const SITE_DESCRIPTION =
  'Independent, citation-backed voter education on Danbury, Connecticut local issues and state policy from a pragmatic Democratic perspective.';

export interface NavItem {
  label: string;
  href: string;
  description?: string;
}

export const PRIMARY_NAV: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Issues', href: '/issues' },
  { label: 'Leadership', href: '/leadership' },
  { label: 'How to Vote', href: '/vote' },
  { label: 'About & Sources', href: '/about' },
];

export const ISSUE_NAV: NavItem[] = [
  {
    label: 'Charter Schools & Public Education',
    href: '/issues/charter-schools',
    description: 'Danbury Charter School status, DHS West, and ECS funding',
  },
  {
    label: 'Proposed Data Center & Energy Grid',
    href: '/issues/data-center',
    description: 'The Summit proposal, CT tax incentives, and ratepayer impact',
  },
  {
    label: 'Affordable Housing & Growth',
    href: '/issues/affordable-housing',
    description: 'Danbury 8-30g exemption, HB 8002, and downtown zoning',
  },
  {
    label: 'Traffic, Roads & Transit',
    href: '/issues/traffic-transit',
    description: 'I-84 Flex Lane, paving expansion, and Danbury Branch rail',
  },
  {
    label: 'Connecticut State Issues',
    href: '/issues/connecticut-state-issues',
    description: 'Electric rates, ECS reform, voting rights, and healthcare',
  },
];

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}

export function absoluteUrl(path: string, site: string = SITE_URL): string {
  const base = site.replace(/\/+$/, '');
  if (!path || path === '/') return `${base}/`;
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${base}${normalized.replace(/\/+$/, '')}`;
}

export function formatDate(date: Date | string): string {
  const parsed = typeof date === 'string' ? new Date(date) : date;
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(parsed);
}

export function formatISODate(date: Date | string): string {
  const parsed = typeof date === 'string' ? new Date(date) : date;
  return parsed.toISOString().split('T')[0];
}

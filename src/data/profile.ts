/**
 * Everything personal lives here. Edit this one file to update the site's text and contact details.
 */

export interface NavItem {
  id: string;
  label: string;
  /** Where the link goes. Page sections use `#id`; the archive uses the hash route. */
  href: string;
}

export type ContactId = 'email' | 'phone' | 'whatsapp' | 'instagram' | 'github';

export interface ContactLink {
  id: ContactId;
  label: string;
  /** What the visitor reads. */
  display: string;
  href: string;
  /** Opens in a new tab (everything except mailto: and tel:). */
  external: boolean;
}

const EMAIL = 'abdulkhaliqdev9@gmail.com';
/** International format, digits only (Pakistan +92). Used for tel: and wa.me links. */
const PHONE_DIGITS = '923418479866';

export const PROFILE = {
  name: 'Abdul Khaliq',
  role: 'Frontend Developer',
  education: 'Intermediate (ICS), First Year',
  taglineHighlight: 'React and Tailwind CSS',
  tagline: 'I build modern, responsive and interactive websites with React and Tailwind CSS.',
  /** The production address, used for the canonical link and the social sharing image. */
  siteUrl: 'https://best-portfolio-plum.vercel.app/',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'work', label: 'Projects', href: '#/projects' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'journey', label: 'Journey', href: '#journey' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const ABOUT_PARAGRAPHS: string[] = [
  "I'm Abdul Khaliq, a frontend developer focused on building modern, responsive and interactive websites.",
  'I work with HTML, CSS, JavaScript, React and Tailwind CSS. Every project I build is deployed on Vercel and its code is public on GitHub, so you can open it and see how it works.',
  "I'm studying Intermediate (ICS) alongside coding, and I treat each project as a chance to build something better than the last.",
];

export const ABOUT_FACTS: Array<{ label: string; value: string }> = [
  { label: 'Role', value: PROFILE.role },
  { label: 'Focus', value: 'Responsive, interactive websites' },
  { label: 'Stack', value: 'React, Tailwind CSS, JavaScript' },
  { label: 'Education', value: PROFILE.education },
];

export const CONTACT_LINKS: ContactLink[] = [
  { id: 'email', label: 'Email', display: EMAIL, href: `mailto:${EMAIL}`, external: false },
  { id: 'phone', label: 'Phone', display: '+92 341 8479866', href: `tel:+${PHONE_DIGITS}`, external: false },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    display: 'Message on WhatsApp',
    href: `https://wa.me/${PHONE_DIGITS}`,
    external: true,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    display: '@abdul_khaliq1126',
    href: 'https://www.instagram.com/abdul_khaliq1126?bqrl=MWw3NzJ2ZTF6MjRsOA==',
    external: true,
  },
  {
    id: 'github',
    label: 'GitHub',
    display: 'afiaashfaq071-pixel',
    href: 'https://github.com/afiaashfaq071-pixel',
    external: true,
  },
];

export function getContact(id: ContactId): ContactLink {
  const link = CONTACT_LINKS.find((item) => item.id === id);
  if (!link) throw new Error(`Unknown contact id: ${id}`);
  return link;
}

import type { ReactNode } from 'react';
import { PROFILE, getContact, type ContactId } from '../data/profile';
import { Container } from '../components/Container';
import { GitHubIcon, InstagramIcon, WhatsAppIcon } from '../components/BrandIcons';
import { Logo } from '../components/Logo';

const SOCIALS: Array<{ id: ContactId; icon: ReactNode }> = [
  { id: 'github', icon: <GitHubIcon className="size-5" /> },
  { id: 'instagram', icon: <InstagramIcon className="size-5" /> },
  { id: 'whatsapp', icon: <WhatsAppIcon className="size-5" /> },
];

/** A compact footer: brand, social links and copyright in one short band. */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line py-6">
      <Container className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
        <a href="#top" aria-label={`${PROFILE.name}, back to top`} className="flex min-h-11 items-center gap-3">
          <Logo decorative className="size-9" />
          <span className="font-display text-sm font-bold uppercase tracking-[0.18em]">{PROFILE.name}</span>
        </a>

        <ul className="flex items-center gap-1">
          {SOCIALS.map(({ id, icon }) => {
            const link = getContact(id);
            return (
              <li key={id}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${PROFILE.name} on ${link.label}`}
                  className="grid size-11 place-items-center rounded-full text-fg/70 transition-colors hover:text-mint"
                >
                  {icon}
                </a>
              </li>
            );
          })}
        </ul>

        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
          © {year} {PROFILE.name}
        </p>
      </Container>
    </footer>
  );
}

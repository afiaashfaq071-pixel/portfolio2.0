import type { ReactNode } from 'react';
import { ArrowUpRight, Mail, Phone } from 'lucide-react';
import { CONTACT_LINKS, type ContactId } from '../data/profile';
import { Reveal } from '../animations/Reveal';
import { Container } from '../components/Container';
import { GitHubIcon, InstagramIcon, WhatsAppIcon } from '../components/BrandIcons';
import { SectionHeading } from '../components/SectionHeading';

const ICONS: Record<ContactId, ReactNode> = {
  email: <Mail size={22} aria-hidden="true" />,
  phone: <Phone size={22} aria-hidden="true" />,
  whatsapp: <WhatsAppIcon className="size-[22px]" />,
  instagram: <InstagramIcon className="size-[22px]" />,
  github: <GitHubIcon className="size-[22px]" />,
};

/** Clickable contact options. There is deliberately no form. */
export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative py-14 md:py-20">
      <Container>
        <SectionHeading
          id="contact-title"
          eyebrow="06 — Contact"
          title="Let&rsquo;s talk."
          accent="talk"
          description="Have a project or an opportunity in mind? Reach me on whichever of these suits you."
        />

        <Reveal delay={0.05} className="mt-8 md:mt-12">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CONTACT_LINKS.map((link) => (
              <li key={link.id} className="min-w-0">
                <a
                  href={link.href}
                  {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="group flex min-h-24 items-center gap-4 rounded-xl border border-line bg-surface p-4 transition-[border-color,transform] sm:p-5 duration-300 hover:-translate-y-0.5 hover:border-peach"
                >
                  <span className="grid size-11 shrink-0 place-items-center sm:size-12 rounded-full border border-peach/50 text-peach transition-colors group-hover:border-peach group-hover:bg-peach group-hover:text-bg">
                    {ICONS[link.id]}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                      {link.label}
                    </span>
                    <span className="mt-1 block text-[0.95rem] font-semibold [overflow-wrap:anywhere] sm:text-base md:text-lg">{link.display}</span>
                  </span>
                  <ArrowUpRight
                    size={18}
                    aria-hidden="true"
                    className="shrink-0 text-muted transition-colors group-hover:text-peach"
                  />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}

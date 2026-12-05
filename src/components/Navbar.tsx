import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE, getContact } from '../data/profile';
import { useActiveSection } from '../hooks/useActiveSection';
import { useLockBodyScroll } from '../hooks/useLockBodyScroll';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { EASE_OUT } from '../animations/variants';
import type { Route } from '../lib/route';
import { cn } from '../lib/cn';
import { Container } from './Container';
import { GitHubIcon, InstagramIcon, WhatsAppIcon } from './BrandIcons';
import { Logo } from './Logo';

const SECTION_IDS: readonly string[] = NAV_ITEMS.map((item) => item.id);

interface NavbarProps {
  route: Route;
}

export function Navbar({ route }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(SECTION_IDS, route.name);
  const isDesktop = useMediaQuery('(min-width: 768px)');

  useLockBodyScroll(open);

  /** The archive page highlights "Projects"; the home page follows the scroll position. */
  const current = route.name === 'projects' ? 'work' : active;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    if (isDesktop) setOpen(false);
  }, [isDesktop]);

  useEffect(() => {
    setOpen(false);
  }, [route.name]);

  const github = getContact('github');
  const instagram = getContact('instagram');
  const whatsapp = getContact('whatsapp');

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-300',
          scrolled || open ? 'border-line bg-bg/90 backdrop-blur-md' : 'border-transparent bg-transparent',
        )}
      >
        <Container className="flex h-16 items-center justify-between md:h-20">
          <a
            href="#top"
            aria-label={`${PROFILE.name}, back to top`}
            className="flex min-h-11 items-center gap-3"
            onClick={() => setOpen(false)}
          >
            <Logo decorative className="size-10 md:size-11" />
            <span className="hidden font-display text-sm font-bold uppercase tracking-[0.18em] lg:inline">
              {PROFILE.name}
            </span>
          </a>

          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-6 lg:gap-9">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    aria-current={current === item.id ? 'true' : undefined}
                    className="group relative flex min-h-11 items-center font-mono text-[12px] uppercase tracking-[0.16em] text-fg/70 transition-colors hover:text-fg aria-[current=true]:text-fg"
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-mint transition-transform duration-300 group-hover:scale-x-100 group-aria-[current=true]:scale-x-100"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <button
            type="button"
            className="grid size-12 place-items-center rounded-full border border-fg/20 transition-colors hover:border-mint md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </Container>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col bg-bg px-5 pb-10 pt-24 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
          >
            <nav aria-label="Mobile">
              <ul>
                {NAV_ITEMS.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={() => setOpen(false)}
                      aria-current={current === item.id ? 'true' : undefined}
                      className="flex min-h-16 items-center border-b border-line py-3 font-display text-[clamp(1.75rem,8vw,2.5rem)] font-extrabold leading-none tracking-tight aria-[current=true]:text-teal"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mt-auto flex items-center justify-between pt-10">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">{PROFILE.role}</p>
              <div className="flex gap-3">
                {[
                  { link: github, icon: <GitHubIcon className="size-5" /> },
                  { link: instagram, icon: <InstagramIcon className="size-5" /> },
                  { link: whatsapp, icon: <WhatsAppIcon className="size-5" /> },
                ].map(({ link, icon }) => (
                  <a
                    key={link.id}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${PROFILE.name} on ${link.label}`}
                    className="grid size-12 place-items-center rounded-full border border-fg/20 transition-colors hover:border-mint hover:text-mint"
                  >
                    {icon}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

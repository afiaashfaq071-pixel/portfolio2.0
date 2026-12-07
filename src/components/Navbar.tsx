import { useEffect, useState, type MouseEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE, getContact } from '../data/profile';
import { useActiveSection } from '../hooks/useActiveSection';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { useLockBodyScroll } from '../hooks/useLockBodyScroll';
import { EASE_OUT } from '../animations/variants';
import type { Route } from '../lib/route';
import { Container } from './Container';
import { GitHubIcon, InstagramIcon, WhatsAppIcon } from './BrandIcons';
import { Logo } from './Logo';

/** Desktop link order: Home first, then the existing destinations. */
const DESKTOP_ORDER = ['work', 'skills', 'about', 'journey', 'contact'] as const;
const DESKTOP_NAV = [
  { id: 'top', label: 'Home', href: '#top' },
  ...DESKTOP_ORDER.map((id) => NAV_ITEMS.find((item) => item.id === id)!),
];
const SECTION_IDS: readonly string[] = ['top', ...NAV_ITEMS.map((item) => item.id)];

interface NavbarProps {
  route: Route;
}

export function Navbar({ route }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(SECTION_IDS, route.name);
  const isDesktop = useMediaQuery('(min-width: 1024px)');

  useLockBodyScroll(open);

  /** The archive page highlights "Projects"; the home page follows the scroll position. */
  const current = route.name === 'projects' ? 'work' : active;

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [route.name]);

  // The overlay menu is for tablet and phone; close it if the window grows to desktop.
  useEffect(() => {
    if (isDesktop) setOpen(false);
  }, [isDesktop]);

  const github = getContact('github');
  const instagram = getContact('instagram');
  const whatsapp = getContact('whatsapp');

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-bg">
        <Container className="flex h-14 items-center justify-between md:h-16">
          <a
            href="#top"
            aria-label={`${PROFILE.name}, Portfolio, back to top`}
            className="flex min-h-11 items-center gap-3 md:gap-4"
            onClick={(event: MouseEvent<HTMLAnchorElement>) => {
              setOpen(false);
              if (route.name === 'home') {
                event.preventDefault();
                window.scrollTo({ top: 0 });
              }
            }}
          >
            <Logo decorative className="h-9 md:h-10" />
            <span aria-hidden="true" className="h-5 w-px bg-peach" />
            <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-fg md:text-xs">Portfolio</span>
          </a>

          <nav aria-label="Primary" className="ml-auto mr-6 hidden h-full items-stretch gap-7 lg:flex xl:mr-8 xl:gap-9">
            {DESKTOP_NAV.map((item) => (
              <a
                key={item.id}
                href={item.href}
                aria-current={current === item.id ? 'true' : undefined}
                onClick={(event: MouseEvent<HTMLAnchorElement>) => {
                  if (item.id === 'top' && route.name === 'home') {
                    event.preventDefault();
                    window.scrollTo({ top: 0 });
                  }
                }}
                className="relative flex items-center text-sm font-medium text-fg/75 transition-colors duration-200 after:absolute after:inset-x-0 after:bottom-[-1px] after:h-0.5 after:origin-left after:scale-x-0 after:bg-peach after:transition-transform after:duration-200 hover:text-fg hover:after:scale-x-100 aria-[current=true]:text-teal aria-[current=true]:after:scale-x-100 aria-[current=true]:after:bg-teal"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            className="hidden min-h-11 items-center gap-2 rounded-full border border-peach/70 px-5 font-display text-sm font-bold tracking-wide text-fg transition-colors duration-200 hover:border-peach hover:text-peach lg:inline-flex"
          >
            Let&rsquo;s Talk
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>

          <button
            type="button"
            className="grid size-11 place-items-center rounded-full border border-fg/25 lg:hidden text-fg transition-colors hover:border-peach hover:text-peach focus-visible:border-peach"
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </Container>
      </header>
      {/* Reserves the fixed header's height so content never starts underneath it. */}
      <div aria-hidden="true" className="h-14 md:h-16" />

      <AnimatePresence>
        {open && (
          <motion.div
            id="site-menu"
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-bg pb-10 pt-20 md:pt-24 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
          >
            <nav aria-label="Primary" className="mx-auto w-full max-w-[90rem] px-5 md:px-10">
              <ul>
                {NAV_ITEMS.map((item, index) => (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={() => setOpen(false)}
                      aria-current={current === item.id ? 'true' : undefined}
                      className="flex min-h-16 items-center border-b border-line py-3 font-display text-[clamp(1.75rem,8vw,2.5rem)] font-extrabold leading-none tracking-tight aria-[current=true]:text-teal"
                    >
                      <span aria-hidden="true" className="mr-5 w-8 font-mono text-xs font-medium tracking-[0.2em] text-peach">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mx-auto mt-auto flex w-full max-w-[90rem] items-center justify-between px-5 pt-10 md:px-10">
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
                    className="grid size-12 place-items-center rounded-full border border-fg/20 transition-colors hover:border-peach hover:text-peach"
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

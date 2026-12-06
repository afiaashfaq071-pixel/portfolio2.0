import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { PROFILE } from '../data/profile';
import { useLockBodyScroll } from '../hooks/useLockBodyScroll';
import { cn } from '../lib/cn';

/**
 * Cinematic intro: a warm glow, one thin peach light streak, then three lines of text.
 * All motion is CSS (opacity and transform only); React only schedules the exit.
 *
 * Timeline (ms): diagonal beam 200-1900, frame 900, "HELLO, I AM" 1000, name 1700, role 3100, hold, exit 4800-5500.
 */
const SEEN_KEY = 'ak-intro-seen';
const EXIT_AT = 4800;
const EXIT_DURATION = 700;
const SKIP_EXIT_DURATION = 450;

/** True only for a first visit in this tab session that lands on the home page. */
export function shouldPlayIntro(): boolean {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  // Deep links (#/projects, #contact, ...) go straight to their content.
  if (!['', '#', '#top'].includes(window.location.hash)) return false;
  try {
    return window.sessionStorage.getItem(SEEN_KEY) !== '1';
  } catch {
    return true;
  }
}

interface LettersProps {
  text: string;
  start: number;
  step: number;
  kind: 'type' | 'rise';
  /** Tailwind gap between words. */
  gap: string;
}

/** Splits text into words (so lines wrap only between words) and animates each letter. */
function Letters({ text, start, step, kind, gap }: LettersProps) {
  let index = 0;
  return (
    <span aria-hidden="true" className={cn('inline-flex flex-wrap justify-center', gap)}>
      {text.split(' ').map((word, w) => (
        <span key={w} className="inline-block whitespace-nowrap">
          {word.split('').map((char, c) => {
            const delay = start + index++ * step;
            return (
              <span
                key={c}
                className={kind === 'type' ? 'intro-type inline-block' : 'intro-rise inline-block'}
                style={{ animationDelay: `${delay}ms` }}
              >
                {char}
              </span>
            );
          })}
        </span>
      ))}
    </span>
  );
}

interface IntroProps {
  /** Called when the overlay starts to fade, so the page can animate in beneath it. */
  onReveal: () => void;
  /** Called when the overlay is gone. */
  onDone: () => void;
}

export function Intro({ onReveal, onDone }: IntroProps) {
  const [leaving, setLeaving] = useState<null | 'auto' | 'skip'>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const callbacks = useRef({ onReveal, onDone });
  useEffect(() => {
    callbacks.current = { onReveal, onDone };
  });

  useLockBodyScroll(true);

  // Remember that the intro has been shown in this tab session.
  useEffect(() => {
    try {
      window.sessionStorage.setItem(SEEN_KEY, '1');
    } catch {
      /* private mode: the intro may replay on reload, which is harmless */
    }
    // Move focus into the intro without showing a ring; the first Tab lands on "Skip intro".
    dialogRef.current?.focus({ preventScroll: true });
  }, []);

  // Schedule the exit, or run it sooner when skipped.
  useEffect(() => {
    if (leaving) {
      callbacks.current.onReveal();
      const done = window.setTimeout(
        () => callbacks.current.onDone(),
        leaving === 'skip' ? SKIP_EXIT_DURATION : EXIT_DURATION,
      );
      return () => window.clearTimeout(done);
    }
    const timer = window.setTimeout(() => setLeaving('auto'), EXIT_AT);
    return () => window.clearTimeout(timer);
  }, [leaving]);

  // Escape skips the intro.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLeaving((current) => current ?? 'skip');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div
      ref={dialogRef}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-label="Introduction"
      className={cn('intro-overlay fixed inset-0 z-[300] overflow-hidden bg-bg outline-none', leaving && 'intro-leave')}
      style={leaving ? ({ '--intro-leave': `${(leaving === 'skip' ? SKIP_EXIT_DURATION : EXIT_DURATION) - 150}ms` } as CSSProperties) : undefined}
    >
      <p className="sr-only">
        Hello, I am {PROFILE.name}, {PROFILE.role}
      </p>

      {/* Concentrated warm glow */}
      <div aria-hidden="true" className="intro-glow absolute left-1/2 top-1/2 size-[90vmin] -translate-x-1/2 -translate-y-1/2" />

      {/* Diagonal light beam: the track is rotated, the streak slides along it. */}
      <div aria-hidden="true" className="intro-beam">
        <div className="intro-streak" />
      </div>

      <div className="intro-content relative flex h-full flex-col items-center justify-center px-5 text-center">
        <div className="relative px-5 py-9 md:px-16 md:py-14">
          {/* Framing guides: a hairline rectangle with brighter corner marks */}
          <div aria-hidden="true" className="intro-frame absolute inset-0">
            <span className="absolute inset-0 border border-peach/20" />
            <span className="absolute -left-px -top-px size-4 border-l border-t border-peach/80" />
            <span className="absolute -right-px -top-px size-4 border-r border-t border-peach/80" />
            <span className="absolute -bottom-px -left-px size-4 border-b border-l border-peach/80" />
            <span className="absolute -bottom-px -right-px size-4 border-b border-r border-peach/80" />
          </div>

          <p className="font-mono text-xs uppercase tracking-[0.35em] text-peach md:text-sm">
            <Letters text="HELLO, I AM" start={1000} step={50} kind="type" gap="gap-x-[0.9em]" />
          </p>

          <h1 aria-hidden="true" className="mt-5 font-display text-[clamp(2rem,9.5vw,7.5rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.035em] text-fg md:mt-6">
            <Letters text="ABDUL KHALIQ" start={1700} step={70} kind="rise" gap="gap-x-[0.3em]" />
          </h1>

          <span aria-hidden="true" className="intro-rule mx-auto mt-6 block h-px w-[min(60vw,28rem)] bg-peach md:mt-8" />

          <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.4em] text-teal md:mt-8 md:text-base">
            <Letters text="FRONTEND DEVELOPER" start={3100} step={45} kind="type" gap="gap-x-[0.9em]" />
            <span aria-hidden="true" className="intro-caret ml-1 inline-block h-[1em] w-[0.5em] translate-y-[0.15em] bg-peach" />
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setLeaving((current) => current ?? 'skip')}
        className="intro-skip absolute bottom-[max(1.5rem,env(safe-area-inset-bottom))] right-5 min-h-11 rounded-full border border-fg/25 px-5 font-mono text-xs uppercase tracking-[0.2em] text-fg transition-colors hover:border-peach hover:text-peach focus-visible:border-peach md:right-10"
      >
        Skip intro
      </button>
    </div>
  );
}

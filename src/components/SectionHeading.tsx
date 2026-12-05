import { cn } from '../lib/cn';

interface SectionHeadingProps {
  id?: string;
  eyebrow: string;
  title: string;
  /** Part of the title shown in peach. */
  accent?: string;
  description?: string;
  className?: string;
}

/** Eyebrow, title and optional description shared by every section. */
export function SectionHeading({ id, eyebrow, title, accent, description, className }: SectionHeadingProps) {
  return (
    <header className={cn('max-w-3xl', className)}>
      <p className="mb-5 flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.25em] text-peach md:text-xs">
        <span aria-hidden="true" className="h-px w-10 bg-peach" />
        {eyebrow}
      </p>
      <h2
        id={id}
        className="font-display text-[clamp(2.25rem,6vw,4.5rem)] font-extrabold leading-[1] tracking-[-0.035em]"
      >
        {accent && title.includes(accent) ? (
          <>
            {title.split(accent)[0]}
            <span className="text-peach">{accent}</span>
            {title.split(accent).slice(1).join(accent)}
          </>
        ) : (
          title
        )}
      </h2>
      {description && <p className="mt-5 max-w-xl text-base text-muted md:text-lg">{description}</p>}
    </header>
  );
}

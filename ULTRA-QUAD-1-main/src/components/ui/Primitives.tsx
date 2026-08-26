import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';

/* ==========================================================================
   Shared primitives. One button language, one label language, one reveal.
   ========================================================================== */

export function cn(...parts: (string | false | null | undefined)[]): string {
  return parts.filter(Boolean).join(' ');
}

/* --- Section shell ------------------------------------------------------- */

export function Section({
  children,
  className,
  id,
  as: As = 'section',
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  as?: 'section' | 'div' | 'footer' | 'header';
}) {
  return (
    <As id={id} className={cn('px-5 sm:px-8 lg:px-12', className)}>
      <div className="mx-auto w-full max-w-[1500px]">{children}</div>
    </As>
  );
}

/* --- Eyebrow label with rule -------------------------------------------- */

export function Eyebrow({
  children,
  tone = 'muted',
  className,
}: {
  children: ReactNode;
  tone?: 'muted' | 'primary' | 'accent';
  className?: string;
}) {
  const color =
    tone === 'primary'
      ? 'text-primary'
      : tone === 'accent'
        ? 'text-accent'
        : 'text-muted-foreground';
  return (
    <p className={cn('type-label flex items-center gap-3', color, className)}>
      <span aria-hidden="true" className="h-px w-6 bg-current opacity-60" />
      {children}
    </p>
  );
}

/* --- Section heading ----------------------------------------------------- */

export function SectionHeading({
  eyebrow,
  title,
  sub,
  align = 'start',
  tone = 'muted',
}: {
  eyebrow?: string;
  title: string;
  sub?: string;
  align?: 'start' | 'center';
  tone?: 'muted' | 'primary' | 'accent';
}) {
  return (
    <div
      className={cn(
        'flex flex-col gap-4',
        align === 'center' && 'items-center text-center',
      )}
    >
      {eyebrow ? <Eyebrow tone={tone}>{eyebrow}</Eyebrow> : null}
      <h2 className="type-display text-[clamp(2.25rem,6vw,5rem)] text-balance">{title}</h2>
      {sub ? (
        <p
          className={cn(
            'max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg',
          )}
        >
          {sub}
        </p>
      ) : null}
    </div>
  );
}

/* --- Buttons ------------------------------------------------------------- */

type ButtonTone = 'primary' | 'outline' | 'ghost' | 'sand' | 'accent';

const buttonBase =
  'group/btn relative inline-flex items-center justify-center gap-2.5 type-label px-6 py-4 transition-[background-color,color,border-color,transform] duration-300 ease-out disabled:pointer-events-none disabled:opacity-50';

const buttonTones: Record<ButtonTone, string> = {
  primary:
    'bg-primary text-primary-foreground hover:bg-[#a83817] active:translate-y-px',
  accent: 'bg-accent text-accent-foreground hover:bg-[#26665e] active:translate-y-px',
  sand: 'bg-sand text-sand-foreground hover:bg-[#e2d7c2] active:translate-y-px',
  outline:
    'border border-foreground/25 text-foreground hover:border-primary hover:bg-primary hover:text-primary-foreground active:translate-y-px',
  ghost: 'text-foreground/70 hover:text-foreground',
};

export function Button({
  children,
  tone = 'primary',
  className,
  type = 'button',
  onClick,
  disabled,
  full,
}: {
  children: ReactNode;
  tone?: ButtonTone;
  className?: string;
  type?: 'button' | 'submit';
  onClick?: () => void;
  disabled?: boolean;
  full?: boolean;
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cn(buttonBase, buttonTones[tone], full && 'w-full', className)}
    >
      {children}
    </button>
  );
}

export function ButtonLink({
  to,
  href,
  children,
  tone = 'primary',
  className,
  external,
  full,
  ariaLabel,
}: {
  to?: string;
  href?: string;
  children: ReactNode;
  tone?: ButtonTone;
  className?: string;
  external?: boolean;
  full?: boolean;
  ariaLabel?: string;
}) {
  const cls = cn(buttonBase, buttonTones[tone], full && 'w-full', className);

  if (to) {
    return (
      <Link to={to} className={cls} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }

  return (
    <a
      href={href}
      className={cls}
      aria-label={ariaLabel}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
    </a>
  );
}

/* --- Arrow that slides on hover ----------------------------------------- */

export function ArrowGlyph({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'inline-block transition-transform duration-300 ease-out group-hover/btn:translate-x-1 group-hover/card:translate-x-1 rtl:group-hover/btn:-translate-x-1 rtl:group-hover/card:-translate-x-1',
        className,
      )}
    >
      &#8594;
    </span>
  );
}

/* --- Price pill ---------------------------------------------------------- */

export function PricePill({
  label,
  value,
  tone = 'default',
}: {
  label?: string;
  value: string;
  tone?: 'default' | 'quiet';
}) {
  return (
    <span
      className={cn(
        'inline-flex items-baseline gap-2 border px-3 py-1.5',
        tone === 'quiet'
          ? 'border-border text-muted-foreground'
          : 'border-primary/50 bg-primary/10 text-foreground',
      )}
    >
      {label ? <span className="type-label opacity-70">{label}</span> : null}
      <span className="type-display-tight text-sm">{value}</span>
    </span>
  );
}

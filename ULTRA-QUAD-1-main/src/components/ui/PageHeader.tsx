interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
}

export function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <header className="border-b border-line bg-panel/40 pt-28 pb-14 md:pt-36 md:pb-20">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <span className="eyebrow flex items-center gap-3 text-clay">
          <span className="h-px w-8 bg-clay" />
          {eyebrow}
        </span>
        <h1 className="mt-5 text-balance font-display text-4xl font-semibold uppercase leading-none md:text-6xl">
          {title}
        </h1>
        {description && (
          <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted">
            {description}
          </p>
        )}
      </div>
    </header>
  );
}

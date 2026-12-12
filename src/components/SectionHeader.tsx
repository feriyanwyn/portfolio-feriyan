interface SectionHeaderProps {
  index: string;
  title: string;
  subtitle?: string;
  id?: string;
}

export function SectionHeader({ index, title, subtitle, id }: SectionHeaderProps) {
  return (
    <div
      className="mb-8 border-t pt-6 sm:mb-10 sm:pt-8"
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
        <div className="flex items-baseline gap-3">
          <span
            className="font-mono-meta text-xs font-semibold tracking-wider"
            style={{ color: 'var(--accent)' }}
          >
            {index}
          </span>
          <h2
            id={id}
            className="font-serif-display text-2xl font-medium tracking-tight sm:text-3xl"
            style={{ color: 'var(--text)' }}
          >
            {title}
          </h2>
        </div>
        {subtitle && (
          <p
            className="max-w-md text-sm"
            style={{ color: 'var(--text-muted)' }}
          >
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}

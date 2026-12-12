import { SectionHeader } from '../components/SectionHeader';
import { researchData } from '../data/portfolioData';

export function ResearchSection() {
  return (
    <section
      id="research"
      aria-labelledby="research-heading"
      className="border-y py-12 sm:py-16"
      style={{
        backgroundColor: 'var(--surface)',
        borderColor: 'var(--border)',
      }}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          id="research-heading"
          index="02"
          title="Research Spotlight"
          subtitle={`${researchData.level}, ${researchData.institution}`}
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <h3 className="font-serif-display text-2xl font-medium leading-snug sm:text-3xl" style={{ color: 'var(--text)' }}>
              {researchData.title}
            </h3>

            <ul className="mt-6 space-y-3 text-sm leading-relaxed sm:text-base" style={{ color: 'var(--text-muted)' }}>
              {researchData.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span
                    className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ backgroundColor: 'var(--accent)' }}
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="grid grid-cols-2 gap-3">
              {researchData.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-md border p-4"
                  style={{
                    backgroundColor: 'var(--card)',
                    borderColor: 'var(--border)',
                  }}
                >
                  <div className="font-mono-meta text-xs" style={{ color: 'var(--text-muted)' }}>
                    {metric.label}
                  </div>
                  <div className="font-serif-display mt-1 text-xl font-semibold sm:text-2xl" style={{ color: 'var(--accent)' }}>
                    {metric.value}
                  </div>
                </div>
              ))}
            </div>

            <div
              className="rounded-md border p-5"
              style={{
                backgroundColor: 'var(--card)',
                borderColor: 'var(--border)',
              }}
            >
              <p className="font-mono-meta mb-3 text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                Methods &amp; Models
              </p>
              <div className="flex flex-wrap gap-2">
                {researchData.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono-meta rounded-sm border px-2.5 py-1 text-xs"
                    style={{
                      borderColor: 'var(--border)',
                      backgroundColor: 'var(--surface)',
                      color: 'var(--text)',
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

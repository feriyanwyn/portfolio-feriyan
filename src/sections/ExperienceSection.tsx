import { SectionHeader } from '../components/SectionHeader';
import {
  competenciesData,
  experienceData,
  technicalInterestsData,
} from '../data/portfolioData';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16"
    >
      <SectionHeader
        id="experience-heading"
        index="03"
        title="Experience &amp; Capabilities"
        subtitle="Software engineering, data operations, and core technical competencies."
      />

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <h3 className="font-mono-meta mb-6 text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
            Work Experience
          </h3>

          <ol className="space-y-8 border-l pl-6" style={{ borderColor: 'var(--border)' }}>
            {experienceData.map((item) => (
              <li key={item.id} className="relative">
                <span
                  className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2"
                  style={{
                    backgroundColor: 'var(--bg)',
                    borderColor: 'var(--accent)',
                  }}
                  aria-hidden="true"
                />

                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <h4 className="font-serif-display text-xl font-medium" style={{ color: 'var(--text)' }}>
                    {item.role}
                  </h4>
                  <span className="font-mono-meta text-xs" style={{ color: 'var(--text-muted)' }}>
                    {item.period}
                  </span>
                </div>

                <p className="mt-0.5 text-sm font-semibold" style={{ color: 'var(--accent)' }}>
                  {item.organization}
                </p>

                <ul className="mt-3 space-y-2 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  {item.responsibilities.map((resp) => (
                    <li key={resp}>{resp}</li>
                  ))}
                </ul>

                {item.stack && item.stack.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-meta rounded-sm border px-2 py-0.5 text-xs"
                        style={{
                          borderColor: 'var(--border)',
                          backgroundColor: 'var(--surface)',
                          color: 'var(--text-muted)',
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ol>
        </div>

        <div className="space-y-6 lg:col-span-5">
          <h3 className="font-mono-meta text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
            Core Competencies
          </h3>

          {competenciesData.map((group) => (
            <div
              key={group.id}
              className="rounded-md border p-5"
              style={{
                backgroundColor: 'var(--card)',
                borderColor: 'var(--border)',
              }}
            >
              <h4 className="font-serif-display text-lg font-medium" style={{ color: 'var(--text)' }}>
                {group.title}
              </h4>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-sm border px-2.5 py-1 text-xs font-medium"
                    style={{
                      borderColor: 'var(--border)',
                      backgroundColor: 'var(--surface)',
                      color: 'var(--text)',
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}

          <div
            className="rounded-md border p-5"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--border)',
            }}
          >
            <h4 className="font-mono-meta text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
              Technical Interests
            </h4>
            <p className="mt-2.5 text-sm leading-relaxed" style={{ color: 'var(--text)' }}>
              {technicalInterestsData.join(' · ')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

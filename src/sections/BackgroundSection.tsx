import { useState } from 'react';
import { SectionHeader } from '../components/SectionHeader';
import {
  certificationsData,
  communityData,
  educationData,
} from '../data/portfolioData';

type BackgroundTab = 'education' | 'community' | 'certifications';

const tabs: { id: BackgroundTab; label: string }[] = [
  { id: 'education', label: 'Education' },
  { id: 'community', label: 'Community Experience' },
  { id: 'certifications', label: 'Certifications & Training' },
];

export function BackgroundSection() {
  const [activeTab, setActiveTab] = useState<BackgroundTab>('education');

  return (
    <section
      id="background"
      aria-labelledby="background-heading"
      className="border-t py-12 sm:py-16"
      style={{
        backgroundColor: 'var(--surface)',
        borderColor: 'var(--border)',
      }}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          id="background-heading"
          index="04"
          title="Background &amp; Credentials"
          subtitle="Academic record, community leadership, and verified training."
        />

        <div
          role="tablist"
          aria-label="Background categories"
          className="mb-8 flex flex-wrap gap-2"
        >
          {tabs.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`tab-${tab.id}`}
                aria-selected={isSelected}
                aria-controls={`panel-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className="min-h-[44px] rounded-sm border px-4 text-sm font-medium transition-colors"
                style={
                  isSelected
                    ? {
                        borderColor: 'var(--accent)',
                        backgroundColor: 'var(--accent)',
                        color: 'var(--on-accent)',
                      }
                    : {
                        borderColor: 'var(--border)',
                        backgroundColor: 'var(--card)',
                        color: 'var(--text)',
                      }
                }
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {activeTab === 'education' && (
          <div
            id="panel-education"
            role="tabpanel"
            aria-labelledby="tab-education"
            className="grid grid-cols-1 gap-5 md:grid-cols-2"
          >
            {educationData.map((edu) => (
              <article
                key={edu.id}
                className="rounded-md border p-6"
                style={{
                  backgroundColor: 'var(--card)',
                  borderColor: 'var(--border)',
                }}
              >
                <div className="font-mono-meta flex items-center justify-between gap-2 text-xs" style={{ color: 'var(--text-muted)' }}>
                  <span>{edu.period}</span>
                  <span>{edu.location}</span>
                </div>
                <h3 className="font-serif-display mt-2 text-2xl font-medium" style={{ color: 'var(--text)' }}>
                  {edu.institution}
                </h3>
                <p className="mt-1 text-sm font-semibold" style={{ color: 'var(--accent)' }}>
                  {edu.degree}
                </p>
                {edu.gpa && (
                  <p className="font-mono-meta mt-3 inline-block rounded-sm border px-2.5 py-1 text-xs font-semibold" style={{
                    borderColor: 'var(--border)',
                    backgroundColor: 'var(--surface)',
                    color: 'var(--text)',
                  }}>
                    GPA: {edu.gpa}
                  </p>
                )}
              </article>
            ))}
          </div>
        )}

        {activeTab === 'community' && (
          <div
            id="panel-community"
            role="tabpanel"
            aria-labelledby="tab-community"
            className="grid grid-cols-1 gap-5 md:grid-cols-2"
          >
            {communityData.map((item) => (
              <article
                key={item.id}
                className="rounded-md border p-6"
                style={{
                  backgroundColor: 'var(--card)',
                  borderColor: 'var(--border)',
                }}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-serif-display text-xl font-medium" style={{ color: 'var(--text)' }}>
                    {item.role}
                  </h3>
                  <span className="font-mono-meta text-xs" style={{ color: 'var(--text-muted)' }}>
                    {item.period}
                  </span>
                </div>
                <p className="mt-0.5 text-sm font-semibold" style={{ color: 'var(--accent)' }}>
                  {item.organization}
                </p>
                <ul className="mt-3 space-y-1.5 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  {item.responsibilities.map((resp) => (
                    <li key={resp}>{resp}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        )}

        {activeTab === 'certifications' && (
          <div
            id="panel-certifications"
            role="tabpanel"
            aria-labelledby="tab-certifications"
            className="rounded-md border"
            style={{
              backgroundColor: 'var(--card)',
              borderColor: 'var(--border)',
            }}
          >
            <ul className="divide-y" style={{ borderColor: 'var(--border)' }}>
              {certificationsData.map((cert) => (
                <li
                  key={cert.id}
                  className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
                  style={{ borderColor: 'var(--border)' }}
                >
                  <div>
                    <p className="text-sm font-semibold sm:text-base" style={{ color: 'var(--text)' }}>
                      {cert.title}
                    </p>
                    <p className="text-xs sm:text-sm" style={{ color: 'var(--text-muted)' }}>
                      {cert.issuer}
                    </p>
                  </div>
                  <span
                    className="font-mono-meta self-start rounded-sm border px-2.5 py-0.5 text-xs sm:self-center"
                    style={{
                      borderColor: 'var(--border)',
                      backgroundColor: 'var(--surface)',
                      color: 'var(--text)',
                    }}
                  >
                    {cert.year}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}

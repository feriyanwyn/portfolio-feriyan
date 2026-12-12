import { Download, ExternalLink, Mail } from 'lucide-react';
import { profileData } from '../data/portfolioData';

export function HeroSection() {
  return (
    <section id="top" className="mx-auto max-w-6xl px-5 pb-14 pt-10 sm:px-8 sm:pb-20 sm:pt-16">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-8">
          <p
            className="font-mono-meta mb-4 text-xs font-medium tracking-wide sm:text-sm"
            style={{ color: 'var(--accent)' }}
          >
            {profileData.roleLine}
          </p>

          <h1
            className="font-serif-display text-[clamp(2.25rem,5vw,3.85rem)] font-medium leading-[1.08] tracking-tight"
            style={{ color: 'var(--text)' }}
          >
            {profileData.headline}
          </h1>

          <div className="mt-6 max-w-2xl space-y-4 text-base leading-relaxed sm:text-lg" style={{ color: 'var(--text-muted)' }}>
            {profileData.summary.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="inline-flex min-h-[44px] items-center justify-center rounded-sm px-5 py-2.5 text-sm font-semibold transition-colors"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--on-accent)',
              }}
            >
              View Selected Work
            </a>

            <a
              href={profileData.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm border px-5 py-2.5 text-sm font-semibold transition-colors"
              style={{
                borderColor: 'var(--border)',
                backgroundColor: 'var(--card)',
                color: 'var(--text)',
              }}
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download CV (PDF)</span>
            </a>

            <a
              href="#contact"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm px-4 py-2.5 text-sm font-medium underline-offset-4 hover:underline"
              style={{ color: 'var(--text)' }}
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Contact Feriyan</span>
            </a>
          </div>
        </div>

        <aside
          aria-label="Profile quick index"
          className="rounded-md border p-6 lg:col-span-4 lg:self-start"
          style={{
            backgroundColor: 'var(--surface)',
            borderColor: 'var(--border)',
          }}
        >
          <div className="border-b pb-4" style={{ borderColor: 'var(--border)' }}>
            <p className="font-mono-meta text-xs uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
              Dossier
            </p>
            <p className="font-serif-display mt-1 text-xl font-medium" style={{ color: 'var(--text)' }}>
              {profileData.name}
            </p>
          </div>

          <dl className="mt-4 space-y-4 text-sm">
            <div>
              <dt className="font-mono-meta text-xs" style={{ color: 'var(--text-muted)' }}>
                Based in
              </dt>
              <dd className="mt-0.5 font-medium" style={{ color: 'var(--text)' }}>
                {profileData.location}
              </dd>
            </div>

            <div>
              <dt className="font-mono-meta text-xs" style={{ color: 'var(--text-muted)' }}>
                Education
              </dt>
              <dd className="mt-0.5 font-medium" style={{ color: 'var(--text)' }}>
                Gunadarma University (GPA 3.78)
              </dd>
              <dd className="text-xs" style={{ color: 'var(--text-muted)' }}>
                Bachelor of Informatics, 2023 - Present
              </dd>
            </div>

            <div>
              <dt className="font-mono-meta text-xs" style={{ color: 'var(--text-muted)' }}>
                Direct Links
              </dt>
              <dd className="mt-2 flex flex-col gap-1.5">
                <a
                  href={profileData.socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center justify-between rounded-sm border px-3 py-1.5 text-xs font-medium transition-colors hover:underline"
                  style={{
                    borderColor: 'var(--border)',
                    backgroundColor: 'var(--card)',
                    color: 'var(--text)',
                  }}
                >
                  <span>github.com/feriyanwyn</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={profileData.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center justify-between rounded-sm border px-3 py-1.5 text-xs font-medium transition-colors hover:underline"
                  style={{
                    borderColor: 'var(--border)',
                    backgroundColor: 'var(--card)',
                    color: 'var(--text)',
                  }}
                >
                  <span>linkedin.com/in/feriyan-eka-nanda</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  );
}

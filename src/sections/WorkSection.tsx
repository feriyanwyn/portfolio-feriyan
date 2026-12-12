import { useState } from 'react';
import { SectionHeader } from '../components/SectionHeader';
import { projectsData } from '../data/portfolioData';
import type { ProjectCategory, ProjectItem } from '../types/portfolio';

interface WorkSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const categories: ProjectCategory[] = ['All', 'Full-Stack', 'AI & CV', 'Games'];

export function WorkSection({ onSelectProject }: WorkSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  const filtered =
    activeCategory === 'All'
      ? projectsData
      : projectsData.filter((item) => item.category === activeCategory);

  const flagship = filtered.find((item) => item.featured);
  const regularProjects = filtered.filter((item) => item.id !== flagship?.id);

  return (
    <section id="work" aria-labelledby="work-heading" className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      <SectionHeader
        id="work-heading"
        index="01"
        title="Selected Work"
        subtitle="Production full-stack builds, applied AI/ML systems, computer vision pipelines, and interactive game projects."
      />

      <div
        role="tablist"
        aria-label="Filter projects by discipline"
        className="mb-8 flex flex-wrap gap-2"
      >
        {categories.map((category) => {
          const isSelected = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveCategory(category)}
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
              {category}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div
          className="rounded-md border p-8 text-center"
          style={{
            borderColor: 'var(--border)',
            backgroundColor: 'var(--surface)',
          }}
        >
          <p className="text-base font-medium" style={{ color: 'var(--text)' }}>
            No projects match the selected category.
          </p>
          <button
            type="button"
            onClick={() => setActiveCategory('All')}
            className="mt-4 min-h-[44px] rounded-sm border px-4 text-sm font-semibold"
            style={{
              borderColor: 'var(--border)',
              backgroundColor: 'var(--card)',
              color: 'var(--text)',
            }}
          >
            Reset filter to All
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {flagship && (
            <article
              className="editorial-panel editorial-panel-interactive rounded-md p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
                <div className="lg:col-span-7">
                  <div className="font-mono-meta mb-2 flex flex-wrap items-center gap-2 text-xs" style={{ color: 'var(--accent)' }}>
                    <span>Featured {flagship.kind}</span>
                    <span>/</span>
                    <span>{flagship.category}</span>
                    {flagship.year && (
                      <>
                        <span>/</span>
                        <span>{flagship.year}</span>
                      </>
                    )}
                  </div>
                  <h3 className="font-serif-display text-2xl font-medium sm:text-3xl" style={{ color: 'var(--text)' }}>
                    {flagship.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed sm:text-base" style={{ color: 'var(--text-muted)' }}>
                    {flagship.summary}
                  </p>
                  <div className="mt-5">
                    <button
                      type="button"
                      onClick={() => onSelectProject(flagship)}
                      className="inline-flex min-h-[44px] items-center rounded-sm border px-4 py-2 text-sm font-semibold transition-colors"
                      style={{
                        borderColor: 'var(--accent)',
                        backgroundColor: 'var(--accent-soft)',
                        color: 'var(--accent)',
                      }}
                    >
                      Inspect Architecture
                    </button>
                  </div>
                </div>

                <div
                  className="rounded-sm border p-5 lg:col-span-5"
                  style={{
                    borderColor: 'var(--border)',
                    backgroundColor: 'var(--surface)',
                  }}
                >
                  <p className="font-mono-meta mb-3 text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                    Key System Components
                  </p>
                  <ul className="space-y-2 text-sm" style={{ color: 'var(--text)' }}>
                    {flagship.highlights.slice(0, 4).map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: 'var(--accent)' }}
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {flagship.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-meta rounded-sm border px-2 py-0.5 text-xs"
                        style={{
                          borderColor: 'var(--border)',
                          backgroundColor: 'var(--card)',
                          color: 'var(--text-muted)',
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          )}

          {regularProjects.length > 0 && (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {regularProjects.map((project) => (
                <article
                  key={project.id}
                  className="editorial-panel editorial-panel-interactive flex flex-col justify-between rounded-md p-6"
                >
                  <div>
                    <div className="font-mono-meta mb-2 flex items-center justify-between text-xs" style={{ color: 'var(--text-muted)' }}>
                      <span>{project.category}</span>
                      <span>{project.kind}</span>
                    </div>
                    <h3 className="font-serif-display text-xl font-medium" style={{ color: 'var(--text)' }}>
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t pt-4" style={{ borderColor: 'var(--border)' }}>
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="font-mono-meta rounded-sm px-2 py-0.5 text-xs"
                          style={{
                            backgroundColor: 'var(--surface)',
                            color: 'var(--text-muted)',
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex min-h-[44px] items-center rounded-sm px-3 text-sm font-semibold underline-offset-4 hover:underline"
                      style={{ color: 'var(--accent)' }}
                    >
                      Read Details
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}

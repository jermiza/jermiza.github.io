import { useMemo, useState } from 'react';
import { ArrowUpRight, Maximize2 } from 'lucide-react';
import {
  projectFilterCategories,
  projects,
  type ProjectFilterCategory,
  type ProjectItem,
} from '../data/projects';
import { ProjectDialog } from './ProjectDialog';
import { Reveal } from './Reveal';

function NatureBadge({ project }: { project: ProjectItem }) {
  const isProfessional = project.nature === 'professional';
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded border px-2 py-0.5 font-mono text-[11px]"
      style={{
        borderColor: isProfessional ? 'var(--accent-border)' : 'var(--border-subtle)',
        backgroundColor: isProfessional ? 'var(--accent-soft)' : 'var(--bg-secondary)',
        color: isProfessional ? 'var(--accent)' : 'var(--text-secondary)',
      }}
    >
      {project.natureLabel}
    </span>
  );
}

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
  featuredLayout?: boolean;
}

function ProjectCard({ project, onSelect, featuredLayout = false }: ProjectCardProps) {
  return (
    <article
      className={`group flex flex-col justify-between rounded-lg border p-6 transition-colors sm:p-7 ${
        featuredLayout ? 'lg:col-span-2' : ''
      }`}
      style={{
        borderColor: 'var(--border-subtle)',
        backgroundColor: 'var(--bg-card)',
      }}
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span
              className="font-mono text-xs"
              style={{ color: 'var(--accent)' }}
            >
              {project.number}
            </span>
            <span
              className="font-mono text-xs uppercase tracking-wider"
              style={{ color: 'var(--text-muted)' }}
            >
              {project.category}
            </span>
          </div>
          <NatureBadge project={project} />
        </div>

        <h3
          className="mt-4 text-xl font-semibold tracking-tight"
          style={{ color: 'var(--text-primary)' }}
        >
          {project.name}
        </h3>

        <p
          className="mt-2.5 text-sm leading-relaxed"
          style={{ color: 'var(--text-secondary)' }}
        >
          {project.description}
        </p>

        {project.subInitiatives && project.subInitiatives.length > 0 && (
          <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {project.subInitiatives.map((item) => (
              <div
                key={item.name}
                className="rounded border px-3 py-2"
                style={{
                  borderColor: 'var(--border-subtle)',
                  backgroundColor: 'var(--bg-secondary)',
                }}
              >
                <div
                  className="text-xs font-medium"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {item.name}
                </div>
                <div
                  className="text-[11px]"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {item.summary}
                </div>
              </div>
            ))}
          </div>
        )}

        <div
          className={`mt-5 grid gap-2 ${
            featuredLayout ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'
          }`}
        >
          {project.highlights.slice(0, featuredLayout ? 6 : 4).map((highlight) => (
            <div
              key={highlight}
              className="flex items-start gap-2 text-xs"
              style={{ color: 'var(--text-secondary)' }}
            >
              <span
                aria-hidden="true"
                className="mt-1.5 h-1 w-1 shrink-0 rounded-full"
                style={{ backgroundColor: 'var(--accent)' }}
              />
              <span>{highlight}</span>
            </div>
          ))}
        </div>
      </div>

      <div
        className="mt-6 border-t pt-5"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <div className="flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded border px-2 py-0.5 font-mono text-[11px]"
              style={{
                borderColor: 'var(--border-subtle)',
                backgroundColor: 'var(--bg-secondary)',
                color: 'var(--text-secondary)',
              }}
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
            Role: <span style={{ color: 'var(--text-secondary)' }}>{project.role}</span>
          </div>

          <div className="flex items-center gap-3">
            {project.website && (
              <a
                href={project.website}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1 text-xs font-medium transition-opacity hover:opacity-80"
                style={{ color: 'var(--text-primary)' }}
              >
                <span>Live site</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}

            <button
              type="button"
              onClick={() => onSelect(project)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors"
              style={{
                borderColor: 'var(--border-subtle)',
                backgroundColor: 'var(--bg-secondary)',
                color: 'var(--text-primary)',
              }}
            >
              <span>Details</span>
              <Maximize2 className="h-3 w-3 opacity-70" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilterCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const categoryCounts = useMemo(() => {
    const counts: Record<ProjectFilterCategory, number> = {
      All: projects.length,
      'Web Applications': 0,
      'AI & SaaS': 0,
      Mobile: 0,
      'Business Systems': 0,
    };
    for (const project of projects) {
      for (const cat of project.filterCategories) {
        counts[cat] += 1;
      }
    }
    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return projects;
    return projects.filter((project) => project.filterCategories.includes(activeFilter));
  }, [activeFilter]);

  const showFeaturedLayout = activeFilter === 'All';
  const featuredLead = showFeaturedLayout ? filteredProjects[0] : null;
  const featuredSecondary = showFeaturedLayout ? filteredProjects.slice(1, 3) : [];
  const gridProjects = showFeaturedLayout ? filteredProjects.slice(3) : filteredProjects;

  return (
    <section
      id="projects"
      tabIndex={-1}
      className="border-t"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24 lg:px-8 lg:py-28">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p
                className="font-mono text-xs uppercase tracking-[0.14em]"
                style={{ color: 'var(--accent)' }}
              >
                03 / Selected Projects
              </p>
              <h2
                className="type-section mt-3 font-semibold"
                style={{ color: 'var(--text-primary)' }}
              >
                Systems, products &amp; builds.
              </h2>
              <p
                className="mt-3 max-w-2xl text-sm leading-relaxed sm:text-base"
                style={{ color: 'var(--text-secondary)' }}
              >
                A curated index of production software, independent product initiatives, and
                focused prototypes—clearly separated by delivery stage and role.
              </p>
            </div>
          </div>

          <div
            className="mt-8 flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter projects by category"
          >
            {projectFilterCategories.map((category) => {
              const isSelected = activeFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveFilter(category)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-md border px-3.5 py-2 text-xs font-medium transition-colors"
                  style={{
                    borderColor: isSelected ? 'var(--accent-border)' : 'var(--border-subtle)',
                    backgroundColor: isSelected ? 'var(--accent-soft)' : 'var(--bg-card)',
                    color: isSelected ? 'var(--text-primary)' : 'var(--text-secondary)',
                  }}
                >
                  <span>{category}</span>
                  <span
                    className="font-mono text-[11px]"
                    style={{
                      color: isSelected ? 'var(--accent)' : 'var(--text-muted)',
                    }}
                  >
                    {categoryCounts[category]}
                  </span>
                </button>
              );
            })}
          </div>

          {showFeaturedLayout && featuredLead && (
            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
              <ProjectCard
                project={featuredLead}
                onSelect={setSelectedProject}
                featuredLayout
              />
              {featuredSecondary.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onSelect={setSelectedProject}
                />
              ))}
            </div>
          )}

          {gridProjects.length > 0 && (
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              {gridProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onSelect={setSelectedProject}
                />
              ))}
            </div>
          )}
        </Reveal>
      </div>

      <ProjectDialog
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}

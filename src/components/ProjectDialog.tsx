import { useEffect, useId, useRef } from 'react';
import { ArrowUpRight, CheckCircle2, Lock, X } from 'lucide-react';
import type { ProjectItem } from '../data/projects';

interface ProjectDialogProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDialog({ project, onClose }: ProjectDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [project]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      onClose();
    };

    dialog.addEventListener('close', handleClose);
    return () => dialog.removeEventListener('close', handleClose);
  }, [onClose]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if ('closedBy' in HTMLDialogElement.prototype) return;

    const isOutside = (event: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    const handlePointerDown = (event: PointerEvent) => {
      pressedOutside = isOutside(event);
    };
    const handlePointerUp = (event: PointerEvent) => {
      if (pressedOutside && isOutside(event)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', handlePointerDown);
    dialog.addEventListener('pointerup', handlePointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', handlePointerDown);
      dialog.removeEventListener('pointerup', handlePointerUp);
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      {...({ closedby: 'any' } as Record<string, string>)}
      className="case-study-dialog m-auto w-[min(92vw,46rem)] max-h-[88dvh] rounded-lg border p-0 shadow-2xl"
      style={{
        borderColor: 'var(--border-subtle)',
        backgroundColor: 'var(--bg-card)',
        color: 'var(--text-primary)',
      }}
    >
      {project && (
        <div className="flex max-h-[88dvh] flex-col">
          <div
            className="flex items-start justify-between gap-4 border-b px-6 py-5 sm:px-8"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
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
              <h1
                id={titleId}
                className="mt-2 text-2xl font-semibold tracking-tight"
                style={{ color: 'var(--text-primary)' }}
              >
                {project.name}
              </h1>
            </div>

            <form method="dialog">
              <button
                type="submit"
                autoFocus
                aria-label="Close project details"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border transition-colors"
                style={{
                  borderColor: 'var(--border-subtle)',
                  backgroundColor: 'var(--bg-secondary)',
                  color: 'var(--text-secondary)',
                }}
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          </div>

          <div className="overflow-y-auto px-6 py-6 sm:px-8">
            <div
              className="grid grid-cols-1 gap-4 rounded-md border p-4 sm:grid-cols-3"
              style={{
                borderColor: 'var(--border-subtle)',
                backgroundColor: 'var(--bg-secondary)',
              }}
            >
              <div>
                <div
                  className="font-mono text-[11px] uppercase tracking-wider"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Classification
                </div>
                <div
                  className="mt-1 text-xs font-medium"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {project.natureLabel}
                </div>
              </div>
              <div>
                <div
                  className="font-mono text-[11px] uppercase tracking-wider"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Role
                </div>
                <div
                  className="mt-1 text-xs font-medium"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {project.role}
                </div>
              </div>
              <div>
                <div
                  className="font-mono text-[11px] uppercase tracking-wider"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Status
                </div>
                <div
                  className="mt-1 text-xs font-medium"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {project.status}
                </div>
              </div>
            </div>

            <p
              className="mt-6 text-sm leading-relaxed sm:text-base"
              style={{ color: 'var(--text-secondary)' }}
            >
              {project.description}
            </p>

            {project.privacyNote && (
              <div
                className="mt-5 flex items-start gap-2.5 rounded-md border px-4 py-3 text-xs"
                style={{
                  borderColor: 'var(--border-subtle)',
                  backgroundColor: 'var(--bg-secondary)',
                  color: 'var(--text-secondary)',
                }}
              >
                <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{project.privacyNote}</span>
              </div>
            )}

            {project.subInitiatives && project.subInitiatives.length > 0 && (
              <div className="mt-6">
                <h2
                  className="font-mono text-xs uppercase tracking-[0.12em]"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Included Initiatives &amp; Prototypes
                </h2>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {project.subInitiatives.map((initiative) => (
                    <div
                      key={initiative.name}
                      className="rounded-md border p-3.5"
                      style={{
                        borderColor: 'var(--border-subtle)',
                        backgroundColor: 'var(--bg-secondary)',
                      }}
                    >
                      <div
                        className="text-sm font-medium"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {initiative.name}
                      </div>
                      <div
                        className="mt-1 text-xs"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {initiative.summary}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-6">
              <h2
                className="font-mono text-xs uppercase tracking-[0.12em]"
                style={{ color: 'var(--text-muted)' }}
              >
                Key Functionality &amp; Scope
              </h2>
              <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {project.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2 text-sm"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0"
                      style={{ color: 'var(--accent)' }}
                      aria-hidden="true"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <h2
                className="font-mono text-xs uppercase tracking-[0.12em]"
                style={{ color: 'var(--text-muted)' }}
              >
                Technologies
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border px-2.5 py-1 font-mono text-xs"
                    style={{
                      borderColor: 'var(--border-subtle)',
                      backgroundColor: 'var(--bg-secondary)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div
            className="flex flex-wrap items-center justify-between gap-3 border-t px-6 py-4 sm:px-8"
            style={{
              borderColor: 'var(--border-subtle)',
              backgroundColor: 'var(--bg-secondary)',
            }}
          >
            <div className="flex flex-wrap items-center gap-3">
              {project.website && (
                <a
                  href={project.website}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex h-9 items-center gap-1.5 rounded-md px-3.5 text-xs font-medium transition-opacity hover:opacity-90"
                  style={{
                    backgroundColor: 'var(--text-primary)',
                    color: 'var(--bg-primary)',
                  }}
                >
                  <span>Visit Live Website</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex h-9 items-center gap-1.5 rounded-md border px-3.5 text-xs font-medium"
                  style={{
                    borderColor: 'var(--border-subtle)',
                    backgroundColor: 'var(--bg-card)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <span>Repository</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>

            <form method="dialog" className="ml-auto">
              <button
                type="submit"
                className="inline-flex h-9 cursor-pointer items-center rounded-md border px-4 text-xs font-medium transition-colors"
                style={{
                  borderColor: 'var(--border-subtle)',
                  backgroundColor: 'var(--bg-card)',
                  color: 'var(--text-primary)',
                }}
              >
                Close
              </button>
            </form>
          </div>
        </div>
      )}
    </dialog>
  );
}

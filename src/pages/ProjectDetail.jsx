import { useEffect } from 'react'
import { PROJECTS_DATA } from '../data/projectsData'

function ProjectDetail({ project, onBack, onOpenProject }) {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [project])

  if (!project) {
    return (
      <div className="project-detail-page">
        <main className="detail-main">
          <div className="section-container">
            <div className="detail-not-found">
              <h1 className="detail-title">Project Not Found</h1>
              <p className="detail-lead">
                The requested case study could not be located.
              </p>
              <button
                type="button"
                className="subpage-back-btn"
                onClick={onBack}
              >
                <span className="back-arrow" aria-hidden="true">←</span>
                <span>Back to Portfolio</span>
              </button>
            </div>
          </div>
        </main>
      </div>
    )
  }

  const currentIdx = PROJECTS_DATA.findIndex((p) => p.id === project.id)
  const nextProject =
    currentIdx >= 0
      ? PROJECTS_DATA[(currentIdx + 1) % PROJECTS_DATA.length]
      : null

  return (
    <div className="project-detail-page">
      <header className="subpage-topbar">
        <div className="section-container subpage-topbar-inner">
          <button
            type="button"
            className="subpage-back-icon-btn"
            onClick={onBack}
            aria-label="Back to previous page"
            title="Back"
          >
            <svg
              viewBox="0 0 24 24"
              width="24"
              height="24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <span className="subpage-brand" aria-hidden="true">
            V<span className="subpage-brand-dot">.</span>
          </span>
        </div>
      </header>

      <main className="detail-main">
        <div className="section-container">
          {/* Editorial Title Banner */}
          <div className="detail-hero-header">
            {(!project.hideCaseBadge || project.categoryPills?.length > 0) && (
              <div className="detail-meta-kicker">
                {!project.hideCaseBadge && (
                  <span className="detail-index-badge">CASE {project.shortIndex}</span>
                )}
                {project.categoryPills?.map((pill) => (
                  <span key={pill} className="detail-cat-pill">
                    {pill}
                  </span>
                ))}
              </div>
            )}

            <h1 className="detail-title">{project.title}</h1>
            <p className="detail-tagline">{project.tagline}</p>
          </div>

          {/* Main Case Study Asymmetric Split */}
          <div className="detail-grid">
            <div className="detail-visual-column">
              <div className="detail-visual-frame">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={`${project.title} interface preview`}
                    className="detail-overview-image"
                  />
                ) : (
                  <div className="detail-media-blank">
                    <span>Preview in Development</span>
                  </div>
                )}
              </div>

              {project.projectUrl && (
                <div className="detail-action-banner">
                  <a
                    href={project.projectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="detail-primary-cta"
                  >
                    <span>
                      {project.projectUrlLabel || 'Open Interactive Prototype'}
                    </span>
                    <span className="cta-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                </div>
              )}
            </div>

            <div className="detail-content-column">
              <div className="detail-summary-block">
                <h2 className="detail-section-label">Project Overview</h2>
                <p className="detail-overview-text">{project.overview}</p>
              </div>

              {project.processNote && (
                <div className="detail-thinking-box">
                  <h2 className="detail-section-label">
                    Here’s what I was thinking when I made this
                  </h2>
                  <p className="detail-thinking-text">{project.processNote}</p>
                </div>
              )}

              <div className="detail-divider" aria-hidden="true" />

              <div className="detail-meta-grid">
                <div className="detail-meta-item">
                  <span className="meta-label">Context</span>
                  <span className="meta-value">{project.client}</span>
                </div>

                <div className="detail-meta-item">
                  <span className="meta-label">My Role</span>
                  <span className="meta-value">{project.role}</span>
                </div>

                <div className="detail-meta-item">
                  <span className="meta-label">Timeline</span>
                  <span className="meta-value">{project.duration}</span>
                </div>

                <div className="detail-meta-item">
                  <span className="meta-label">Tools &amp; Technologies</span>
                  <div className="detail-meta-stacks">
                    {project.stacks &&
                      project.stacks.map((stack) => {
                        const name =
                          typeof stack === 'string' ? stack : stack.name
                        const icon =
                          typeof stack === 'object' ? stack.icon : null
                        return (
                          <span key={name} className="meta-stack-pill">
                            {icon && (
                              <img
                                src={icon}
                                alt=""
                                className="meta-stack-logo"
                                aria-hidden="true"
                              />
                            )}
                            <span>{name}</span>
                          </span>
                        )
                      })}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Next Case Study Stepping Stone */}
          {nextProject && onOpenProject && (
            <div className="detail-next-bar">
              <span className="detail-next-label">Next Case Study</span>
              <button
                type="button"
                className="detail-next-btn"
                onClick={() => onOpenProject(nextProject.slug || nextProject.id)}
              >
                <span className="detail-next-title">{nextProject.title}</span>
                <span className="detail-next-sub">— {nextProject.tagline}</span>
                <span className="detail-next-arrow" aria-hidden="true">→</span>
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

export default ProjectDetail

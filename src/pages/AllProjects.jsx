import { useEffect, useState } from 'react'
import { PROJECTS_DATA } from '../data/projectsData'

function AllProjects({ onBack, onOpenProject }) {
  const [openNoteProjectId, setOpenNoteProjectId] = useState(null)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="projects-archive-page">
      <header className="subpage-topbar">
        <div className="section-container subpage-topbar-inner">
          <button
            type="button"
            className="subpage-back-icon-btn"
            onClick={onBack}
            aria-label="Back to Portfolio"
            title="Back to Portfolio"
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

      <main className="archive-main">
        <div className="section-container">
          <div className="archive-header">
            <h1 className="archive-headline">
              Selected design &amp;{' '}
              <span className="headline-italic-accent">frontend work.</span>
            </h1>
            <p className="archive-lead">
              A complete look at the interfaces, interactive prototypes, and web
              applications I’ve designed and built.
            </p>
          </div>

          <div className="archive-projects-grid">
            {PROJECTS_DATA.map((project) => {
              const isNoteOpen = openNoteProjectId === project.id
              return (
                <article key={project.id} className="archive-card">
                  <div
                    className="archive-media-slot"
                    onClick={() => onOpenProject?.(project.slug || project.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        onOpenProject?.(project.slug || project.id)
                      }
                    }}
                    aria-label={`Open ${project.title} case study`}
                  >
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={project.title}
                        className="card-overview-image"
                        loading="lazy"
                      />
                    ) : (
                      <div className="card-overview-blank" />
                    )}

                    {project.processNote && (
                      <>
                        <button
                          type="button"
                          className={`slide-insight-toggle ${
                            isNoteOpen ? 'is-open' : ''
                          }`}
                          onClick={(e) => {
                            e.stopPropagation()
                            setOpenNoteProjectId((prev) =>
                              prev === project.id ? null : project.id
                            )
                          }}
                          aria-expanded={isNoteOpen}
                        >
                          <span className="insight-sparkle" aria-hidden="true">
                            ✦
                          </span>
                          <span>
                            {isNoteOpen ? 'Close Note' : 'Behind the Build'}
                          </span>
                        </button>

                        <div
                          className={`slide-insight-drawer ${
                            isNoteOpen ? 'is-open' : ''
                          }`}
                          onClick={(e) => e.stopPropagation()}
                        >
                          <span className="insight-drawer-kicker">
                            Here’s what I was thinking when I made this
                          </span>
                          <p className="insight-drawer-text">
                            {project.processNote}
                          </p>
                          <div className="insight-drawer-meta">
                            <span>{project.client}</span>
                            <span>·</span>
                            <span>{project.duration}</span>
                          </div>
                        </div>
                      </>
                    )}
                  </div>

                  <div className="archive-card-body">
                    <div className="slide-heading-group">
                      <h2 className="archive-card-title">
                        {project.fullTitle || project.title}
                      </h2>
                      <p className="archive-card-tagline">{project.tagline}</p>
                    </div>

                    <p className="archive-card-desc">
                      {project.cardDescription || project.overview}
                    </p>

                    <div className="archive-card-footer">
                      <span className="slide-year-tag">
                        {project.client} · {project.year}
                      </span>

                      <button
                        type="button"
                        className="archive-open-btn"
                        onClick={() => {
                          if (onOpenProject) {
                            onOpenProject(project.slug || project.id)
                          } else if (project.projectUrl) {
                            window.open(
                              project.projectUrl,
                              '_blank',
                              'noopener,noreferrer'
                            )
                          }
                        }}
                      >
                        <span>Explore Details</span>
                      </button>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>

          <div className="archive-bottom-nav">
            <button
              type="button"
              className="archive-bottom-back-btn"
              onClick={onBack}
            >
              <span>Back to Previous Page</span>
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}

export default AllProjects

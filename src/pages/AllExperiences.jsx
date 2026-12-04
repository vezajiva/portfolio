import { useEffect } from 'react'
import { EXPERIENCES_DATA } from '../data/experiencesData'
import PhotoCarousel from '../components/PhotoCarousel'

function AllExperiences({ onBack }) {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="experiences-archive-page">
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
            <span className="archive-kicker">Experience Journal — {EXPERIENCES_DATA.length} Entries</span>
            <h1 className="archive-headline">
              Communities, research &amp;{' '}
              <span className="headline-italic-accent">leadership.</span>
            </h1>
            <p className="archive-lead">
              A visual record of community roles, published research, academic
              competitions, and event collaborations outside the code editor.
            </p>
          </div>

          <div className="experiences-grid">
            {EXPERIENCES_DATA.map((exp) => (
              <article key={exp.id} className="experience-journal-card">
                <div className="journal-photo-slot">
                  <PhotoCarousel
                    images={exp.images || (exp.image ? [exp.image] : [])}
                    alt={exp.title.trim()}
                    hasCertificate={exp.hasCertificate}
                    certificateImage={exp.certificateImage}
                    certificatePdf={exp.certificatePdf}
                    pdfUrl={exp.pdfUrl}
                    articleUrl={exp.articleUrl}
                    actionLabel={exp.actionLabel}
                    actionType={exp.actionType}
                    year={exp.year}
                    className="journal-carousel-frame"
                  />
                </div>

                <div className="journal-content">
                  <div className="journal-meta-row">
                    <span className="journal-category">{exp.category}</span>
                    <span className="journal-year">{exp.year}</span>
                  </div>

                  <h2 className="journal-title">{exp.title.trim()}</h2>
                  <span className="journal-organization">{exp.organization}</span>
                  <p className="journal-description">{exp.description}</p>
                </div>
              </article>
            ))}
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

export default AllExperiences

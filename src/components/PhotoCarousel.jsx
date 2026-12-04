import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { Award, BookOpen, ExternalLink, X } from 'lucide-react'

/**
 * PhotoCarousel component
 * - Single / multi-image slider with hardware-accelerated horizontal slide transition.
 * - Interactive action button:
 *     - "View Certificate" (Award icon) for certificate milestones.
 *     - "Read Article" / "Read Paper" (BookOpen icon) for published journals with a scrollable PDF reader modal.
 */
function PhotoCarousel({
  images = [],
  alt = '',
  hasCertificate = false,
  certificateImage = null,
  certificatePdf = null,
  pdfUrl = null,
  articleUrl = null,
  actionLabel = null,
  actionType = null,
  year = '',
  className = '',
}) {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [prevImages, setPrevImages] = useState(images)
  const [isModalOpen, setIsModalOpen] = useState(false)

  // Reset slide index if images array reference changes
  if (prevImages !== images) {
    setPrevImages(images)
    setCurrentSlide(0)
  }

  const validImages = Array.isArray(images) && images.length > 0 ? images : []
  const total = validImages.length

  const isPdf = actionType === 'pdf' || Boolean(pdfUrl)
  const isLink = actionType === 'link' || Boolean(articleUrl)
  const hasAction = hasCertificate || isPdf || isLink
  const displayLabel =
    actionLabel ||
    (isLink ? 'View Article' : isPdf ? 'Read Article' : 'View Certificate')

  // Resolve certificate image source if applicable
  const certSrc =
    certificateImage ||
    (validImages.length > 1 ? validImages[1] : validImages[0])

  // Handle ESC key to close modal
  useEffect(() => {
    if (!isModalOpen) return

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsModalOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isModalOpen])

  if (total === 0) {
    return (
      <div className={`${className} photo-slot-empty`}>
        <div className="storyboard-blank-content">
          <span className="storyboard-blank-icon" aria-hidden="true">
            ✦
          </span>
          <span className="storyboard-blank-label">Documentation Preview</span>
        </div>
      </div>
    )
  }

  const handlePrev = (e) => {
    e.stopPropagation()
    setCurrentSlide((prev) => (prev === 0 ? total - 1 : prev - 1))
  }

  const handleNext = (e) => {
    e.stopPropagation()
    setCurrentSlide((prev) => (prev + 1) % total)
  }

  const handleDotClick = (e, idx) => {
    e.stopPropagation()
    setCurrentSlide(idx)
  }

  const handleActionClick = (e) => {
    e.stopPropagation()

    if (!isPdf) {
      // For certificate: smoothly navigate to certificate slide if in images array
      if (certificateImage && validImages.includes(certificateImage)) {
        const certIdx = validImages.indexOf(certificateImage)
        setCurrentSlide(certIdx)
      } else if (validImages.length > 1) {
        setCurrentSlide(1)
      }
    }

    setIsModalOpen(true)
  }

  return (
    <div className={`photo-carousel-wrapper ${className}`}>
      {/* Sliding track for silky-smooth carousel transitions */}
      <div
        className="carousel-track"
        style={{
          transform: `translate3d(-${currentSlide * 100}%, 0, 0)`,
        }}
      >
        {validImages.map((src, idx) => (
          <div key={idx} className="carousel-slide">
            <img
              src={src}
              alt={`${alt} slide ${idx + 1}`}
              className="photo-carousel-img"
              decoding="async"
            />
          </div>
        ))}
      </div>

      {/* Multiple Slides Controls: Instagram-like arrows & bottom-center dots */}
      {total > 1 && (
        <>
          <button
            type="button"
            className="carousel-arrow-btn carousel-arrow-left"
            onClick={handlePrev}
            aria-label="Previous slide"
          >
            <svg
              viewBox="0 0 24 24"
              width="15"
              height="15"
              stroke="currentColor"
              strokeWidth="2.5"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          <button
            type="button"
            className="carousel-arrow-btn carousel-arrow-right"
            onClick={handleNext}
            aria-label="Next slide"
          >
            <svg
              viewBox="0 0 24 24"
              width="15"
              height="15"
              stroke="currentColor"
              strokeWidth="2.5"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>

          <div
            className="carousel-dots-container"
            role="tablist"
            aria-label="Photo slides navigation"
          >
            {validImages.map((_, dotIdx) => (
              <button
                key={dotIdx}
                type="button"
                className={`carousel-dot ${dotIdx === currentSlide ? 'is-active' : ''}`}
                onClick={(e) => handleDotClick(e, dotIdx)}
                aria-label={`Slide ${dotIdx + 1} of ${total}`}
              />
            ))}
          </div>
        </>
      )}

      {/* Interactive Action Button: "View Certificate" | "Read Article" | "View Article" */}
      {hasAction && (
        isLink && articleUrl ? (
          <a
            href={articleUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="storyboard-cert-btn"
            aria-label={displayLabel}
            title={`Read article on Kompasiana: ${alt}`}
            onClick={(e) => e.stopPropagation()}
          >
            <BookOpen size={13} strokeWidth={2.2} className="cert-btn-icon" aria-hidden="true" />
            <span>{displayLabel}</span>
          </a>
        ) : (
          <button
            type="button"
            className="storyboard-cert-btn"
            onClick={handleActionClick}
            aria-label={displayLabel}
            title={isPdf ? 'Click to read full journal paper' : 'Click to view certificate'}
          >
            {isPdf ? (
              <BookOpen size={13} strokeWidth={2.2} className="cert-btn-icon" aria-hidden="true" />
            ) : (
              <Award size={13} strokeWidth={2.2} className="cert-btn-icon" aria-hidden="true" />
            )}
            <span>{displayLabel}</span>
          </button>
        )
      )}

      {/* Floating Year / Stamp Tag */}
      {year && (
        <div className="storyboard-floating-index">
          <span>{year}</span>
        </div>
      )}

      {/* Interactive Modal portaled to document.body so fixed positioning covers full viewport */}
      {isModalOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="cert-modal-backdrop"
            onClick={() => setIsModalOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label={displayLabel}
          >
            <div
              className={`cert-modal-content ${isPdf ? 'is-pdf-modal' : ''}`}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="cert-modal-header">
                <div className="cert-modal-title-group">
                  {isPdf ? (
                    <BookOpen size={16} strokeWidth={2.2} className="cert-modal-icon" />
                  ) : (
                    <Award size={16} strokeWidth={2.2} className="cert-modal-icon" />
                  )}
                  <span className="cert-modal-title">
                    {isPdf ? 'Published Research Article' : 'Certificate of Achievement'}
                  </span>
                </div>

                <div className="cert-modal-actions">
                  {isPdf && pdfUrl && (
                    <a
                      href={pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cert-modal-external-link"
                      title="Open PDF in new tab"
                    >
                      <ExternalLink size={13} />
                      <span>Open in Tab</span>
                    </a>
                  )}
                  {!isPdf && certificatePdf && (
                    <a
                      href={certificatePdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cert-modal-external-link"
                      title="Open official certificate PDF"
                    >
                      <ExternalLink size={13} />
                      <span>Official PDF</span>
                    </a>
                  )}
                  <button
                    type="button"
                    className="cert-modal-close-btn"
                    onClick={() => setIsModalOpen(false)}
                    aria-label="Close"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>

              {/* Modal Body: Scrollable PDF Viewer OR High-Res Image */}
              {isPdf && pdfUrl ? (
                <div className="pdf-modal-body">
                  <iframe
                    src={`${pdfUrl}#toolbar=1`}
                    className="pdf-modal-frame"
                    title={alt || 'Published Journal Article'}
                  />
                </div>
              ) : certSrc ? (
                <div className="cert-modal-img-wrapper">
                  <img
                    src={certSrc}
                    alt={`${alt} Certificate`}
                    className="cert-modal-img"
                  />
                </div>
              ) : null}
            </div>
          </div>,
          document.body
        )}
    </div>
  )
}

export default PhotoCarousel

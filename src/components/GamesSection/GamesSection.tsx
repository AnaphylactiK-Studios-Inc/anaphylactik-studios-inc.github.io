import { useCallback, useEffect, useState, type FC } from 'react';
import styles from './GamesSection.module.scss';
import YouTubeFacade from './YouTubeFacade/YouTubeFacade';
import SectionTag from '../SectionTag/SectionTag';

const screenshots = Object.entries(
  import.meta.glob('../../assets/images/pdk2003/pdk2003-screenshot-*.png', {
    eager: true,
    import: 'default',
  }) as Record<string, string>
)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([, src]) => src);

const MOBILE_QUERY = '(max-width: 800px)';

// Trailer is slide 0 of the merged mobile carousel.
const slideCount = screenshots.length + 1;

const useIsMobile = () => {
  const [isMobile, setIsMobile] = useState(
    () => window.matchMedia(MOBILE_QUERY).matches
  );

  useEffect(() => {
    const mql = window.matchMedia(MOBILE_QUERY);
    const onChange = () => setIsMobile(mql.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);

  return isMobile;
};

const GamesSection: FC = () => {
  const isMobile = useIsMobile();
  const count = screenshots.length;

  // Merged mobile carousel: 0 = trailer, 1..count = screenshots.
  const [slideIndex, setSlideIndex] = useState(0);
  const isTrailerSlide = slideIndex === 0;

  // Separate desktop screenshot carousel (trailer has its own block).
  const [screenshotIndex, setScreenshotIndex] = useState(0);

  const [isOpen, setIsOpen] = useState(false);
  const [entered, setEntered] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const nextSlide = useCallback(
    () => setSlideIndex((i) => (i + 1) % slideCount),
    []
  );
  const prevSlide = useCallback(
    () => setSlideIndex((i) => (i - 1 + slideCount) % slideCount),
    []
  );

  const nextScreenshot = useCallback(
    () => setScreenshotIndex((i) => (i + 1) % count),
    [count]
  );
  const prevScreenshot = useCallback(
    () => setScreenshotIndex((i) => (i - 1 + count) % count),
    [count]
  );

  const lightboxNext = useCallback(
    () => setLightboxIndex((i) => (i + 1) % count),
    [count]
  );
  const lightboxPrev = useCallback(
    () => setLightboxIndex((i) => (i - 1 + count) % count),
    [count]
  );

  const openLightbox = useCallback(() => {
    if (isMobile) {
      if (isTrailerSlide) return;
      setLightboxIndex(slideIndex - 1);
    } else {
      setLightboxIndex(screenshotIndex);
    }
    setIsOpen(true);
  }, [isMobile, isTrailerSlide, slideIndex, screenshotIndex]);
  const closeLightbox = useCallback(() => {
    setEntered(false);
    // Fallback in case onTransitionEnd below doesn't fire.
    window.setTimeout(() => setIsOpen(false), 300);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const id = requestAnimationFrame(() => setEntered(true));
    return () => cancelAnimationFrame(id);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowRight') lightboxNext();
      else if (e.key === 'ArrowLeft') lightboxPrev();
    };

    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, lightboxNext, lightboxPrev, closeLightbox]);

  const lightboxSrc = screenshots[lightboxIndex];

  return (
    <section className={styles.GamesSection} id="games">
      <SectionTag number={1} label="Featured Game" variant="yellow" />
      <div className={styles.content}>
        <div className={styles.leftCol}>
         <h2>Peanut & Dreadnought Killer <span className="orange">2003</span></h2>
         <p>A third-person puzzle adventure where you control <span className="yellow">Peanut</span>, a nimble post-apocalyptic mouse, and her towering mech companion <span className="orange">Dreadnought Killer</span>. Work together to escape a ruined facility in an alternate timeline where Y2K did end the world.</p>

          <ul className={styles.boxes}>
            <li>
              <h3>Status</h3>
              <p>Live</p>
            </li>
            <li>
              <h3>Genre</h3>
              <p>3D Puzzle, Adventure</p>
            </li>
            <li>
              <h3>Platforms</h3>
              <p>PC (Windows)</p>
            </li>
            <li>
              <h3>Updates</h3>
              <p>Completed</p>
            </li>
          </ul>

          <div className={styles.buttons}>
            <a className={styles.playBtn} href="https://anaphylactik-studios.itch.io/peanut-and-dreadnought-killer-2003" target="_blank" rel="noopener noreferrer">
              Play on Itch.io
              <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24">
	              <g fill="currentColor">
		              <path d="M15.64 7.025h-3.622v-2h7v7h-2v-3.55l-4.914 4.914l-1.414-1.414z"></path>
		              <path d="M10.982 6.975h-6v12h12v-6h-2v4h-8v-8h4z"></path>
              	</g>
              </svg>
            </a>
            <a className={styles.devLogBtn} href="" target="_blank" rel="noopener noreferrer">
              / Dev Logs
            </a>
          </div>
        </div>


        <div className={styles.rightCol}>
          {isMobile ? (
            <div className={styles.gallery}>
              <div className={styles.viewport}>
                <div
                  key="trailer-slide"
                  className={`${styles.slide} ${isTrailerSlide ? styles.slideActive : ''}`}
                  aria-hidden={!isTrailerSlide}
                >
                  <YouTubeFacade
                    id="dq-B-aCkp84"
                    title="Peanut & Dreadnought Killer 2003 Trailer"
                  />
                </div>

                {screenshots.map((src, i) => (
                  <img
                    key={src}
                    src={src}
                    alt={`PDK2003 screenshot ${i + 1}`}
                    className={`${styles.slide} ${!isTrailerSlide && slideIndex - 1 === i ? styles.slideActive : ''}`}
                    aria-hidden={isTrailerSlide || slideIndex - 1 !== i}
                  />
                ))}

                <div className={styles.topBar}>
                  <span className={styles.label}>{isTrailerSlide ? 'Trailer' : 'Screenshots'}</span>
                  {!isTrailerSlide && (
                    <button
                      type="button"
                      className={styles.expandBtn}
                      onClick={openLightbox}
                      aria-label="Expand screenshot"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24">
                        <path fill="currentColor" d="M9 20v3H2v-1H1v-7h3v5zM9 1v3H4v5H1V2h1V1zm14 14v7h-1v1h-7v-3h5v-5zm0-13v7h-3V4h-5V1h7v1z"></path>
                      </svg>
                    </button>
                  )}
                </div>

                {slideCount > 1 && (
                  <>
                    <button
                      type="button"
                      className={`${styles.navBtn} ${styles.prev}`}
                      onClick={prevSlide}
                      aria-label="Previous media"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24">
                        <path fill="currentColor" d="M11 13h1v1h1v1h1v1h1v1h1v1h1v1h-1v1h-1v-1h-1v-1h-1v-1h-1v-1h-1v-1h-1v-1H9v-1H8v-2h1v-1h1V9h1V8h1V7h1V6h1V5h1V4h1v1h1v1h-1v1h-1v1h-1v1h-1v1h-1v1h-1z"></path>
                      </svg>
                    </button>
                    <button
                      type="button"
                      className={`${styles.navBtn} ${styles.next}`}
                      onClick={nextSlide}
                      aria-label="Next media"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24">
                        <path fill="currentColor" d="M16 11v2h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1H9v1H8v-1H7v-1h1v-1h1v-1h1v-1h1v-1h1v-1h1v-2h-1v-1h-1V9h-1V8H9V7H8V6H7V5h1V4h1v1h1v1h1v1h1v1h1v1h1v1z"></path>
                      </svg>
                    </button>
                  </>
                )}

                <div className={styles.indexBox}>
                  {String(slideIndex + 1).padStart(2, '0')} / {String(slideCount).padStart(2, '0')}
                </div>
              </div>
            </div>
          ) : (
            <>
              <div className={styles.trailer}>
                <YouTubeFacade
                  id="dq-B-aCkp84"
                  title="Peanut & Dreadnought Killer 2003 Trailer"
                />
                <div className={styles.topBar}>
                  <span className={styles.label}>Trailer</span>
                </div>
              </div>

              <div className={styles.gallery}>
                <div className={styles.viewport}>
                  {screenshots.map((src, i) => (
                    <img
                      key={src}
                      src={src}
                      alt={`PDK2003 screenshot ${i + 1}`}
                      className={`${styles.slide} ${i === screenshotIndex ? styles.slideActive : ''}`}
                      aria-hidden={i !== screenshotIndex}
                    />
                  ))}

                  <div className={styles.topBar}>
                    <span className={styles.label}>Screenshots</span>
                    <button
                      type="button"
                      className={styles.expandBtn}
                      onClick={openLightbox}
                      aria-label="Expand screenshot"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24">
                        <path fill="currentColor" d="M9 20v3H2v-1H1v-7h3v5zM9 1v3H4v5H1V2h1V1zm14 14v7h-1v1h-7v-3h5v-5zm0-13v7h-3V4h-5V1h7v1z"></path>
                      </svg>
                    </button>
                  </div>

                  {count > 1 && (
                    <>
                      <button
                        type="button"
                        className={`${styles.navBtn} ${styles.prev}`}
                        onClick={prevScreenshot}
                        aria-label="Previous screenshot"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24">
                          <path fill="currentColor" d="M11 13h1v1h1v1h1v1h1v1h1v1h1v1h-1v1h-1v-1h-1v-1h-1v-1h-1v-1h-1v-1h-1v-1H9v-1H8v-2h1v-1h1V9h1V8h1V7h1V6h1V5h1V4h1v1h1v1h-1v1h-1v1h-1v1h-1v1h-1v1h-1z"></path>
                        </svg>
                      </button>
                      <button
                        type="button"
                        className={`${styles.navBtn} ${styles.next}`}
                        onClick={nextScreenshot}
                        aria-label="Next screenshot"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24">
                          <path fill="currentColor" d="M16 11v2h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1H9v1H8v-1H7v-1h1v-1h1v-1h1v-1h1v-1h1v-1h1v-2h-1v-1h-1V9h-1V8H9V7H8V6H7V5h1V4h1v1h1v1h1v1h1v1h1v1h1v1z"></path>
                        </svg>
                      </button>
                    </>
                  )}

                  <div className={styles.indexBox}>
                    {String(screenshotIndex + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {isOpen && (
        <div
          className={`${styles.lightbox} ${entered ? styles.lightboxOpen : ''}`}
          role="dialog"
          aria-modal="true"
          aria-label="Screenshot viewer"
          onClick={closeLightbox}
          onTransitionEnd={(e) => {
            // When the fade-out finishes, unmount the lightbox.
            if (e.target === e.currentTarget && !entered) setIsOpen(false);
          }}
        >
          <button
            type="button"
            className={styles.closeBtn}
            onClick={closeLightbox}
            aria-label="Close"
          >
            ×
          </button>

          {/* Stop clicks on the controls/image from closing the lightbox. */}
          <div className={styles.lightboxInner} onClick={(e) => e.stopPropagation()}>
            {count > 1 && (
              <button
                type="button"
                className={`${styles.navBtn} ${styles.prev}`}
                onClick={lightboxPrev}
                aria-label="Previous screenshot"
              >
                ‹
              </button>
            )}

            <img src={lightboxSrc} alt={`PDK2003 screenshot ${lightboxIndex + 1}`} />

            {count > 1 && (
              <button
                type="button"
                className={`${styles.navBtn} ${styles.next}`}
                onClick={lightboxNext}
                aria-label="Next screenshot"
              >
                ›
              </button>
            )}
          </div>

          <div className={styles.counter}>
            {lightboxIndex + 1} / {count}
          </div>
        </div>
      )}
    </section>
  );
};

export default GamesSection;

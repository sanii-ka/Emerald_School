import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import { Newspaper, ChevronDown, ArrowRight, Menu } from 'lucide-react';
import { navLinks, heroSlides, tickerNews } from '../data/siteData';
import {
  getTopLevelPath,
  resolveSubItems,
  getActiveMenuLabel,
} from '../utils/navConfig';
import { TextReveal } from './MotionPrimitives';
import { EASE_LUXURY } from '../utils/motionConstants';
import MobileNavDrawer from './MobileNavDrawer';
import './HeroHeader.css';

export default function HeroHeader({ onOpenEnquiry }) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const heroRef = useRef(null);
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothPointerX = useSpring(pointerX, { stiffness: 48, damping: 22 });
  const smoothPointerY = useSpring(pointerY, { stiffness: 48, damping: 22 });
  const cameraRotateX = useTransform(smoothPointerY, [-1, 1], [0.65, -0.65]);
  const cameraRotateY = useTransform(smoothPointerX, [-1, 1], [-0.9, 0.9]);

  const activeMenu = getActiveMenuLabel(location.pathname);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.055]);
  const captionY = useTransform(scrollYProgress, [0, 1], [0, -32]);
  const captionOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.3]);

  const handlePointerMove = (event) => {
    if (shouldReduceMotion || event.pointerType === 'touch') return;
    const bounds = heroRef.current?.getBoundingClientRect();
    if (!bounds) return;
    pointerX.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 2);
    pointerY.set(((event.clientY - bounds.top) / bounds.height - 0.5) * 2);
  };

  const resetPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % heroSlides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const currentSlide = heroSlides[slideIndex];

  return (
    <section
      id="home"
      ref={heroRef}
      className="hero-wrapper"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
    >
      {/* Parallax & Masked Background Slideshow */}
      <motion.div
        className="hero-bg-stage"
        aria-hidden="true"
        style={
          shouldReduceMotion
            ? undefined
            : {
                y: bgY,
                scale: bgScale,
                rotateX: cameraRotateX,
                rotateY: cameraRotateY,
                transformPerspective: 1400,
              }
        }
        initial={shouldReduceMotion ? false : { clipPath: 'inset(0 0 8% 0)', opacity: 0.7 }}
        animate={{ clipPath: 'inset(0 0 0% 0)', opacity: 1 }}
        transition={{ duration: 1.05, ease: EASE_LUXURY }}
      >
        <AnimatePresence mode="sync">
          <motion.div
            key={currentSlide.image}
            className="hero-bg-slide"
            style={{ backgroundImage: `url(${currentSlide.image})` }}
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 1.07 }}
            animate={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 1, scale: 1.01 }
            }
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.0, ease: EASE_LUXURY },
              scale: { duration: 6.2, ease: 'easeOut' },
            }}
          />
        </AnimatePresence>
      </motion.div>

      <div className="hero-overlay" />

      {/* Fixed Glassmorphic Site Header */}
      <motion.header
        className={`site-header ${isScrolled ? 'scrolled' : ''}`}
        initial={shouldReduceMotion ? false : { y: -22, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: EASE_LUXURY }}
      >
        <div className="header-inner">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: EASE_LUXURY }}
          >
            <Link to="/" className="logo-lockup">
              <motion.div
                className="logo-emblem"
                whileHover={{ scale: 1.07, rotate: -3 }}
                transition={{ duration: 0.25, ease: EASE_LUXURY }}
              >
                E
              </motion.div>
              <div className="logo-text-group">
                <span className="logo-title">EMERALD</span>
                <span className="logo-subtitle">Heights School, Akola</span>
                <span className="logo-tagline">Together we build better tomorrow</span>
              </div>
            </Link>
          </motion.div>

          <nav className="main-nav" aria-label="Primary Navigation">
            {navLinks.map((item, idx) => {
              const subItems = resolveSubItems(item, false);
              const hasDropdown = subItems.length > 0;
              const topPath = getTopLevelPath(item.label);
              const isActive = activeMenu === item.label;
              const isOpen = openDropdown === item.label;

              return (
                <motion.div
                  key={item.label}
                  className={`nav-item ${isActive ? 'active' : ''} ${isOpen ? 'open' : ''}`}
                  onMouseEnter={() => hasDropdown && setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                  onFocus={() => hasDropdown && setOpenDropdown(item.label)}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget)) {
                      setOpenDropdown(null);
                    }
                  }}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.12 + idx * 0.045,
                    ease: EASE_LUXURY,
                  }}
                >
                  {topPath ? (
                    <Link to={topPath} className="nav-link-trigger">
                      <span>{item.label}</span>
                      {hasDropdown && (
                        <ChevronDown
                          size={13}
                          className={`nav-chevron ${isOpen ? 'rotated' : ''}`}
                        />
                      )}
                    </Link>
                  ) : (
                    <a href={item.href} className="nav-link-trigger">
                      <span>{item.label}</span>
                      {hasDropdown && (
                        <ChevronDown
                          size={13}
                          className={`nav-chevron ${isOpen ? 'rotated' : ''}`}
                        />
                      )}
                    </a>
                  )}

                  {isActive && (
                    <motion.span
                      layoutId="heroActiveNavIndicator"
                      className="nav-active-indicator"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}

                  <AnimatePresence>
                    {hasDropdown && isOpen && (
                      <motion.div
                        className="dropdown-menu"
                        initial={{ opacity: 0, y: 10, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.98 }}
                        transition={{ duration: 0.22, ease: EASE_LUXURY }}
                      >
                        {subItems.map((sub, subIdx) =>
                          sub.path ? (
                            <motion.div
                              key={sub.label}
                              initial={shouldReduceMotion ? false : { opacity: 0, x: -6 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{
                                duration: 0.2,
                                delay: subIdx * 0.03,
                                ease: EASE_LUXURY,
                              }}
                            >
                              <Link
                                to={sub.path}
                                style={{ display: 'block', width: '100%' }}
                                onClick={() => setOpenDropdown(null)}
                              >
                                {sub.label}
                              </Link>
                            </motion.div>
                          ) : (
                            <motion.div
                              key={sub.label}
                              initial={shouldReduceMotion ? false : { opacity: 0, x: -6 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{
                                duration: 0.2,
                                delay: subIdx * 0.03,
                                ease: EASE_LUXURY,
                              }}
                            >
                              <a
                                href={sub.href || item.href}
                                style={{ display: 'block', width: '100%' }}
                                onClick={() => setOpenDropdown(null)}
                              >
                                {sub.label}
                              </a>
                            </motion.div>
                          )
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </nav>

          <button
            type="button"
            className="hero-mobile-menu-btn"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
          >
            <Menu size={22} />
          </button>
        </div>
      </motion.header>

      <MobileNavDrawer
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        activeMenu={activeMenu}
        onOpenEnquiry={onOpenEnquiry}
      />

      {/* Cinematic Foreground Hero Caption */}
      <motion.div
        className="hero-caption-container"
        style={shouldReduceMotion ? undefined : { y: captionY, opacity: captionOpacity }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={slideIndex}
            className="hero-slide-content"
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.45, ease: EASE_LUXURY }}
          >
            <TextReveal
              text={currentSlide.title}
              as="h1"
              className="hero-main-title"
              immediate
              stagger={0.055}
              duration={0.68}
            />

            <motion.div
              className="hero-accent-line"
              initial={shouldReduceMotion ? false : { scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.65, delay: 0.25, ease: EASE_LUXURY }}
            />

            <motion.p
              className="hero-sub-title"
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, y: 14, letterSpacing: '1.6px' }
              }
              animate={{ opacity: 1, y: 0, letterSpacing: '0.6px' }}
              transition={{ duration: 0.65, delay: 0.28, ease: EASE_LUXURY }}
            >
              {currentSlide.subtitle}
            </motion.p>
          </motion.div>
        </AnimatePresence>

        <motion.div
          className="hero-actions"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.42, ease: EASE_LUXURY }}
        >
          <motion.button
            type="button"
            className="hero-btn-primary ehs-sheen-btn ehs-arrow-hover"
            onClick={onOpenEnquiry}
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <span>Admission Enquiry</span>
            <ArrowRight size={15} className="ehs-arrow-icon" />
          </motion.button>
          <motion.div whileHover={{ y: -2, scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Link to="/about-ehs" className="hero-btn-secondary ehs-arrow-hover">
              <span>Explore Campus</span>
              <ArrowRight size={15} className="ehs-arrow-icon" />
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-dots"
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.55 }}
        >
          {heroSlides.map((_, idx) => (
            <button
              key={idx}
              type="button"
              className={`hero-dot ${idx === slideIndex ? 'active' : ''}`}
              onClick={() => setSlideIndex(idx)}
              aria-label={`Slide ${idx + 1}`}
            >
              {idx === slideIndex && !shouldReduceMotion && (
                <motion.span
                  key={`prog-${slideIndex}`}
                  className="hero-dot-progress"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 5.5, ease: 'linear' }}
                />
              )}
            </button>
          ))}
        </motion.div>

        <motion.a
          href="#welcome"
          className="hero-scroll-cue"
          aria-label="Scroll to Welcome section"
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 0.85 }}
          transition={{ duration: 0.7, delay: 0.75 }}
        >
          <span className="hero-scroll-line" />
        </motion.a>
      </motion.div>

      <motion.aside
        className="hero-identity-card"
        aria-label="Emerald Heights School, Akola, established 2003"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 14, rotateY: -8 }}
        animate={{ opacity: 1, y: 0, rotateY: 0 }}
        transition={{ duration: 0.7, delay: 0.45, ease: EASE_LUXURY }}
      >
        <span>ESTABLISHED</span>
        <strong>2003</strong>
        <small>EMERALD HEIGHTS · AKOLA</small>
      </motion.aside>

      {/* Bottom Latest News Strip */}
      <motion.div
        className="latest-news-bar"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.5, ease: EASE_LUXURY }}
      >
        <div className="news-bar-inner">
          <div className="latest-news-badge">
            <span className="news-live-dot" aria-hidden="true" />
            <Newspaper size={15} />
            <span>LATEST NEWS</span>
          </div>

          <div className="news-items-row">
            <div className="news-items-track">
              {[0, 1].map((copy) => (
                <div
                  key={copy}
                  className="news-items-set"
                  aria-hidden={copy === 1 ? 'true' : undefined}
                >
                  {tickerNews.map((news, idx) => (
                    <div key={`${copy}-${idx}`} className="news-ticker-item">
                      <span className="news-date-pill">
                        {news.day} {news.monthYear}
                      </span>
                      <span className="news-ticker-text">{news.text}</span>
                      <a href="#circulars" className="news-read-more" tabIndex={copy === 1 ? -1 : 0}>
                        Read More
                      </a>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

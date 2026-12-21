import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Smile,
  Gamepad2,
  BookOpen,
  Sprout,
  PartyPopper,
  ArrowRight,
  X,
} from 'lucide-react';
import InnerNavbar from '../components/InnerNavbar';
import Footer from '../components/Footer';
import {
  Reveal,
  TextReveal,
  StaggerGroup,
  StaggerItem,
  AnimatedDivider,
} from '../components/MotionPrimitives';
import { EASE_LUXURY } from '../utils/motionConstants';
import './EuroKids.css';

const slides = [
  {
    title: 'With Buddy, Get Home-Like Comfort Away From Home',
    subtitle:
      'A nurturing, playful pre-school environment designed to spark curiosity, joy, and confidence in every young learner.',
    cardTag: 'Admissions Open',
    cardTitle: 'Early Childhood Excellence',
    cardText:
      'Safe, vibrant classrooms with guided play-way learning that helps children transition smoothly into school life.',
    image:
      'https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=1400&q=80',
  },
  {
    title: 'Enjoy, Learn, Play & Grow Every Single Day',
    subtitle:
      'Interactive activity zones, storytelling corners, and caring educators who celebrate every milestone.',
    cardTag: 'EuroKids Pre-School',
    cardTitle: 'Holistic Foundation',
    cardText:
      'Balanced routines combining phonics, motor-skill development, creative arts, and social values.',
    image:
      'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1400&q=80',
  },
];

const pillars = [
  { icon: Smile, title: 'Enjoy', text: 'Joyful daily routines' },
  { icon: PartyPopper, title: 'Fun', text: 'Creative celebrations' },
  { icon: BookOpen, title: 'Learn', text: 'Curiosity-led basics' },
  { icon: Gamepad2, title: 'Play', text: 'Guided sensory play' },
  { icon: Sprout, title: 'Grow', text: 'Confidence & values' },
];

const galleryItems = [
  {
    id: 'healthy-baby',
    title: 'Healthy-Baby Competition',
    description:
      'Celebrating happy, healthy toddlers and proud parents through engaging community wellness events.',
    image:
      'https://images.unsplash.com/photo-1544776193-352d25ca82cd?auto=format&fit=crop&w=900&q=80',
    photos: [
      {
        src: 'https://images.unsplash.com/photo-1544776193-352d25ca82cd?auto=format&fit=crop&w=1200&q=80',
        caption: 'Healthy-Baby Competition — Cheerful Participants',
      },
      {
        src: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=1200&q=80',
        caption: 'Parent & Toddler Wellness Interaction',
      },
      {
        src: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1200&q=80',
        caption: 'Joyful Moments & Award Distribution',
      },
    ],
  },
  {
    id: 'activity-campus',
    title: 'EuroKids Activity Campus',
    description:
      'Colorful, child-safe mural spaces designed around the motto: Enjoy, Fun, Learn, Play, and Grow.',
    image:
      'https://images.unsplash.com/photo-1564429238817-393bd4286b2d?auto=format&fit=crop&w=900&q=80',
    photos: [
      {
        src: 'https://images.unsplash.com/photo-1564429238817-393bd4286b2d?auto=format&fit=crop&w=1200&q=80',
        caption: 'EuroKids Activity Campus Overview',
      },
      {
        src: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=1200&q=80',
        caption: 'Indoor Play & Sensory Learning Zone',
      },
      {
        src: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80',
        caption: 'Interactive Classroom Corners',
      },
    ],
  },
];

export default function EuroKids({ onOpenEnquiry }) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [activeGallery, setActiveGallery] = useState(null);
  const [photoIndex, setPhotoIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % slides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!activeGallery) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveGallery(null);
        setPhotoIndex(0);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeGallery]);

  const current = slides[slideIndex];

  const handlePrev = () => {
    setSlideIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setSlideIndex((prev) => (prev + 1) % slides.length);
  };

  const openGallery = (item) => {
    setActiveGallery(item);
    setPhotoIndex(0);
  };

  const closeGallery = () => {
    setActiveGallery(null);
    setPhotoIndex(0);
  };

  const prevPhoto = () => {
    if (!activeGallery) return;
    setPhotoIndex((prev) => (prev - 1 + activeGallery.photos.length) % activeGallery.photos.length);
  };

  const nextPhoto = () => {
    if (!activeGallery) return;
    setPhotoIndex((prev) => (prev + 1) % activeGallery.photos.length);
  };

  return (
    <div className="eurokids-page-wrapper">
      <InnerNavbar onOpenEnquiry={onOpenEnquiry} />

      <section className="ek-hero-section">
        <AnimatePresence mode="sync">
          <motion.div
            key={current.image}
            className="ek-hero-bg-layer"
            style={{ backgroundImage: `url(${current.image})` }}
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 1.07 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1.01 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 0.9, ease: EASE_LUXURY },
              scale: { duration: 6, ease: 'easeOut' },
            }}
            aria-hidden="true"
          />
        </AnimatePresence>
        <div className="ek-hero-overlay" />
        <div className="ek-hero-content">
          <div className="ek-hero-left">
            <AnimatePresence mode="wait">
              <motion.div
                key={slideIndex}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.42, ease: EASE_LUXURY }}
              >
                <span className="ek-brand-label">EuroKids Pre-School</span>
                <TextReveal
                  text={current.title}
                  as="h1"
                  className="ek-hero-title"
                  immediate
                  stagger={0.04}
                />
                <p className="ek-hero-subtitle">{current.subtitle}</p>
              </motion.div>
            </AnimatePresence>

            <div className="ek-hero-actions">
              <Link
                to="/online-admission-enquiry"
                className="ek-btn-primary ehs-sheen-btn ehs-arrow-hover"
              >
                <span>Apply for Admission</span>
                <ArrowRight size={16} className="ehs-arrow-icon" />
              </Link>

              <div className="ek-carousel-controls">
                <motion.button
                  type="button"
                  className="ek-nav-circle"
                  onClick={handlePrev}
                  aria-label="Previous Slide"
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.92 }}
                >
                  <ChevronLeft size={18} />
                </motion.button>
                <motion.button
                  type="button"
                  className="ek-nav-circle"
                  onClick={handleNext}
                  aria-label="Next Slide"
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.92 }}
                >
                  <ChevronRight size={18} />
                </motion.button>
              </div>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.cardTitle}
              className="ek-hero-glass-card"
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.48, delay: 0.08, ease: EASE_LUXURY }}
            >
              <span className="ek-glass-tag">{current.cardTag}</span>
              <h3>{current.cardTitle}</h3>
              <p>{current.cardText}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <main className="ek-main-container">
        <StaggerGroup className="ek-pillars-grid" stagger={0.07} delay={0.05} safe>
          {pillars.map((item) => {
            const IconComp = item.icon;
            return (
              <StaggerItem key={item.title} className="ek-pillar-card">
                <div className="ek-pillar-icon">
                  <IconComp size={22} />
                </div>
                <h4>{item.title}</h4>
                <p>{item.text}</p>
              </StaggerItem>
            );
          })}
        </StaggerGroup>

        <div className="ek-section-header">
          <TextReveal text="Life at EuroKids" as="h2" />
          <Reveal variant="fadeUp" delay={0.1}>
            <p>Click on any photo below to open the gallery slider.</p>
          </Reveal>
          <AnimatedDivider delay={0.18} />
        </div>

        <StaggerGroup className="ek-gallery-grid" stagger={0.12} safe>
          {galleryItems.map((item) => (
            <StaggerItem
              key={item.id}
              className="ek-gallery-card"
              onClick={() => openGallery(item)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openGallery(item);
                }
              }}
            >
              <div className="ek-gallery-img-wrap">
                <img src={item.image} alt={item.title} />
              </div>
              <div className="ek-gallery-caption">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </main>

      <Footer onOpenEnquiry={onOpenEnquiry} />

      <AnimatePresence>
        {activeGallery && (
          <motion.div
            className="ek-lightbox-backdrop"
            onClick={closeGallery}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
          >
            <motion.div
              className="ek-lightbox-window"
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.3, ease: EASE_LUXURY }}
            >
              <div className="ek-lightbox-header">
                <h3>{activeGallery.title}</h3>
                <motion.button
                  type="button"
                  className="ek-lightbox-close"
                  onClick={closeGallery}
                  aria-label="Close gallery"
                  whileHover={{ rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <X size={22} />
                </motion.button>
              </div>

              <div className="ek-lightbox-stage">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={photoIndex}
                    src={activeGallery.photos[photoIndex].src}
                    alt={activeGallery.photos[photoIndex].caption}
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.34, ease: EASE_LUXURY }}
                  />
                </AnimatePresence>

                <button
                  type="button"
                  className="ek-lightbox-arrow prev"
                  onClick={prevPhoto}
                  aria-label="Previous photo"
                >
                  <ChevronLeft size={22} />
                </button>
                <button
                  type="button"
                  className="ek-lightbox-arrow next"
                  onClick={nextPhoto}
                  aria-label="Next photo"
                >
                  <ChevronRight size={22} />
                </button>
              </div>

              <div className="ek-lightbox-footer">
                <span>{activeGallery.photos[photoIndex].caption}</span>
                <div className="ek-lightbox-dots">
                  {activeGallery.photos.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      className={`ek-lightbox-dot ${idx === photoIndex ? 'active' : ''}`}
                      onClick={() => setPhotoIndex(idx)}
                      aria-label={`View photo ${idx + 1}`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

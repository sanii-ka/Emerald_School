import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Blocks,
  PartyPopper,
  Music,
  Bus,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react';
import InnerNavbar from '../components/InnerNavbar';
import Footer from '../components/Footer';
import { Reveal, TextReveal, AnimatedDivider } from '../components/MotionPrimitives';
import { EASE_LUXURY } from '../utils/motionConstants';
import './PrePrimary.css';

const filterTabs = [
  'All',
  'Montessori Activities',
  'Celebrations',
  'Cultural Events',
  'Educational Visits',
];

const activities = [
  {
    id: 'montessori',
    title: 'Montessori Activities',
    category: 'Montessori Activities',
    icon: Blocks,
    description:
      'Hands-on sensory materials, sorting games, and guided activities that build fine motor skills and independent thinking.',
    image:
      'https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=900&q=80',
    photos: [
      {
        src: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=1200&q=80',
        caption: 'Montessori Sensory & Sorting Play',
      },
      {
        src: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1200&q=80',
        caption: 'Hands-On Fine Motor Skill Development',
      },
      {
        src: 'https://images.unsplash.com/photo-1544776193-352d25ca82cd?auto=format&fit=crop&w=1200&q=80',
        caption: 'Guided Early Learning Activities',
      },
    ],
  },
  {
    id: 'celebrations',
    title: 'Celebrations',
    category: 'Celebrations',
    icon: PartyPopper,
    description:
      'Joyful festival and theme-day celebrations that teach culture, togetherness, sharing, and gratitude from an early age.',
    image:
      'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=900&q=80',
    photos: [
      {
        src: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1200&q=80',
        caption: 'Annual Festival & Theme-Day Celebrations',
      },
      {
        src: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1200&q=80',
        caption: 'Sharing & Togetherness on Campus',
      },
      {
        src: 'https://images.unsplash.com/photo-1564429238817-393bd4286b2d?auto=format&fit=crop&w=1200&q=80',
        caption: 'Joyful Pre-Primary Celebration Moments',
      },
    ],
  },
  {
    id: 'cultural-events',
    title: 'Cultural Events',
    category: 'Cultural Events',
    icon: Music,
    description:
      'Stage performances, music, dance, and storytelling sessions designed to boost confidence and creative expression.',
    image:
      'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=900&q=80',
    photos: [
      {
        src: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1200&q=80',
        caption: 'Music, Dance & Stage Performances',
      },
      {
        src: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80',
        caption: 'Storytelling & Creative Expression',
      },
      {
        src: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=80',
        caption: 'Confidence-Building Group Activities',
      },
    ],
  },
  {
    id: 'educational-visits',
    title: 'Educational Visits',
    category: 'Educational Visits',
    icon: Bus,
    description:
      'Safe, supervised field trips to cultural landmarks and community spaces that bring classroom learning to life.',
    image:
      'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=80',
    photos: [
      {
        src: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=80',
        caption: 'Supervised Field Trips & Outdoor Learning',
      },
      {
        src: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=1200&q=80',
        caption: 'Exploring Community Spaces Together',
      },
      {
        src: 'https://images.unsplash.com/photo-1564429238817-393bd4286b2d?auto=format&fit=crop&w=1200&q=80',
        caption: 'Interactive Cultural Landmark Visits',
      },
    ],
  },
];

export default function PrePrimary({ onOpenEnquiry }) {
  const [activeTab, setActiveTab] = useState('All');
  const [activeGallery, setActiveGallery] = useState(null);
  const [photoIndex, setPhotoIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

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

  const filteredActivities =
    activeTab === 'All'
      ? activities
      : activities.filter((item) => item.category === activeTab);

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
    <div className="preprimary-page-wrapper">
      <InnerNavbar onOpenEnquiry={onOpenEnquiry} />

      <section className="pp-hero-section">
        <motion.div
          className="pp-hero-bg-layer"
          aria-hidden="true"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1400&q=80)',
          }}
          initial={shouldReduceMotion ? false : { scale: 1.07 }}
          animate={{ scale: 1.01 }}
          transition={{ duration: 1.4, ease: EASE_LUXURY }}
        />
        <div className="pp-hero-overlay" />
        <div className="pp-hero-inner">
          <Reveal variant="fadeUp" immediate>
            <span className="pp-hero-label">Early Years Wing</span>
          </Reveal>
          <TextReveal
            text="Pre-Primary School"
            as="h1"
            className="pp-hero-title"
            immediate
            delay={0.05}
          />
          <Reveal variant="fadeUp" immediate delay={0.14}>
            <p className="pp-hero-subtitle">
              Bright, imaginative classrooms where young learners discover the joy of learning
              through Montessori exploration, celebrations, and guided experiences.
            </p>
          </Reveal>
          <Reveal variant="fadeUp" immediate delay={0.22}>
            <Link
              to="/online-admission-enquiry"
              className="pp-hero-cta ehs-sheen-btn ehs-arrow-hover"
            >
              <span>Enquire for Pre-Primary</span>
              <ArrowRight size={16} className="ehs-arrow-icon" />
            </Link>
          </Reveal>
        </div>
      </section>

      <main className="pp-main-container">
        <div className="pp-section-header">
          <TextReveal text="Beyond the Classroom" as="h2" />
          <Reveal variant="fadeUp" delay={0.1}>
            <p>Click on any activity card below to open the gallery slider.</p>
          </Reveal>
          <AnimatedDivider delay={0.18} />
        </div>

        <Reveal variant="fadeUp" delay={0.1} className="pp-filter-tabs">
          {filterTabs.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                className={`pp-filter-btn ${isActive ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {isActive && (
                  <motion.span
                    layoutId="ppFilterPill"
                    className="pp-filter-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  />
                )}
                <span className="pp-filter-label">{tab}</span>
              </button>
            );
          })}
        </Reveal>

        <motion.div layout className="pp-activities-grid">
          <AnimatePresence mode="popLayout">
            {filteredActivities.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <motion.article
                  key={item.id}
                  layout
                  className="pp-activity-card"
                  initial={{ opacity: 0, y: 20, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.45, delay: idx * 0.05, ease: EASE_LUXURY }}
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
                  <div className="pp-activity-img-wrap">
                    <img src={item.image} alt={item.title} />
                    <span className="pp-activity-badge">
                      <IconComp size={14} /> {item.category}
                    </span>
                  </div>
                  <div className="pp-activity-body">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </main>

      <Footer onOpenEnquiry={onOpenEnquiry} />

      <AnimatePresence>
        {activeGallery && (
          <motion.div
            className="pp-lightbox-backdrop"
            onClick={closeGallery}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
          >
            <motion.div
              className="pp-lightbox-window"
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.3, ease: EASE_LUXURY }}
            >
              <div className="pp-lightbox-header">
                <h3>{activeGallery.title}</h3>
                <motion.button
                  type="button"
                  className="pp-lightbox-close"
                  onClick={closeGallery}
                  aria-label="Close gallery"
                  whileHover={{ rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <X size={22} />
                </motion.button>
              </div>

              <div className="pp-lightbox-stage">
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
                  className="pp-lightbox-arrow prev"
                  onClick={prevPhoto}
                  aria-label="Previous photo"
                >
                  <ChevronLeft size={22} />
                </button>
                <button
                  type="button"
                  className="pp-lightbox-arrow next"
                  onClick={nextPhoto}
                  aria-label="Next photo"
                >
                  <ChevronRight size={22} />
                </button>
              </div>

              <div className="pp-lightbox-footer">
                <span>{activeGallery.photos[photoIndex].caption}</span>
                <div className="pp-lightbox-dots">
                  {activeGallery.photos.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      className={`pp-lightbox-dot ${idx === photoIndex ? 'active' : ''}`}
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

import { useState, useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Pause, Play, Calendar } from 'lucide-react';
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
import './EventCarousel.css';

const annualEventSlides = [
  {
    id: 1,
    category: 'Annual Day',
    title: 'Grand Annual Function Celebration',
    description:
      'Students showcase their talent in dance, drama, and music during our flagship annual celebration.',
    image:
      'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: 2,
    category: 'Prize Distribution',
    title: 'Honouring Academic Excellence',
    description:
      'Celebrating top achievers, Scholar’s Badge holders, and meritorious students for their hard work.',
    image:
      'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: 3,
    category: 'Science Exhibition',
    title: 'Young Innovators Expo',
    description:
      'Creative working models, robotics displays, and science experiments presented by our students.',
    image:
      'https://images.unsplash.com/photo-1567427017947-545c5f8d1607?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: 4,
    category: 'National Celebrations',
    title: 'Independence & Republic Day',
    description:
      'Flag hoisting, march past, and patriotic performances instilling pride and civic values.',
    image:
      'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: 5,
    category: 'Art & Culture',
    title: 'Cultural Fest & Stage Performances',
    description:
      'A vibrant blend of traditional and modern performances bringing the entire school community together.',
    image:
      'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1400&q=80',
  },
];

const annualHighlights = [
  {
    title: 'Stage & Performing Arts',
    description:
      'Annual Day and cultural festivals give students confidence, teamwork, and stage presence.',
  },
  {
    title: 'Academic Recognition',
    description:
      'Awards ceremonies recognize consistent effort, 100% attendance, and board exam excellence.',
  },
  {
    title: 'Community Spirit',
    description:
      'Parents, teachers, and students come together throughout the year to celebrate milestones.',
  },
];

export default function AnnualEvents({ onOpenEnquiry }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % annualEventSlides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isPlaying]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + annualEventSlides.length) % annualEventSlides.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % annualEventSlides.length);
  };

  const currentSlide = annualEventSlides[currentIndex];

  return (
    <div className="ec-page-wrapper">
      <InnerNavbar onOpenEnquiry={onOpenEnquiry} />

      <section className="ec-hero-banner ehs-banner-ambient">
        <div className="ec-hero-inner">
          <Reveal variant="fadeUp" immediate>
            <span className="ec-hero-eyebrow">Events &amp; Celebrations</span>
          </Reveal>
          <TextReveal text="Annual Events" as="h1" className="ec-hero-title" immediate delay={0.05} />
          <AnimatedDivider delay={0.14} color="var(--ehs-gold-bright)" />
          <Reveal variant="fadeUp" immediate delay={0.18}>
            <p className="ec-hero-subtitle" style={{ marginTop: '14px' }}>
              Relive the grand celebrations, exhibitions, and special occasions that make each
              academic year at Emerald Heights School unforgettable.
            </p>
          </Reveal>
        </div>
      </section>

      <main className="ec-main-container">
        <Reveal variant="fadeUp" immediate delay={0.12} className="ec-carousel-card">
          <div className="ec-stage">
            <AnimatePresence mode="wait">
              <motion.img
                key={currentSlide.id}
                src={currentSlide.image}
                alt={currentSlide.title}
                className="ec-stage-img"
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.55, ease: EASE_LUXURY }}
              />
            </AnimatePresence>

            <motion.button
              type="button"
              className="ec-nav-btn prev"
              onClick={handlePrev}
              aria-label="Previous slide"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
            >
              <ChevronLeft size={22} />
            </motion.button>

            <motion.button
              type="button"
              className="ec-nav-btn next"
              onClick={handleNext}
              aria-label="Next slide"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
            >
              <ChevronRight size={22} />
            </motion.button>

            <div className="ec-stage-overlay">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide.id}
                  initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: EASE_LUXURY }}
                >
                  <span className="ec-slide-meta">
                    <Calendar size={14} /> {currentSlide.category}
                  </span>
                  <h2 className="ec-slide-title">{currentSlide.title}</h2>
                  <p className="ec-slide-desc">{currentSlide.description}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="ec-controls-bar">
            <div className="ec-counter">
              Slide {currentIndex + 1} of {annualEventSlides.length}
            </div>

            <div className="ec-dots-row">
              {annualEventSlides.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  className={`ec-dot ${idx === currentIndex ? 'active' : ''}`}
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            <button
              type="button"
              className="ec-toggle-btn"
              onClick={() => setIsPlaying((prev) => !prev)}
            >
              {isPlaying ? <Pause size={14} /> : <Play size={14} />}
              <span>{isPlaying ? 'Pause' : 'Play'}</span>
            </button>
          </div>

          <div className="ec-thumbs-grid">
            {annualEventSlides.map((slide, idx) => (
              <motion.button
                key={slide.id}
                type="button"
                className={`ec-thumb-btn ${idx === currentIndex ? 'active' : ''}`}
                onClick={() => setCurrentIndex(idx)}
                aria-label={`View ${slide.title}`}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                <img src={slide.image} alt={slide.title} />
              </motion.button>
            ))}
          </div>
        </Reveal>

        <StaggerGroup className="ec-info-strip" stagger={0.09} safe>
          {annualHighlights.map((item) => (
            <StaggerItem key={item.title} className="ec-info-card">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </main>

      <Footer onOpenEnquiry={onOpenEnquiry} />
    </div>
  );
}

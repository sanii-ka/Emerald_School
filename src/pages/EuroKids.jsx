import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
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

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % slides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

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

      <section
        className="ek-hero-section"
        style={{ backgroundImage: `url(${current.image})` }}
      >
        <div className="ek-hero-overlay" />
        <div className="ek-hero-content">
          <div className="ek-hero-left">
            <span className="ek-brand-label">EuroKids Pre-School</span>
            <h1 className="ek-hero-title">{current.title}</h1>
            <p className="ek-hero-subtitle">{current.subtitle}</p>

            <div className="ek-hero-actions">
              <Link to="/online-admission-enquiry" className="ek-btn-primary">
                <span>Apply for Admission</span>
                <ArrowRight size={16} />
              </Link>

              <div className="ek-carousel-controls">
                <button
                  type="button"
                  className="ek-nav-circle"
                  onClick={handlePrev}
                  aria-label="Previous Slide"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  className="ek-nav-circle"
                  onClick={handleNext}
                  aria-label="Next Slide"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>

          <div className="ek-hero-glass-card">
            <span className="ek-glass-tag">{current.cardTag}</span>
            <h3>{current.cardTitle}</h3>
            <p>{current.cardText}</p>
          </div>
        </div>
      </section>

      <main className="ek-main-container">
        <div className="ek-pillars-grid">
          {pillars.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <div
                key={item.title}
                className="ek-pillar-card"
                style={{ animationDelay: `${idx * 0.08}s` }}
              >
                <div className="ek-pillar-icon">
                  <IconComp size={22} />
                </div>
                <h4>{item.title}</h4>
                <p>{item.text}</p>
              </div>
            );
          })}
        </div>

        <div className="ek-section-header">
          <h2>Life at EuroKids</h2>
          <p>Click on any photo below to open the gallery slider.</p>
        </div>

        <div className="ek-gallery-grid">
          {galleryItems.map((item) => (
            <article
              key={item.id}
              className="ek-gallery-card"
              onClick={() => openGallery(item)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') openGallery(item);
              }}
            >
              <div className="ek-gallery-img-wrap">
                <img src={item.image} alt={item.title} />
              </div>
              <div className="ek-gallery-caption">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </main>

      <Footer onOpenEnquiry={onOpenEnquiry} />

      {activeGallery && (
        <div className="ek-lightbox-backdrop" onClick={closeGallery}>
          <div className="ek-lightbox-window" onClick={(e) => e.stopPropagation()}>
            <div className="ek-lightbox-header">
              <h3>{activeGallery.title}</h3>
              <button
                type="button"
                className="ek-lightbox-close"
                onClick={closeGallery}
                aria-label="Close gallery"
              >
                <X size={22} />
              </button>
            </div>

            <div className="ek-lightbox-stage">
              <img
                key={photoIndex}
                src={activeGallery.photos[photoIndex].src}
                alt={activeGallery.photos[photoIndex].caption}
              />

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
          </div>
        </div>
      )}
    </div>
  );
}
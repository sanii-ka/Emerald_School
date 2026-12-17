import { useState } from 'react';
import { Link } from 'react-router-dom';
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

      <section
        className="pp-hero-section"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1400&q=80)',
        }}
      >
        <div className="pp-hero-overlay" />
        <div className="pp-hero-inner">
          <span className="pp-hero-label">Early Years Wing</span>
          <h1 className="pp-hero-title">Pre-Primary School</h1>
          <p className="pp-hero-subtitle">
            Bright, imaginative classrooms where young learners discover the joy of learning
            through Montessori exploration, celebrations, and guided experiences.
          </p>
          <Link to="/online-admission-enquiry" className="pp-hero-cta">
            <span>Enquire for Pre-Primary</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <main className="pp-main-container">
        <div className="pp-section-header">
          <h2>Beyond the Classroom</h2>
          <p>Click on any activity card below to open the gallery slider.</p>
        </div>

        <div className="pp-filter-tabs">
          {filterTabs.map((tab) => (
            <button
              key={tab}
              type="button"
              className={`pp-filter-btn ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="pp-activities-grid">
          {filteredActivities.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <article
                key={item.id}
                className="pp-activity-card"
                style={{ animationDelay: `${idx * 0.08}s` }}
                onClick={() => openGallery(item)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') openGallery(item);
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
              </article>
            );
          })}
        </div>
      </main>

      <Footer onOpenEnquiry={onOpenEnquiry} />

      {activeGallery && (
        <div className="pp-lightbox-backdrop" onClick={closeGallery}>
          <div className="pp-lightbox-window" onClick={(e) => e.stopPropagation()}>
            <div className="pp-lightbox-header">
              <h3>{activeGallery.title}</h3>
              <button
                type="button"
                className="pp-lightbox-close"
                onClick={closeGallery}
                aria-label="Close gallery"
              >
                <X size={22} />
              </button>
            </div>

            <div className="pp-lightbox-stage">
              <img
                key={photoIndex}
                src={activeGallery.photos[photoIndex].src}
                alt={activeGallery.photos[photoIndex].caption}
              />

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
          </div>
        </div>
      )}
    </div>
  );
}
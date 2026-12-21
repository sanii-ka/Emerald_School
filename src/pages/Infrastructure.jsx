import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Expand } from 'lucide-react';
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
import './Infrastructure.css';

const infrastructureItems = [
  {
    title: 'ACTIVITY ROOM',
    image: '/images/infra-activity.jpg',
    fallback:
      'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'COMPUTER LAB',
    image: '/images/infra-computer.jpg',
    fallback:
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'CLASS ROOM',
    image: '/images/infra-classroom.jpg',
    fallback:
      'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'CHEMISTRY LAB',
    image: '/images/infra-chemistry.jpg',
    fallback:
      'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'BIOLOGY LAB',
    image: '/images/infra-biology.jpg',
    fallback:
      'https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'PHYSICS LAB',
    image: '/images/infra-physics.jpg',
    fallback:
      'https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'YOGA',
    image: '/images/infra-yoga.jpg',
    fallback:
      'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'DANCE ROOM',
    image: '/images/infra-dance1.jpg',
    fallback:
      'https://images.unsplash.com/photo-1508700929628-666bc8bd84ea?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'DANCE ROOM',
    image: '/images/infra-dance2.jpg',
    fallback:
      'https://images.unsplash.com/photo-1518834107812-67b0b7c58434?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'ART ROOM',
    image: '/images/infra-art.jpg',
    fallback:
      'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'GROUND',
    image: '/images/infra-ground.jpg',
    fallback:
      'https://images.unsplash.com/photo-1526676037777-05a232554f77?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'FOOTBALL GROUND',
    image: '/images/infra-football.jpg',
    fallback:
      'https://images.unsplash.com/photo-1575361204480-aadea25e6e68?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'CRICKET GROUND',
    image: '/images/infra-cricket.jpg',
    fallback:
      'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'KHO-KHO GROUND',
    image: '/images/infra-khokho.jpg',
    fallback:
      'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'KIDS GROUND',
    image: '/images/infra-kids.jpg',
    fallback:
      'https://images.unsplash.com/photo-1566454544259-f4b94c3d758c?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'EXCERCISE GROUND',
    image: '/images/infra-exercise.jpg',
    fallback:
      'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'DIGITAL THEATRE',
    image: '/images/infra-theatre.jpg',
    fallback:
      'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=700&q=80',
  },
];

export default function Infrastructure({ onOpenEnquiry }) {
  const [selectedItem, setSelectedItem] = useState(null);

  useEffect(() => {
    if (!selectedItem) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedItem]);

  return (
    <>
      <InnerNavbar
        pageTitle="INFRASTRUCTURE"
        activeMenu="ABOUT US"
        onOpenEnquiry={onOpenEnquiry}
      />

      <main className="infra-main-content">
        <div className="infra-container">
          <div className="infra-page-header">
            <Reveal variant="fadeUp" immediate>
              <span className="section-eyebrow">Campus Facilities</span>
            </Reveal>
            <TextReveal
              text="School Infrastructure"
              as="h1"
              className="infra-page-title"
              immediate
              delay={0.05}
            />
            <AnimatedDivider delay={0.18} />
          </div>

          <StaggerGroup className="infra-grid" stagger={0.055} delay={0.05} safe>
            {infrastructureItems.map((item, index) => (
              <StaggerItem
                key={`${item.title}-${index}`}
                className="infra-card"
                spatial
                onClick={() => setSelectedItem(item)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedItem(item);
                  }
                }}
              >
                <div className="infra-img-box">
                  <img
                    src={item.image}
                    alt={item.title}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = item.fallback;
                    }}
                  />
                  <div className="infra-img-overlay" aria-hidden="true">
                    <span className="infra-zoom-badge">
                      <Expand size={15} />
                    </span>
                  </div>
                </div>
                <p className="infra-caption">{item.title}</p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </main>

      <AnimatePresence>
        {selectedItem && (
          <motion.div
            className="infra-lightbox"
            onClick={() => setSelectedItem(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <motion.button
              type="button"
              className="infra-lightbox-close"
              onClick={() => setSelectedItem(null)}
              aria-label="Close image preview"
              whileHover={{ rotate: 90, scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
            >
              <X size={20} />
            </motion.button>
            <motion.img
              src={selectedItem.image}
              alt={selectedItem.title}
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.92, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 8 }}
              transition={{ duration: 0.3, ease: EASE_LUXURY }}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = selectedItem.fallback;
              }}
            />
            <motion.p
              className="infra-lightbox-title"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28, delay: 0.08 }}
            >
              {selectedItem.title}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer onOpenEnquiry={onOpenEnquiry} />
    </>
  );
}

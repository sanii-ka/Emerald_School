import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  Trophy,
  HeartHandshake,
  CalendarHeart,
  GraduationCap,
  Compass,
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
import './NewCorner.css';

const newsHighlights = [
  {
    id: 'celebrating',
    icon: Award,
    title: 'Celebrating Achievements and Milestones',
    subtitle: 'Greetings, esteemed members of Emerald Heights School',
    content:
      'As we bid farewell to another remarkable academic year, it is with immense pride and profound gratitude that we present the highlights of session 23-24. A year replete with achievements, growth, and unforgettable memories.',
    fullWidth: false,
  },
  {
    id: 'extracurricular',
    icon: Trophy,
    title: 'Extracurricular Triumphs',
    subtitle: 'Sports, Arts & Holistic Development',
    content:
      'Beyond the classroom, our students have excelled in diverse extracurricular activities, ranging from sports to the arts. Their victories on the field, stage, and beyond reflect not only their talent and dedication but also the holistic approach to education fostered at Emerald Heights School.',
    fullWidth: false,
  },
  {
    id: 'community',
    icon: HeartHandshake,
    title: 'Community Engagement',
    subtitle: 'Social Responsibility & Outreach',
    content:
      'Embracing the ethos of social responsibility, our students have actively engaged with the community, initiating and participating in numerous outreach programs and service projects. Their compassion and commitment to making a positive impact have left an indelible mark on those they have served.',
    fullWidth: false,
  },
  {
    id: 'events',
    icon: CalendarHeart,
    title: 'Special Events and Celebrations',
    subtitle: 'Sports Days & Cultural Festivals',
    content:
      'Throughout the year, our school has been alive with a myriad of events and celebrations, from spirited sports days to vibrant cultural festivals. These gatherings have not only brought our community closer together but have also provided our students with valuable opportunities for personal growth and self-expression.',
    fullWidth: false,
  },
  {
    id: 'legacy',
    icon: GraduationCap,
    title: 'Maintaining its legacy EHS group of school Proved its Mantel in the field of Academics',
    subtitle: 'Class 10th CBSE Boards — Session 23-24',
    content:
      'Claiming a staggering 10 Merit positions in class 10th CBSE Boards session 23-24. Majority of the Students from SSC batch claimed 100/100 out of marks in their academic subjects and proved their academic genius.',
    fullWidth: true,
  },
  {
    id: 'looking-ahead',
    icon: Compass,
    title: 'Looking Ahead',
    subtitle: 'Continuing the Journey of Excellence',
    content:
      "As we reflect on the accomplishments of session 23-24 we are filled with optimism and excitement for the future. With the unwavering support of our dedicated staff, supportive parents, and talented students, we are confident that Emerald Heights School will continue to thrive as a beacon of learning, innovation, and excellence in the years to come. In closing, we extend our heartfelt appreciation to everyone who has contributed to the success and vibrancy of our school community. Together, we have made Session 23-24 a truly unforgettable chapter in the story of EHS group of Schools. Here's to another year of growth, achievement, and endless possibilities!",
    fullWidth: true,
    hasReadMore: true,
  },
];

export default function NewsCorner({ onOpenEnquiry }) {
  const [selectedModal, setSelectedModal] = useState(null);

  useEffect(() => {
    if (!selectedModal) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedModal(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedModal]);

  return (
    <div className="nc-page-wrapper">
      <InnerNavbar onOpenEnquiry={onOpenEnquiry} />

      <section className="nc-hero-banner ehs-banner-ambient">
        <div className="nc-hero-inner">
          <Reveal variant="fadeUp" immediate>
            <span className="nc-hero-eyebrow">Events &amp; Announcements</span>
          </Reveal>
          <TextReveal text="News Details" as="h1" className="nc-hero-title" immediate delay={0.05} />
          <AnimatedDivider delay={0.14} color="var(--ehs-gold-bright)" />
          <Reveal variant="fadeUp" immediate delay={0.18}>
            <p className="nc-hero-subtitle" style={{ marginTop: '14px' }}>
              Academic milestones, board examination results, extracurricular achievements, and
              campus highlights from Emerald Heights School, Akola.
            </p>
          </Reveal>
        </div>
      </section>

      <main className="nc-main-container">
        <Reveal variant="fadeUp" immediate delay={0.1} className="nc-featured-card">
          <div className="nc-featured-left">
            <div className="nc-featured-icon">
              <Award size={28} />
            </div>
            <div>
              <span className="nc-badge">Featured Result</span>
              <h2 className="nc-featured-title">AISSC 100% Result</h2>
              <p className="nc-featured-text">
                Wishes Hearty Congratulations to all the 10th Standard Students for adding one more
                feather in the cap of Emerald Heights School.
              </p>
            </div>
          </div>
          <motion.button
            type="button"
            className="nc-action-btn ehs-sheen-btn ehs-arrow-hover"
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() =>
              setSelectedModal({
                title: 'AISSC 100% Result — Session 23-24',
                body: 'Hearty congratulations to all our 10th Standard students for achieving a 100% AISSC result and adding another proud milestone to Emerald Heights School, Akola. EHS group of schools claimed 10 Merit positions in Class 10th CBSE Boards session 23-24, with a majority of students scoring 100/100 in their academic subjects.',
              })
            }
          >
            <span>See Result</span>
            <ArrowRight size={16} className="ehs-arrow-icon" />
          </motion.button>
        </Reveal>

        <StaggerGroup className="nc-grid" stagger={0.08} safe>
          {newsHighlights.map((item) => {
            const IconComponent = item.icon;
            return (
              <StaggerItem
                key={item.id}
                className={`nc-card ${item.fullWidth ? 'full-width' : ''}`}
              >
                <div className="nc-card-header">
                  <div className="nc-card-icon">
                    <IconComponent size={20} />
                  </div>
                  <h3 className="nc-card-title">{item.title}</h3>
                </div>
                <div className="nc-card-subtitle">{item.subtitle}</div>
                <p>{item.content}</p>

                {item.hasReadMore && (
                  <div className="nc-card-footer">
                    <button
                      type="button"
                      className="nc-link-btn ehs-arrow-hover"
                      onClick={() =>
                        setSelectedModal({
                          title: item.title,
                          body: item.content,
                        })
                      }
                    >
                      <span>Read More</span>
                      <ArrowRight size={15} className="ehs-arrow-icon" />
                    </button>
                  </div>
                )}
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </main>

      <AnimatePresence>
        {selectedModal && (
          <motion.div
            className="nc-modal-overlay"
            onClick={() => setSelectedModal(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
          >
            <motion.div
              className="nc-modal-card"
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.3, ease: EASE_LUXURY }}
            >
              <div className="nc-modal-header">
                <h3>{selectedModal.title}</h3>
                <motion.button
                  type="button"
                  className="nc-modal-close"
                  onClick={() => setSelectedModal(null)}
                  aria-label="Close modal"
                  whileHover={{ rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <X size={20} />
                </motion.button>
              </div>
              <div className="nc-modal-body">
                <p>{selectedModal.body}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer onOpenEnquiry={onOpenEnquiry} />
    </div>
  );
}

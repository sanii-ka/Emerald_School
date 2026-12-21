import { lazy, useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { FileText, X, ArrowUp } from 'lucide-react';
import PageLoader from './components/PageLoader';
import {
  ScrollProgressBar,
  PageTransition,
} from './components/MotionPrimitives';
import { EASE_LUXURY } from './utils/motionConstants';
import HeroHeader from './components/HeroHeader';
import DotGrid from './components/DotGrid';
import WelcomeAndVision from './components/WelcomeAndVision';
import MessagesAndCirculars from './components/MessagesAndCirculars';
import WhyChooseAndVideo from './components/WhyChooseAndVideo';
import Footer from './components/Footer';
const AboutEhs = lazy(() => import('./pages/AboutEhs'));
const LeadershipMessages = lazy(() => import('./pages/LeadershipMessages'));
const Infrastructure = lazy(() => import('./pages/Infrastructure'));
const AdmissionProcedure = lazy(() => import('./pages/AdmissionProcedure'));
const OnlineAdmissionEnquiry = lazy(() => import('./pages/OnlineAdmissionEnquiry'));
const CbseStudentCorner = lazy(() => import('./pages/CbseStudentCorner'));
const EuroKids = lazy(() => import('./pages/EuroKids'));
const PrePrimary = lazy(() => import('./pages/PrePrimary'));
const AcademicCalendar = lazy(() => import('./pages/AcademicCalendar'));
const InfoCorner = lazy(() => import('./pages/InfoCorner'));
const SchoolTiming = lazy(() => import('./pages/SchoolTiming'));
const ExaminationModule = lazy(() => import('./pages/ExaminationModule'));
const OnlineFees = lazy(() => import('./pages/OnlineFees'));
const AcademicAwards = lazy(() => import('./pages/AcademicAwards'));
const CompetitionInfo = lazy(() => import('./pages/CompetitionInfo'));
const NewsCorner = lazy(() => import('./pages/NewsCorner'));
const PhotoGallery = lazy(() => import('./pages/PhotoGallery'));
const AnnualEvents = lazy(() => import('./pages/AnnualEvents'));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function HomePage({ onOpenEnquiry }) {
  const [showBackTop, setShowBackTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackTop(window.scrollY > 240);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <HeroHeader onOpenEnquiry={onOpenEnquiry} />
      <WelcomeAndVision />
      <MessagesAndCirculars />
      <WhyChooseAndVideo />
      <Footer onOpenEnquiry={onOpenEnquiry} />

      <motion.div
        className="floating-admission-wrapper"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.85, ease: EASE_LUXURY }}
      >
        <motion.div
          className="floating-admission-card"
          onClick={onOpenEnquiry}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onOpenEnquiry();
            }
          }}
          role="button"
          tabIndex={0}
          whileHover={{ y: -3, scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <div className="floating-admission-icon">
            <FileText size={22} />
          </div>
          <div className="floating-admission-text">
            <span>Click Here For</span>
            <strong>Online Admission</strong>
            <small>Enquiry</small>
          </div>
        </motion.div>

        <AnimatePresence>
          {showBackTop && (
            <motion.button
              type="button"
              className="floating-scroll-tab"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              title="Back to top"
              aria-label="Back to top"
              style={{ border: 'none' }}
              initial={{ opacity: 0, scale: 0.7, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.7, y: 8 }}
              transition={{ duration: 0.25, ease: EASE_LUXURY }}
              whileHover={{ y: -3, scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
            >
              <ArrowUp size={16} />
            </motion.button>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  );
}

function AnimatedRoutes({ onOpenEnquiry }) {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <PageTransition>
              <HomePage onOpenEnquiry={onOpenEnquiry} />
            </PageTransition>
          }
        />
        <Route
          path="/about-ehs"
          element={
            <PageTransition>
              <AboutEhs onOpenEnquiry={onOpenEnquiry} />
            </PageTransition>
          }
        />
        <Route
          path="/leadership-messages"
          element={
            <PageTransition>
              <LeadershipMessages onOpenEnquiry={onOpenEnquiry} />
            </PageTransition>
          }
        />
        <Route
          path="/infrastructure"
          element={
            <PageTransition>
              <Infrastructure onOpenEnquiry={onOpenEnquiry} />
            </PageTransition>
          }
        />
        <Route
          path="/cbse-student-corner"
          element={
            <PageTransition>
              <CbseStudentCorner onOpenEnquiry={onOpenEnquiry} />
            </PageTransition>
          }
        />
        <Route
          path="/admission-procedure"
          element={
            <PageTransition>
              <AdmissionProcedure onOpenEnquiry={onOpenEnquiry} />
            </PageTransition>
          }
        />
        <Route
          path="/euro-kids"
          element={
            <PageTransition>
              <EuroKids onOpenEnquiry={onOpenEnquiry} />
            </PageTransition>
          }
        />
        <Route
          path="/pre-primary"
          element={
            <PageTransition>
              <PrePrimary onOpenEnquiry={onOpenEnquiry} />
            </PageTransition>
          }
        />
        <Route
          path="/online-admission-enquiry"
          element={
            <PageTransition>
              <OnlineAdmissionEnquiry onOpenEnquiry={onOpenEnquiry} />
            </PageTransition>
          }
        />
        <Route
          path="/academic-calendar"
          element={
            <PageTransition>
              <AcademicCalendar onOpenEnquiry={onOpenEnquiry} />
            </PageTransition>
          }
        />
        <Route
          path="/info-corner"
          element={
            <PageTransition>
              <InfoCorner onOpenEnquiry={onOpenEnquiry} />
            </PageTransition>
          }
        />
        <Route
          path="/school-timing"
          element={
            <PageTransition>
              <SchoolTiming onOpenEnquiry={onOpenEnquiry} />
            </PageTransition>
          }
        />
        <Route
          path="/examination-module"
          element={
            <PageTransition>
              <ExaminationModule onOpenEnquiry={onOpenEnquiry} />
            </PageTransition>
          }
        />
        <Route
          path="/online-fees"
          element={
            <PageTransition>
              <OnlineFees onOpenEnquiry={onOpenEnquiry} />
            </PageTransition>
          }
        />
        <Route
          path="/academic-awards"
          element={
            <PageTransition>
              <AcademicAwards onOpenEnquiry={onOpenEnquiry} />
            </PageTransition>
          }
        />
        <Route
          path="/competition-info"
          element={
            <PageTransition>
              <CompetitionInfo onOpenEnquiry={onOpenEnquiry} />
            </PageTransition>
          }
        />
        <Route
          path="/news-corner"
          element={
            <PageTransition>
              <NewsCorner onOpenEnquiry={onOpenEnquiry} />
            </PageTransition>
          }
        />
        <Route
          path="/photo-gallery"
          element={
            <PageTransition>
              <PhotoGallery onOpenEnquiry={onOpenEnquiry} />
            </PageTransition>
          }
        />
        <Route
          path="/annual-events"
          element={
            <PageTransition>
              <AnnualEvents onOpenEnquiry={onOpenEnquiry} />
            </PageTransition>
          }
        />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  useEffect(() => {
    if (!enquiryOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setEnquiryOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [enquiryOpen]);

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollProgressBar />
        <div className="ehs-site-dot-grid" aria-hidden="true">
          <DotGrid
            baseColor="#8a9b91"
            activeColor="#d97757"
            shape="circle"
            dotSize={5}
            gap={18}
            proximity={140}
            strength={0.9}
            bounce={0.55}
            tension={0.4}
            returnDuration={0.8}
            shockRadius={320}
            shockStrength={5}
            swell={0.8}
            stretch={0.5}
            glow={0.35}
            fade={0}
            intro
          />
        </div>
        <PageLoader />
        <ScrollToTop />
        <AnimatedRoutes onOpenEnquiry={() => setEnquiryOpen(true)} />

        <AnimatePresence>
          {enquiryOpen && (
            <motion.div
              onClick={() => setEnquiryOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.24, ease: EASE_LUXURY }}
              style={{
                position: 'fixed',
                inset: 0,
                backgroundColor: 'rgba(27, 56, 49, 0.72)',
                backdropFilter: 'blur(8px)',
                zIndex: 2000,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '20px',
              }}
            >
              <motion.div
                onClick={(e) => e.stopPropagation()}
                initial={{ opacity: 0, scale: 0.94, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 10 }}
                transition={{ duration: 0.32, ease: EASE_LUXURY }}
                style={{
                  background: 'var(--ehs-white)',
                  width: '100%',
                  maxWidth: '460px',
                  borderRadius: 'var(--radius-lg)',
                  overflow: 'hidden',
                  boxShadow: 'var(--shadow-lg)',
                  border: '1px solid var(--ehs-border)',
                }}
              >
                <div
                  style={{
                    background:
                      'linear-gradient(135deg, var(--ehs-green) 0%, var(--ehs-green-dark) 100%)',
                    color: 'var(--ehs-white)',
                    padding: '16px 22px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <strong style={{ fontFamily: "'Playfair Display', serif", fontSize: '18px' }}>
                    Online Admission Enquiry
                  </strong>
                  <motion.button
                    type="button"
                    onClick={() => setEnquiryOpen(false)}
                    aria-label="Close enquiry modal"
                    whileHover={{ rotate: 90, scale: 1.1 }}
                    whileTap={{ scale: 0.92 }}
                    transition={{ duration: 0.22 }}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#fff',
                      cursor: 'pointer',
                      display: 'inline-flex',
                    }}
                  >
                    <X size={20} />
                  </motion.button>
                </div>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const refId = `EHS-${Math.floor(100000 + Math.random() * 900000)}`;
                    alert(`Admission Enquiry Submitted! Your Enquiry Number is: ${refId}`);
                    setEnquiryOpen(false);
                  }}
                  style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '14px' }}
                >
                  <input
                    required
                    placeholder="Student Full Name"
                    style={{
                      padding: '11px 14px',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--ehs-border)',
                      fontSize: '14px',
                      transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
                    }}
                  />
                  <input
                    required
                    placeholder="Parent / Guardian Name"
                    style={{
                      padding: '11px 14px',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--ehs-border)',
                      fontSize: '14px',
                      transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
                    }}
                  />
                  <input
                    required
                    type="tel"
                    placeholder="Mobile Number"
                    style={{
                      padding: '11px 14px',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--ehs-border)',
                      fontSize: '14px',
                      transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
                    }}
                  />
                  <select
                    required
                    style={{
                      padding: '11px 14px',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--ehs-border)',
                      fontSize: '14px',
                      backgroundColor: '#fff',
                      transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
                    }}
                  >
                    <option value="">Select Class Applying For</option>
                    <option>Nursery / LKG / UKG</option>
                    <option>Class I to V</option>
                    <option>Class VI to X</option>
                    <option>Class XI to XII</option>
                  </select>
                  <motion.button
                    type="submit"
                    className="ehs-sheen-btn"
                    whileHover={{ y: -2, boxShadow: '0 10px 24px rgba(217, 119, 87, 0.4)' }}
                    whileTap={{ scale: 0.98 }}
                    style={{
                      background:
                        'linear-gradient(135deg, var(--ehs-gold-bright) 0%, var(--ehs-gold) 100%)',
                      color: '#fff',
                      border: 'none',
                      padding: '12px',
                      borderRadius: '999px',
                      fontWeight: 700,
                      fontSize: '14px',
                      cursor: 'pointer',
                      marginTop: '4px',
                    }}
                  >
                    Submit Enquiry
                  </motion.button>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </BrowserRouter>
    </MotionConfig>
  );
}

import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { FileText, X } from 'lucide-react';
import PageLoader from './components/PageLoader';
import HeroHeader from './components/HeroHeader';
import WelcomeAndVision from './components/WelcomeAndVision';
import MessagesAndCirculars from './components/MessagesAndCirculars';
import WhyChooseAndVideo from './components/WhyChooseAndVideo';
import Footer from './components/Footer';
import AboutEhs from './pages/AboutEhs';
import LeadershipMessages from './pages/LeadershipMessages';
import Infrastructure from './pages/Infrastructure';
import AdmissionProcedure from './pages/AdmissionProcedure';
import OnlineAdmissionEnquiry from './pages/OnlineAdmissionEnquiry';
import CbseStudentCorner from './pages/CbseStudentCorner';
import EuroKids from './pages/EuroKids';
import PrePrimary from './pages/PrePrimary';
import AcademicCalendar from './pages/AcademicCalendar';
import InfoCorner from './pages/InfoCorner';
import SchoolTiming from './pages/SchoolTiming';
import ExaminationModule from './pages/ExaminationModule';
import OnlineFees from './pages/OnlineFees';
import AcademicAwards from './pages/AcademicAwards';
import CompetitionInfo from './pages/CompetitionInfo';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function HomePage({ onOpenEnquiry }) {
  return (
    <>
      <HeroHeader onOpenEnquiry={onOpenEnquiry} />
      <WelcomeAndVision />
      <MessagesAndCirculars />
      <WhyChooseAndVideo />
      <Footer onOpenEnquiry={onOpenEnquiry} />

      <div className="floating-admission-wrapper">
        <div
          className="floating-admission-card"
          onClick={onOpenEnquiry}
          role="button"
          tabIndex={0}
        >
          <div className="floating-admission-icon">
            <FileText size={22} />
          </div>
          <div className="floating-admission-text">
            <span>Click Here For</span>
            <strong>Online Admission</strong>
            <small>Enquiry</small>
          </div>
        </div>
        <div
          className="floating-scroll-tab"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          title="Back to top"
        >
          ↑
        </div>
      </div>
    </>
  );
}

export default function App() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  return (
    <BrowserRouter>
      <PageLoader />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage onOpenEnquiry={() => setEnquiryOpen(true)} />} />
        <Route path="/about-ehs" element={<AboutEhs onOpenEnquiry={() => setEnquiryOpen(true)} />} />
        <Route
          path="/leadership-messages"
          element={<LeadershipMessages onOpenEnquiry={() => setEnquiryOpen(true)} />}
        />
        <Route
          path="/infrastructure"
          element={<Infrastructure onOpenEnquiry={() => setEnquiryOpen(true)} />}
        />
        <Route
          path="/cbse-student-corner"
          element={<CbseStudentCorner onOpenEnquiry={() => setEnquiryOpen(true)} />}
        />
        <Route
          path="/admission-procedure"
          element={<AdmissionProcedure onOpenEnquiry={() => setEnquiryOpen(true)} />}
        />
        <Route
          path="/euro-kids"
          element={<EuroKids onOpenEnquiry={() => setEnquiryOpen(true)} />}
        />
        <Route
          path="/pre-primary"
          element={<PrePrimary onOpenEnquiry={() => setEnquiryOpen(true)} />}
        />
        <Route
          path="/online-admission-enquiry"
          element={<OnlineAdmissionEnquiry onOpenEnquiry={() => setEnquiryOpen(true)} />}
        />
        <Route
          path="/academic-calendar"
          element={<AcademicCalendar onOpenEnquiry={() => setEnquiryOpen(true)} />}
        />
        <Route
          path="/info-corner"
          element={<InfoCorner onOpenEnquiry={() => setEnquiryOpen(true)} />}
        />
        <Route
          path="/school-timing"
          element={<SchoolTiming onOpenEnquiry={() => setEnquiryOpen(true)} />}
        />
        <Route
          path="/examination-module"
          element={<ExaminationModule onOpenEnquiry={() => setEnquiryOpen(true)} />}
        />
        <Route
          path="/online-fees"
          element={<OnlineFees onOpenEnquiry={() => setEnquiryOpen(true)} />}
        />
        <Route
          path="/academic-awards"
          element={<AcademicAwards onOpenEnquiry={() => setEnquiryOpen(true)} />}
        />
        <Route
          path="/competition-info"
          element={<CompetitionInfo onOpenEnquiry={() => setEnquiryOpen(true)} />}
        />
      </Routes>

      {enquiryOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(27, 56, 49, 0.72)',
            backdropFilter: 'blur(6px)',
            zIndex: 2000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
            animation: 'appFadeIn 0.25s ease-out both',
          }}
        >
          <div
            style={{
              background: 'var(--ehs-white)',
              width: '100%',
              maxWidth: '460px',
              borderRadius: 'var(--radius-lg)',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-lg)',
              border: '1px solid var(--ehs-border)',
              animation: 'appModalPop 0.3s cubic-bezier(0.16, 1, 0.3, 1) both',
            }}
          >
            <div
              style={{
                background: 'linear-gradient(135deg, var(--ehs-green) 0%, var(--ehs-green-dark) 100%)',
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
              <button
                onClick={() => setEnquiryOpen(false)}
                style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}
              >
                <X size={20} />
              </button>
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
                }}
              >
                <option value="">Select Class Applying For</option>
                <option>Nursery / LKG / UKG</option>
                <option>Class I to V</option>
                <option>Class VI to X</option>
                <option>Class XI to XII</option>
              </select>
              <button
                type="submit"
                style={{
                  background: 'linear-gradient(135deg, var(--ehs-gold-bright) 0%, var(--ehs-gold) 100%)',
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
              </button>
            </form>
          </div>
        </div>
      )}

      <style>{`
        @keyframes appFadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        @keyframes appModalPop {
          from {
            opacity: 0;
            transform: scale(0.94) translateY(12px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
      `}</style>
    </BrowserRouter>
  );
}
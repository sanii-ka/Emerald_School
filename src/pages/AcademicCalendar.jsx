import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, BookOpen } from 'lucide-react';
import InnerNavbar from '../components/InnerNavbar';
import Footer from '../components/Footer';
import { Reveal, TextReveal, AnimatedDivider } from '../components/MotionPrimitives';
import { EASE_LUXURY } from '../utils/motionConstants';
import './AcademicCalendar.css';

const tabs = ['All Schedules', 'Class III to X', 'Class I to II', 'Syllabus Weightage'];

const examClass3To10 = [
  { sno: 1, assessment: 'PT-1', date: '15th July - 20th July 2024', mm: '40', time: '1HR 30MIN' },
  { sno: 2, assessment: 'TERM-1', date: '27th Sept - 08 Oct', mm: '80', time: '3HR' },
  { sno: 3, assessment: 'PT-2', date: '23 Dec - 31 Dec 2024', mm: '40', time: '1HR 30MIN' },
  { sno: 4, assessment: 'TERM-II', date: '27th Feb to 7th March 25', mm: '80', time: '3HR' },
];

const examClass1To2 = [
  { sno: 1, assessment: 'PT-1', date: '15th July - 20th July 2024', mm: '40', time: '1HR 30MIN' },
  { sno: 2, assessment: 'TERM-1', date: '27th Sept - 08 Oct', mm: '80', time: '3HR' },
  { sno: 3, assessment: 'PT-2', date: '23 Dec - 31 Dec 2024', mm: '40', time: '1HR 30MIN' },
  { sno: 4, assessment: 'TERM-II', date: '27th Feb to 7th March 25', mm: '80', time: '3HR' },
];

export default function AcademicCalendar({ onOpenEnquiry }) {
  const [activeTab, setActiveTab] = useState('All Schedules');

  return (
    <div className="ac-page-wrapper">
      <InnerNavbar onOpenEnquiry={onOpenEnquiry} />

      <section className="ac-hero-banner ehs-banner-ambient">
        <div className="ac-hero-inner">
          <TextReveal text="Academic Calendar" as="h1" className="ac-hero-title" immediate />
          <AnimatedDivider delay={0.14} color="var(--ehs-gold-bright)" />
          <Reveal variant="fadeUp" immediate delay={0.18}>
            <p className="ac-hero-subtitle" style={{ marginTop: '14px' }}>
              Tentative yearly examination plan and syllabus distribution for the academic session 2024–25.
            </p>
          </Reveal>
        </div>
      </section>

      <main className="ac-main-container">
        <Reveal variant="fadeUp" immediate delay={0.15} className="ac-tabs-row">
          {tabs.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                className={`ac-tab-btn ${isActive ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {isActive && (
                  <motion.span
                    layoutId="acTabPill"
                    className="ac-tab-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  />
                )}
                <span className="ac-tab-label">{tab}</span>
              </button>
            );
          })}
        </Reveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.34, ease: EASE_LUXURY }}
          >
            {(activeTab === 'All Schedules' || activeTab === 'Class III to X') && (
              <Reveal variant="fadeUp" safe className="ac-card">
                <h2 className="ac-card-title">
                  <Calendar size={20} /> Tentative Yearly Plan for Exam 2024-25 (Class III to Class X)
                </h2>
                <div className="ac-table-wrap">
                  <table className="ac-table ehs-table-animated">
                    <thead>
                      <tr>
                        <th>S.No</th>
                        <th>Assessment</th>
                        <th>Proposed Date</th>
                        <th>MM</th>
                        <th>Time</th>
                      </tr>
                    </thead>
                    <tbody>
                      {examClass3To10.map((row) => (
                        <tr key={row.sno}>
                          <td>{row.sno}</td>
                          <td><strong>{row.assessment}</strong></td>
                          <td>{row.date}</td>
                          <td>{row.mm}</td>
                          <td>{row.time}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Reveal>
            )}

            {(activeTab === 'All Schedules' || activeTab === 'Class I to II') && (
              <Reveal variant="fadeUp" delay={0.06} safe className="ac-card">
                <h2 className="ac-card-title">
                  <Calendar size={20} /> Tentative Yearly Plan for Exam 2024-25 (Class I to Class II)
                </h2>
                <div className="ac-table-wrap">
                  <table className="ac-table ehs-table-animated">
                    <thead>
                      <tr>
                        <th>S.No</th>
                        <th>Assessment</th>
                        <th>Proposed Date</th>
                        <th>MM</th>
                        <th>Time</th>
                      </tr>
                    </thead>
                    <tbody>
                      {examClass1To2.map((row) => (
                        <tr key={row.sno}>
                          <td>{row.sno}</td>
                          <td><strong>{row.assessment}</strong></td>
                          <td>{row.date}</td>
                          <td>{row.mm}</td>
                          <td>{row.time}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Reveal>
            )}

            {(activeTab === 'All Schedules' || activeTab === 'Syllabus Weightage') && (
              <Reveal variant="fadeUp" delay={0.1} safe className="ac-card">
                <h2 className="ac-card-title">
                  <BookOpen size={20} /> Syllabus Distribution
                </h2>
                <div className="ac-syllabus-grid">
                  <div className="ac-syllabus-box">
                    <h4>Syllabus - 100% (Class I to V)</h4>
                    <ul>
                      <li>PT-I: 25% &nbsp;|&nbsp; TERM-I (PT-I 25% + 25%) = 50%</li>
                      <li>PT-II: 25% &nbsp;|&nbsp; TERM-II (PT-II 25% + 25%) = 50%</li>
                    </ul>
                  </div>
                  <div className="ac-syllabus-box">
                    <h4>Syllabus - 100% (Class VI to VIII)</h4>
                    <ul>
                      <li>PT-I: 25% &nbsp;|&nbsp; TERM-I (PT-I 25% + 25%) = 50%</li>
                      <li>PT-II: 25% &nbsp;|&nbsp; TERM-II (PT-II 25% + 25% + TERM-I 10%) — Class VI</li>
                      <li>PT-II: 25% &nbsp;|&nbsp; TERM-II (PT-II 25% + 25% + TERM-I 20%) — Class VII</li>
                      <li>PT-II: 25% &nbsp;|&nbsp; TERM-II (PT-II 25% + 25% + TERM-I 30%) — Class VIII</li>
                    </ul>
                  </div>
                </div>
              </Reveal>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer onOpenEnquiry={onOpenEnquiry} />
    </div>
  );
}

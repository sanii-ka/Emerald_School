import { useState } from 'react';
import { Calendar, BookOpen } from 'lucide-react';
import InnerNavbar from '../components/InnerNavbar';
import Footer from '../components/Footer';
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

      <section className="ac-hero-banner">
        <div className="ac-hero-inner">
          <h1 className="ac-hero-title">Academic Calendar</h1>
          <p className="ac-hero-subtitle">
            Tentative yearly examination plan and syllabus distribution for the academic session 2024–25.
          </p>
        </div>
      </section>

      <main className="ac-main-container">
        <div className="ac-tabs-row">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              className={`ac-tab-btn ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {(activeTab === 'All Schedules' || activeTab === 'Class III to X') && (
          <div className="ac-card">
            <h2 className="ac-card-title">
              <Calendar size={20} /> Tentative Yearly Plan for Exam 2024-25 (Class III to Class X)
            </h2>
            <div className="ac-table-wrap">
              <table className="ac-table">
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
          </div>
        )}

        {(activeTab === 'All Schedules' || activeTab === 'Class I to II') && (
          <div className="ac-card">
            <h2 className="ac-card-title">
              <Calendar size={20} /> Tentative Yearly Plan for Exam 2024-25 (Class I to Class II)
            </h2>
            <div className="ac-table-wrap">
              <table className="ac-table">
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
          </div>
        )}

        {(activeTab === 'All Schedules' || activeTab === 'Syllabus Weightage') && (
          <div className="ac-card">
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
          </div>
        )}
      </main>

      <Footer onOpenEnquiry={onOpenEnquiry} />
    </div>
  );
}
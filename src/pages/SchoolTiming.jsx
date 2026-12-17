import { Clock, Users } from 'lucide-react';
import InnerNavbar from '../components/InnerNavbar';
import Footer from '../components/Footer';
import './SchoolTiming.css';

const timingGroups = [
  {
    title: 'Pre-Primary School Timing',
    rows: [
      { days: 'Monday-Friday', timing: '9:00 AM to 1:30 PM' },
      { days: 'Saturday', timing: '8:00 AM to 11:30 AM' },
    ],
  },
  {
    title: 'Standard First School Timing',
    rows: [
      { days: 'Monday-Friday', timing: '9:00 AM to 1:30 PM' },
      { days: 'Saturday', timing: '8:00 AM to 11:30 AM' },
    ],
  },
  {
    title: 'Standard Second to Tenth',
    rows: [
      { days: 'Monday-Friday', timing: '9:00 AM to 2:30 PM' },
      { days: 'Saturday', timing: '8:00 AM to 12:30 PM' },
    ],
  },
];

const ptmSchedule = [
  { standard: 'Pre-Primary', days: 'Every 4th Saturday' },
  { standard: 'First to Fourth', days: 'Every 2nd Saturday' },
  { standard: 'Fifth to Tenth', days: 'Every 4th Saturday' },
];

export default function SchoolTiming({ onOpenEnquiry }) {
  return (
    <div className="st-page-wrapper">
      <InnerNavbar onOpenEnquiry={onOpenEnquiry} />

      <section className="st-hero-banner">
        <div className="st-hero-inner">
          <h1 className="st-hero-title">School Timing</h1>
          <p className="st-hero-subtitle">
            Daily class schedules and Parents Teacher Meeting (PTM) timings for all sections.
          </p>
        </div>
      </section>

      <main className="st-main-container">
        <div className="st-cards-grid">
          {timingGroups.map((group, idx) => (
            <div
              key={group.title}
              className="st-card"
              style={{ animationDelay: `${idx * 0.08}s` }}
            >
              <div className="st-card-header">
                <div className="st-card-icon">
                  <Clock size={20} />
                </div>
                <h2 className="st-card-title">{group.title}</h2>
              </div>

              <table className="st-table">
                <thead>
                  <tr>
                    <th>Days</th>
                    <th>Timing</th>
                  </tr>
                </thead>
                <tbody>
                  {group.rows.map((row) => (
                    <tr key={row.days}>
                      <td>{row.days}</td>
                      <td><strong>{row.timing}</strong></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
        </div>

        <div className="st-ptm-card">
          <div className="st-card-header">
            <div className="st-card-icon">
              <Users size={20} />
            </div>
            <h2 className="st-card-title">Parents Teacher Meeting</h2>
          </div>

          <table className="st-table">
            <thead>
              <tr>
                <th>Standard</th>
                <th>Days</th>
              </tr>
            </thead>
            <tbody>
              {ptmSchedule.map((row) => (
                <tr key={row.standard}>
                  <td>{row.standard}</td>
                  <td><strong>{row.days}</strong></td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="st-note-box">
            <strong>Note:</strong> Parents can meet the principal with the prior appointment
            Monday to Friday at 3:00 PM to 4:00 PM. Parents cannot interact with teaching staff
            during the school hours; in case of emergency they have to take prior permission.
          </div>
        </div>
      </main>

      <Footer onOpenEnquiry={onOpenEnquiry} />
    </div>
  );
}
import { Clock, Users } from 'lucide-react';
import InnerNavbar from '../components/InnerNavbar';
import Footer from '../components/Footer';
import {
  Reveal,
  TextReveal,
  StaggerGroup,
  StaggerItem,
  AnimatedDivider,
} from '../components/MotionPrimitives';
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

      <section className="st-hero-banner ehs-banner-ambient">
        <div className="st-hero-inner">
          <TextReveal text="School Timing" as="h1" className="st-hero-title" immediate />
          <AnimatedDivider delay={0.14} color="var(--ehs-gold-bright)" />
          <Reveal variant="fadeUp" immediate delay={0.18}>
            <p className="st-hero-subtitle" style={{ marginTop: '14px' }}>
              Daily class schedules and Parents Teacher Meeting (PTM) timings for all sections.
            </p>
          </Reveal>
        </div>
      </section>

      <main className="st-main-container">
        <StaggerGroup className="st-cards-grid" stagger={0.09} delay={0.08} immediate>
          {timingGroups.map((group) => (
            <StaggerItem key={group.title} className="st-card">
              <div className="st-card-header">
                <div className="st-card-icon">
                  <Clock size={20} />
                </div>
                <h2 className="st-card-title">{group.title}</h2>
              </div>

              <table className="st-table ehs-table-animated">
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
            </StaggerItem>
          ))}
        </StaggerGroup>

        <Reveal variant="fadeUp" safe delay={0.1} className="st-ptm-card">
          <div className="st-card-header">
            <div className="st-card-icon">
              <Users size={20} />
            </div>
            <h2 className="st-card-title">Parents Teacher Meeting</h2>
          </div>

          <table className="st-table ehs-table-animated">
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
        </Reveal>
      </main>

      <Footer onOpenEnquiry={onOpenEnquiry} />
    </div>
  );
}

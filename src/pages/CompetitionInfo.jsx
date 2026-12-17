import { Award, BookOpen, Calendar, CheckCircle2, FileText } from 'lucide-react';
import InnerNavbar from '../components/InnerNavbar';
import Footer from '../components/Footer';
import './CompetitionInfo.css';

const olympiadHighlights = [
  {
    title: 'Identify Potential',
    description:
      'Helps identify a child’s capability and real potential to thrive in today’s competitive world.',
  },
  {
    title: 'Deeper Understanding',
    description:
      'Motivates students to build a better understanding of scientific facts, reasoning, and problem-solving skills.',
  },
  {
    title: 'Targeted Improvement',
    description:
      'Highlights areas lacking proficiency so proper orientation and guidance can be given early.',
  },
];

const ntseDetails = [
  'Registration process begins from the second week of September 2019 (check the NTSE 2019 Application Form).',
  'NTSE Stage 1 exam: November 03 and 04, 2018; NTSE Stage 2 exam: June 16, 2019.',
  'The papers are conducted through offline mode only and have objective type questions only.',
];

export default function CompetitionInfo({ onOpenEnquiry }) {
  return (
    <div className="ci-page-wrapper">
      <InnerNavbar onOpenEnquiry={onOpenEnquiry} />

      <section className="ci-hero-banner">
        <div className="ci-hero-inner">
          <h1 className="ci-hero-title">Competition Info</h1>
          <p className="ci-hero-subtitle">
            Details on Olympiad examinations and the National Talent Search Examination (NTSE) for
            students aiming to build analytical, reasoning, and problem-solving skills.
          </p>
        </div>
      </section>

      <main className="ci-main-container">
        <div className="ci-cards-stack">
          <section className="ci-card" style={{ animationDelay: '0.05s' }}>
            <div className="ci-card-header">
              <div className="ci-card-icon">
                <Award size={22} />
              </div>
              <h2 className="ci-card-title">Olympiad Exams</h2>
            </div>

            <p>
              Olympiad Examinations help to identify a child’s capability and real potential that
              may help them survive better in today’s modern competitive world. They motivate
              students to endeavor for better and deeper understanding of scientific facts so as to
              enhance their reasoning, analytical and problem solving skills. They also bring out
              the areas lacking proficiency so that a proper orientation can be given to improve in
              that area.
            </p>

            <div className="ci-highlights-grid">
              {olympiadHighlights.map((item) => (
                <div key={item.title} className="ci-highlight-box">
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="ci-card" style={{ animationDelay: '0.12s' }}>
            <div className="ci-card-header">
              <div className="ci-card-icon">
                <BookOpen size={22} />
              </div>
              <h2 className="ci-card-title">NTSE Exams</h2>
            </div>

            <p>
              NTSE (National Talent Search Examination) 2019 is a National Level Examination
              conducted by NCERT (National Council of Educational Research and Training) to provide
              scholarships to deserving candidates. This exam is for secondary school level to
              identify and recognize students with high intellect and skills. The examination is
              conducted every year at 2 levels: <strong>Stage 1 (State level)</strong> and{' '}
              <strong>Stage 2 (National level)</strong>.
            </p>

            <div className="ci-info-list">
              {ntseDetails.map((detail, idx) => (
                <div key={idx} className="ci-info-item">
                  {idx === 0 ? (
                    <Calendar size={18} />
                  ) : idx === 1 ? (
                    <FileText size={18} />
                  ) : (
                    <CheckCircle2 size={18} />
                  )}
                  <span>{detail}</span>
                </div>
              ))}
            </div>

            <div className="ci-parts-grid">
              <div className="ci-part-card">
                <h4>Mental Ability Test (MAT)</h4>
                <p>Evaluates logical reasoning, analytical thinking, and pattern recognition skills.</p>
              </div>
              <div className="ci-part-card">
                <h4>Scholastic Aptitude Test (SAT)</h4>
                <p>Covers core academic subjects including Science, Mathematics, and Social Science.</p>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer onOpenEnquiry={onOpenEnquiry} />
    </div>
  );
}
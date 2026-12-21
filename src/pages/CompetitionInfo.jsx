import { Award, BookOpen, Calendar, CheckCircle2, FileText } from 'lucide-react';
import InnerNavbar from '../components/InnerNavbar';
import Footer from '../components/Footer';
import {
  Reveal,
  TextReveal,
  StaggerGroup,
  StaggerItem,
  AnimatedDivider,
} from '../components/MotionPrimitives';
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

      <section className="ci-hero-banner ehs-banner-ambient">
        <div className="ci-hero-inner">
          <TextReveal text="Competition Info" as="h1" className="ci-hero-title" immediate />
          <AnimatedDivider delay={0.14} color="var(--ehs-gold-bright)" />
          <Reveal variant="fadeUp" immediate delay={0.18}>
            <p className="ci-hero-subtitle" style={{ marginTop: '14px' }}>
              Details on Olympiad examinations and the National Talent Search Examination (NTSE) for
              students aiming to build analytical, reasoning, and problem-solving skills.
            </p>
          </Reveal>
        </div>
      </section>

      <main className="ci-main-container">
        <div className="ci-cards-stack">
          <Reveal variant="fadeUp" immediate delay={0.08} safe as="section" className="ci-card">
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

            <StaggerGroup className="ci-highlights-grid" stagger={0.08} immediate>
              {olympiadHighlights.map((item) => (
                <StaggerItem key={item.title} className="ci-highlight-box">
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </Reveal>

          <Reveal variant="fadeUp" safe delay={0.08} as="section" className="ci-card">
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

            <StaggerGroup className="ci-info-list" stagger={0.07} safe>
              {ntseDetails.map((detail, idx) => (
                <StaggerItem key={idx} className="ci-info-item" y={10}>
                  {idx === 0 ? (
                    <Calendar size={18} />
                  ) : idx === 1 ? (
                    <FileText size={18} />
                  ) : (
                    <CheckCircle2 size={18} />
                  )}
                  <span>{detail}</span>
                </StaggerItem>
              ))}
            </StaggerGroup>

            <StaggerGroup className="ci-parts-grid" stagger={0.09} safe>
              <StaggerItem className="ci-part-card">
                <h4>Mental Ability Test (MAT)</h4>
                <p>Evaluates logical reasoning, analytical thinking, and pattern recognition skills.</p>
              </StaggerItem>
              <StaggerItem className="ci-part-card">
                <h4>Scholastic Aptitude Test (SAT)</h4>
                <p>Covers core academic subjects including Science, Mathematics, and Social Science.</p>
              </StaggerItem>
            </StaggerGroup>
          </Reveal>
        </div>
      </main>

      <Footer onOpenEnquiry={onOpenEnquiry} />
    </div>
  );
}

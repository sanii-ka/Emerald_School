import { Award, Medal, Trophy, Star, CheckCircle2 } from 'lucide-react';
import InnerNavbar from '../components/InnerNavbar';
import Footer from '../components/Footer';
import {
  Reveal,
  TextReveal,
  StaggerGroup,
  StaggerItem,
  AnimatedDivider,
} from '../components/MotionPrimitives';
import './AcademicAwards.css';

const preNurseryAwards = [
  'Most Disciplined and Well – Mannered Boy',
  'Most Disciplined and Well - Mannered Girl',
  'Most Smartly Dressed Boy',
  'Most Smartly Dressed Girl',
  'Most Social Child',
  'Best in Colouring',
  'Best in Hindi Recitation',
  'Best in English Recitation',
  'Full Attendance',
];

const nurseryPrepAwards = [
  'Best All – rounder',
  'Most Disciplined and well – mannered Boy',
  'Most Disciplined and well – mannered Girl',
  'Most Smartly Dressed Boy',
  'Most Smartly Dressed Girl',
  'Most Social Child',
  'Best Artist',
  'Full Attendance',
];

const specialAwards = [
  'PRESIDENT’S CUP – for the best All – rounder student of the school.',
  'CHAIRMAN’S CUP – best in academics.',
  'VICE – CHAIRMAN’S CUP – for proficiency in General Knowledge & IT.',
  'PRO VICE CHAIRMAN’S CUP – for proficiency in sports and extra – curricular activity.',
  'Late Shri. Ravi Kathpalia Cup for proficiency in cricket.',
  'PRINCIPAL’S CUP – for the most disciplined student of the school.',
  'MOST SMARTLY DRESSED STUDENT OF THE YEAR',
  'SCHOLAR BADGES – for securing A1 grade in all subjects.',
  'TROPHIES/MEDALS – for proficiency in Games and Sports.',
  'TROPHIES/MEDALS – for proficiency in extra Curricular activities.',
  'Certificate for 100% Attendance',
];

const eligibilityCriteria = [
  'A student must appear in all examinations. If a child misses two Assessments in one subject in one term, he/she will not be eligible for any academic award.',
  'Academic awards will be awarded to those students only who continue to be in the school in the next class. Children using unfair means in examinations will not be eligible for any academic awards.',
];

export default function AcademicAwards({ onOpenEnquiry }) {
  return (
    <div className="aa-page-wrapper">
      <InnerNavbar onOpenEnquiry={onOpenEnquiry} />

      <section className="aa-hero-banner ehs-banner-ambient">
        <div className="aa-hero-inner">
          <TextReveal text="Academic Awards" as="h1" className="aa-hero-title" immediate />
          <AnimatedDivider delay={0.14} color="var(--ehs-gold-bright)" />
          <Reveal variant="fadeUp" immediate delay={0.18}>
            <p className="aa-hero-subtitle" style={{ marginTop: '14px' }}>
              To motivate and encourage, the school honours its students by awarding Academic Prizes,
              Merit Certificates, and Scholar Badges. (The grading for Personal and Social Qualities,
              Attitudes and Values will be on a five point scale.)
            </p>
          </Reveal>
        </div>
      </section>

      <main className="aa-main-container">
        <div className="aa-highlights-grid">
          <Reveal variant="fadeUp" immediate delay={0.08} className="aa-card" style={{ marginBottom: 0 }}>
            <div className="aa-card-header">
              <div className="aa-card-icon">
                <Star size={20} />
              </div>
              <h2 className="aa-card-title">Scholar’s Badge (Class III onwards)</h2>
            </div>
            <p>
              Scholar’s Badge is awarded to a student, class III onward who secures A1 grade in all
              subjects. Scholar’s Badge with three stars will be awarded to a student who has scored
              A1 grade for the last three consecutive years. Scholar’s Badge with five stars will be
              awarded to a student who has scored A1 grade for the last five consecutive years.
            </p>
          </Reveal>

          <Reveal variant="fadeUp" immediate delay={0.14} className="aa-card" style={{ marginBottom: 0 }}>
            <div className="aa-card-header">
              <div className="aa-card-icon">
                <Medal size={20} />
              </div>
              <h2 className="aa-card-title">Merit Certificate</h2>
            </div>
            <p>
              A Merit Certificate shall be awarded to students who attain 100% attendance.
            </p>
          </Reveal>
        </div>

        <div className="aa-list-grid">
          <Reveal variant="slideLeft" safe className="aa-card" style={{ marginBottom: 0 }}>
            <div className="aa-card-header">
              <div className="aa-card-icon">
                <Award size={20} />
              </div>
              <h2 className="aa-card-title">Awards for Pre – Nursery</h2>
            </div>
            <StaggerGroup className="aa-award-list" stagger={0.04} safe>
              {preNurseryAwards.map((award, idx) => (
                <StaggerItem key={award} className="aa-award-item" y={10}>
                  <span className="aa-award-num">{idx + 1}</span>
                  <span>{award}</span>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </Reveal>

          <Reveal variant="slideRight" safe delay={0.08} className="aa-card" style={{ marginBottom: 0 }}>
            <div className="aa-card-header">
              <div className="aa-card-icon">
                <Award size={20} />
              </div>
              <h2 className="aa-card-title">Awards for Nursery &amp; Prep</h2>
            </div>
            <StaggerGroup className="aa-award-list" stagger={0.04} safe>
              {nurseryPrepAwards.map((award, idx) => (
                <StaggerItem key={award} className="aa-award-item" y={10}>
                  <span className="aa-award-num">{idx + 1}</span>
                  <span>{award}</span>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </Reveal>
        </div>

        <Reveal variant="fadeUp" safe className="aa-card">
          <div className="aa-card-header">
            <div className="aa-card-icon">
              <Trophy size={20} />
            </div>
            <h2 className="aa-card-title">Special Awards</h2>
          </div>
          <StaggerGroup className="aa-special-grid" stagger={0.04} safe>
            {specialAwards.map((award, idx) => (
              <StaggerItem key={award} className="aa-special-item" y={10}>
                <span className="aa-special-num">{idx + 1}.</span>
                <span>{award}</span>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Reveal>

        <Reveal variant="fadeUp" safe delay={0.08} className="aa-note-box">
          <h3>For the Consideration of Any Academic Award</h3>
          <div className="aa-award-list">
            {eligibilityCriteria.map((item, idx) => (
              <div key={idx} className="aa-award-item">
                <CheckCircle2
                  size={18}
                  style={{ color: 'var(--ehs-green, #2d6a5b)', flexShrink: 0, marginTop: '2px' }}
                />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </main>

      <Footer onOpenEnquiry={onOpenEnquiry} />
    </div>
  );
}

import { Eye, Target, Rocket } from 'lucide-react';
import {
  Reveal,
  TextReveal,
  StaggerGroup,
  StaggerItem,
  AnimatedDivider,
} from './MotionPrimitives';
import './WelcomeAndVision.css';

export default function WelcomeAndVision() {
  return (
    <section id="welcome" className="welcome-section">
      <div className="container">
        <div className="welcome-header">
          <TextReveal text="Welcome" as="h2" className="welcome-title" />
          <Reveal variant="fadeUp" delay={0.12}>
            <p className="welcome-subtitle">HERITAGE OF EMINENCE</p>
          </Reveal>
          <AnimatedDivider delay={0.2} />
        </div>

        <Reveal variant="fadeUp" delay={0.15} safe className="welcome-card-body">
          <p className="welcome-paragraph">
            EMERALD HEIGHTS SCHOOL is one of the most distinguished CBSE schools in the Akola city.
            Since its inception in 2003, EHS has been working under the aegis of DD TULSHAN
            EDUCATIONAL Society under the guardianship of Mr Sanjay Tulshan It is consistently
            leveraging the standards of holistic development with its rigorous academic program
            combined with a plethora of co-curricular activities. With its highly qualified faculty
            and collaborations with leaders in education, EHS Akola takes pride in preparing the
            youth of today to be responsible global citizens and leaders of tomorrow. Mrs.Alpa Tulshan
            struggled a lot to give the institution todays shape and reputation.The school boasts of
            state of the art infrastructure with well equipped laboratories, extensive libraries,
            sprawling playgrounds and ergonomically designed activity rooms. The school offers a
            secular culture and artistic experiences on campus with the essential prerequisites in the
            Art, Music and Dance rooms. School caters with the intensive coaching in outdoor and
            indoor sports activities.In its commitment of providing an intellectually stimulating
            environment, EHS Akola conducts career counseling seminars, workshops, excursions and
            personality development programmes. The school strives to achieve academic excellence and
            create independently acting and thinking global citizens. A competent faculty is provided
            with an enabling and empowering atmosphere to make use of interactive and innovative
            methods of teaching in line with the latest pedagogy.
          </p>
        </Reveal>

        <StaggerGroup className="vma-grid" stagger={0.12} delay={0.08} safe>
          {/* Vision */}
          <StaggerItem className="vma-card" spatial>
            <div className="vma-circle">
              <span className="vma-badge-label" style={{ backgroundColor: '#222222' }}>
                VISION
              </span>
              <Eye size={38} color="#68a225" strokeWidth={2.2} />
            </div>
            <h3>Our Vision</h3>
            <p>
              EMERALD HEIGHTS School aims to be an institution of merit, committed to producing
              leaders of the future, and creating an education system where all children get equal
              access to quality education.
            </p>
          </StaggerItem>

          {/* Mission */}
          <StaggerItem className="vma-card" spatial>
            <div className="vma-circle">
              <span className="vma-badge-label" style={{ backgroundColor: '#f59e0b' }}>
                MISSION
              </span>
              <Target size={38} color="#0d9488" strokeWidth={2.2} />
            </div>
            <h3>Our Mission</h3>
            <p>
              To promote individualistic learning by providing ample opportunities and a safe,
              congenial environment to students, so that they acquire the requisite skills and
              knowledge to become successful responsible global citizens.
            </p>
          </StaggerItem>

          {/* Aim */}
          <StaggerItem className="vma-card" spatial>
            <div className="vma-circle">
              <Rocket size={42} color="#facc15" fill="#facc15" strokeWidth={1.8} />
            </div>
            <h3>Our Aim</h3>
            <p>
              The school aims at the development of students&apos; overall personality through a
              congenial environment, strong secular ethos, sense of integrity, ethics and
              uncompromising honesty, and a spirit of adventure.
            </p>
          </StaggerItem>
        </StaggerGroup>
      </div>
    </section>
  );
}

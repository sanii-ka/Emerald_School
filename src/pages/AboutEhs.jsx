import InnerNavbar from '../components/InnerNavbar';
import Footer from '../components/Footer';
import {
  Reveal,
  TextReveal,
  StaggerGroup,
  StaggerItem,
  AnimatedDivider,
} from '../components/MotionPrimitives';
import './AboutEhs.css';

export default function AboutEhs({ onOpenEnquiry }) {
  return (
    <>
      <InnerNavbar
        pageTitle="ABOUT EHS AKOLA"
        bannerImage="/images/about-banner.jpg"
        activeMenu="ABOUT US"
        onOpenEnquiry={onOpenEnquiry}
      />

      <main className="about-main-content">
        <div className="about-container">
          <Reveal variant="fadeUp" immediate safe className="about-story-card">
            <Reveal variant="fadeUp" immediate delay={0.05}>
              <span className="section-eyebrow">Established 2003</span>
            </Reveal>
            <TextReveal
              text="About Emerald Heights School, Akola"
              as="h1"
              className="about-page-heading"
              immediate
              delay={0.08}
            />
            <AnimatedDivider centered={false} delay={0.18} style={{ marginBottom: '20px' }} />

            <Reveal variant="fadeUp" immediate delay={0.16}>
              <p>
                EMERALD HEIGHTS SCHOOL is one of the most distinguished CBSE day schools in the Akola
                city. Since its inception in 2003, EHS has been working under the aegis of DD TULSHAN
                EDUCATIONAL Society under the guardianship of Mr Sanjay Tulshan It is consistently
                leveraging the standards of holistic development with its rigorous academic program
                combined with a plethora of co-curricular activities. With its highly qualified
                faculty and collaborations with leaders in education, EHS Akola takes pride in
                preparing the youth of today to be responsible global citizens and leaders of
                tomorrow.
              </p>
            </Reveal>

            <Reveal variant="fadeUp" safe delay={0.08}>
              <p>
                Mrs.Alpa Tulshan struggled a lot to give the institution today&apos;s shape and
                reputation.The school boasts of state of the art infrastructure with well equipped
                laboratories, extensive libraries, sprawling playgrounds and ergonomically designed
                activity rooms. The school offers a secular culture and artistic experiences on campus
                with the essential prerequisites in the Art, Music and Dance rooms. In its commitment
                of providing an intellectually stimulating environment, EHS Akola conducts career
                counseling seminars, workshops, excursions and personality development programmes.
              </p>
            </Reveal>

            <Reveal variant="fadeUp" safe delay={0.12}>
              <p>
                The school strives to achieve academic excellence and create independently acting and
                thinking global citizens. A competent faculty is provided with an enabling and
                empowering atmosphere to make use of interactive and innovative methods of teaching in
                line with the latest pedagogy.
              </p>
            </Reveal>
          </Reveal>

          <StaggerGroup className="about-pillars-grid" stagger={0.11} delay={0.05} safe>
            <StaggerItem className="about-pillar-card">
              <h2 className="about-sub-heading">Our Vision</h2>
              <p>
                EMERALD HEIGHTS School aims to be an institution of merit, committed to producing
                leaders of the future, and creating an education system where all children get equal
                access to quality education.
              </p>
            </StaggerItem>

            <StaggerItem className="about-pillar-card">
              <h2 className="about-sub-heading">Our Mission</h2>
              <p>
                To promote individualistic learning by providing ample opportunities and a safe,
                congenial environment to students, so that they acquire the requisite skills and
                knowledge to become successful responsible global citizens.
              </p>
            </StaggerItem>

            <StaggerItem className="about-pillar-card">
              <h2 className="about-sub-heading">Our Aim</h2>
              <p>
                The school aims at the development of students&apos; overall personality through a
                congenial environment, strong secular ethos, sense of integrity, ethics and
                uncompromising honesty, and a spirit of adventure.
              </p>
            </StaggerItem>
          </StaggerGroup>
        </div>
      </main>

      <Footer onOpenEnquiry={onOpenEnquiry} />
    </>
  );
}

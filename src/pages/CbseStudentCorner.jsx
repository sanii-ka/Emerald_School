import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BookOpen,
  GraduationCap,
  FileSpreadsheet,
  Award,
  CheckSquare,
  Library,
  BarChart3,
  Globe,
  ArrowUpRight,
} from 'lucide-react';
import InnerNavbar from '../components/InnerNavbar';
import Footer from '../components/Footer';
import { Reveal, TextReveal, AnimatedDivider } from '../components/MotionPrimitives';
import { EASE_LUXURY } from '../utils/motionConstants';
import './CbseStudentCorner.css';

const categories = ['All', 'Academics', 'Portals', 'Assessments'];

const cbseResources = [
  {
    id: 1,
    title: 'Study Material & Exam Notes',
    category: 'Academics',
    description:
      'Chapter-wise notes, sample question papers, and revision guides for classes I to XII.',
    icon: BookOpen,
    href: 'https://cbseacademic.nic.in/sqp_classx.html',
  },
  {
    id: 2,
    title: 'CBSE Academic Portal',
    category: 'Portals',
    description:
      'Official updates on curriculum circulars, skill education, and academic enrichment initiatives.',
    icon: GraduationCap,
    href: 'https://cbseacademic.nic.in/',
  },
  {
    id: 3,
    title: 'CBSE Saraansh',
    category: 'Portals',
    description:
      'Decision-support tool enabling parents and schools to track student progress.',
    icon: BarChart3,
    href: 'https://saras.cbse.gov.in/',
  },
  {
    id: 4,
    title: 'CBSE Syllabus',
    category: 'Academics',
    description:
      'Prescribed syllabus, subject codes, and marking schemes across primary and senior wings.',
    icon: FileSpreadsheet,
    href: 'https://cbseacademic.nic.in/curriculum.html',
  },
  {
    id: 5,
    title: 'Online Assessments & Forms',
    category: 'Assessments',
    description:
      'Registration checklists, examination schedules, and internal assessment guidelines.',
    icon: CheckSquare,
    href: 'https://www.cbse.gov.in/',
  },
  {
    id: 6,
    title: 'E-Books & NCERT Library',
    category: 'Academics',
    description:
      'Digital textbooks, reference reading lists, and supplementary literature for self-paced study.',
    icon: Library,
    href: 'https://ncert.nic.in/textbook.php',
  },
  {
    id: 7,
    title: 'CBSE Board Results',
    category: 'Assessments',
    description:
      'Direct gateway to view Class X and XII board examination results and digital mark sheets.',
    icon: Award,
    href: 'https://results.cbse.nic.in/',
  },
  {
    id: 8,
    title: 'Digital India & DIKSHA',
    category: 'Portals',
    description:
      'National digital learning platform offering interactive lessons, quizzes, and e-content.',
    icon: Globe,
    href: 'https://diksha.gov.in/',
  },
];

export default function CbseStudentCorner({ onOpenEnquiry }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredResources =
    activeCategory === 'All'
      ? cbseResources
      : cbseResources.filter((item) => item.category === activeCategory);

  return (
    <div className="cbse-page-wrapper">
      <InnerNavbar onOpenEnquiry={onOpenEnquiry} />

      <section className="cbse-hero-banner ehs-banner-ambient">
        <div className="cbse-hero-inner">
          <TextReveal text="CBSE Student Corner" as="h1" className="cbse-hero-title" immediate />
          <AnimatedDivider delay={0.14} color="var(--ehs-gold-bright)" />
          <Reveal variant="fadeUp" immediate delay={0.18}>
            <p className="cbse-hero-subtitle" style={{ marginTop: '14px' }}>
              Official syllabi, study materials, NCERT libraries, Saraansh tracking, and board
              results for students and parents.
            </p>
          </Reveal>
        </div>
      </section>

      <main className="cbse-main-container">
        <Reveal variant="fadeUp" immediate delay={0.15} className="cbse-filter-tabs">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                className={`cbse-filter-btn ${isActive ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {isActive && (
                  <motion.span
                    layoutId="cbseFilterPill"
                    className="cbse-filter-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  />
                )}
                <span className="cbse-filter-label">{cat}</span>
              </button>
            );
          })}
        </Reveal>

        <motion.div layout className="cbse-resources-grid">
          <AnimatePresence mode="popLayout">
            {filteredResources.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <motion.a
                  key={item.id}
                  layout
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cbse-resource-card"
                  initial={{ opacity: 0, y: 18, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{
                    duration: 0.42,
                    delay: idx * 0.04,
                    ease: EASE_LUXURY,
                  }}
                >
                  <div>
                    <div className="cbse-card-icon-wrap">
                      <IconComp size={22} />
                    </div>
                    <div className="cbse-card-category">{item.category}</div>
                    <h3 className="cbse-card-title">{item.title}</h3>
                    <p className="cbse-card-desc">{item.description}</p>
                  </div>

                  <span className="cbse-card-link">
                    Open Link <ArrowUpRight size={15} />
                  </span>
                </motion.a>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </main>

      <Footer onOpenEnquiry={onOpenEnquiry} />
    </div>
  );
}

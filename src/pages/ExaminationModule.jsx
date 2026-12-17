import { BookOpen, ClipboardCheck, Layers, Award } from 'lucide-react';
import { Link } from 'react-router-dom';
import InnerNavbar from '../components/InnerNavbar';
import Footer from '../components/Footer';
import './ExaminationModule.css';

export default function ExaminationModule({ onOpenEnquiry }) {
  return (
    <div className="em-page-wrapper">
      <InnerNavbar onOpenEnquiry={onOpenEnquiry} />

      <section className="em-hero-banner">
        <div className="em-hero-inner">
          <h1 className="em-hero-title">Examination Module</h1>
          <p className="em-hero-subtitle">
            Structured evaluation pattern, weightage distribution, and assessment framework from Pre-Nursery to Class X.
          </p>
        </div>
      </section>

      <main className="em-main-container">
        <div className="em-cards-grid">
          <div className="em-card" style={{ animationDelay: '0.05s' }}>
            <div className="em-card-header">
              <div className="em-card-icon">
                <BookOpen size={20} />
              </div>
              <h2 className="em-card-title">Class Pre-Nursery to Upper-KG</h2>
            </div>
            <p>
              There will be continuous evaluation of the performance of the child throughout the year in the form of assessments.
            </p>
          </div>

          <div className="em-card" style={{ animationDelay: '0.1s' }}>
            <div className="em-card-header">
              <div className="em-card-icon">
                <ClipboardCheck size={20} />
              </div>
              <h2 className="em-card-title">Class I to V</h2>
            </div>
            <p>
              <strong>A. Formal Examination:</strong> There shall be two Evaluation Tests beside regular class tests.
            </p>
          </div>

          <div className="em-card full-width" style={{ animationDelay: '0.15s' }}>
            <div className="em-card-header">
              <div className="em-card-icon">
                <Layers size={20} />
              </div>
              <h2 className="em-card-title">Class VI to X</h2>
            </div>

            <div className="em-sub-heading">A. Formal Examination</div>
            <p>
              There shall be two Periodic Tests (PT) for these classes during the session beside Half Yearly Exam (HYE) and Annual Examination (AE). The syllabus for every Exam/test will be intimated to students prior to their exam.
            </p>

            <div className="em-sub-heading">B. Informal Examination</div>
            <p>
              Along with the formal examination mentioned above, there shall be another two informal assessments. They are:
            </p>
            <ol className="em-list">
              <li>
                <strong>Concept recapitulation (CR):</strong> These assessments are short, informal, targeted tests that are administered during class to help teachers gauge whether students understand key concepts. They can be used both to assess students’ prior knowledge (coming into a course or unit) or their understanding of content in the current course.
              </li>
              <li>
                <strong>Surprise check (SC):</strong> In order to assess more effectively how well students have grasped the lessons, SC (apart from CR) will be conducted time to time – both written and oral.
              </li>
            </ol>

            <div className="em-sub-heading">Weightage Shall Be As Follows</div>
            <div className="em-weightage-grid">
              <div className="em-weight-box">
                <div className="em-weight-val">10%</div>
                <div className="em-weight-label">Average of PT in both HYE &amp; AE</div>
              </div>
              <div className="em-weight-box">
                <div className="em-weight-val">5 Marks</div>
                <div className="em-weight-label">Subject Enrichment Activities (SEA)</div>
              </div>
              <div className="em-weight-box">
                <div className="em-weight-val">5 Marks</div>
                <div className="em-weight-label">Quality of written work, submission &amp; copy upkeep (NB)</div>
              </div>
            </div>
            <p style={{ marginTop: '12px', fontSize: '13.5px', color: 'var(--ehs-muted, #5a6864)' }}>
              These marks are also a part of the internal assessment marks.
            </p>
          </div>

          <div className="em-card full-width" style={{ animationDelay: '0.2s' }}>
            <div className="em-card-header">
              <div className="em-card-icon">
                <Award size={20} />
              </div>
              <h2 className="em-card-title">Forms of Assessment (Formal Examination)</h2>
            </div>

            <div className="em-assessment-table-wrap">
              <table className="em-table">
                <thead>
                  <tr>
                    <th>Classes</th>
                    <th>Term-1</th>
                    <th>Term-2</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Classes I to V</strong></td>
                    <td>50 Marks</td>
                    <td>50 Marks</td>
                  </tr>
                  <tr>
                    <td><strong>Classes VI to X</strong></td>
                    <td>
                      <strong>100 Marks:</strong> PT-1 (40 reducing to 10) + NB (5) + SEA (5) + HYE (80)
                    </td>
                    <td>
                      <strong>100 Marks:</strong> PT-2 (40 reducing to 10) + NB (5) + SEA (5) + AE (80)
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="em-note">
              <strong>PT / HYE / AE Timeline:</strong> Please refer to the school’s{' '}
              <Link to="/academic-calendar" style={{ color: 'var(--ehs-green-dark, #265c4f)', fontWeight: 700 }}>
                Academic Calendar &amp; Planner
              </Link>
              .
            </div>
          </div>
        </div>
      </main>

      <Footer onOpenEnquiry={onOpenEnquiry} />
    </div>
  );
}
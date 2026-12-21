import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ShieldCheck, CalendarCheck } from 'lucide-react';
import InnerNavbar from '../components/InnerNavbar';
import Footer from '../components/Footer';
import {
  Reveal,
  TextReveal,
  StaggerGroup,
  StaggerItem,
  AnimatedDivider,
} from '../components/MotionPrimitives';
import { EASE_LUXURY } from '../utils/motionConstants';
import './InfoCorner.css';

const conductRules = [
  'Student must carry his/her almanac to school everyday. It must have his/ her recent photograph and complete identification information and signed by parents.',
  'Students should be neatly dressed. The school uniform is to be worn on all working days. It is mandatory for the students to wear their identity card everyday.',
  'Boys should get their hair cut at regular intervals. Girls should plait their hair if it is below their shoulders. Short hair should be neatly combed and pinned.',
  'Students are expected to respect the property of others. This includes respect for school property. No student should damage any school furniture, write or draw anything on the walls, furniture or in any way damage things that belong to others. Damage done, even by accident, should be reported at once to the Class Teacher or the Principal. Any damage done will be made good by the one who causes it.',
  'Students who come to school in the care of servants should never leave before the servants arrive. In case of delay, they should report to the school office. Those who go alone should be prompt in returning straight home.',
  'Students should be polite wherever they go. They should always remember that the school is judged by their conduct. They should greet their teachers when they meet them. Bullying or use of foul language are punishable offences.',
  'The school reserves the right to suspend or take strict disciplinary action against a student whose diligence or progress in studies is constantly unsatisfactory or whose conduct is harmful to other students.',
  'As far as possible, once a child has come to school, he /she should not be asked to come home on half day’s leave.',
  'Students should get their report cards signed by their parents/ guardians within two days of the receipt of the report cards. If lost, a fine will be imposed.',
  'Students must attend all the periods. They will not be allowed to miss any class.',
  'Nobody should indulge in any of the following practices: a) Spitting in or near the school building. b) Disfiguring or otherwise damaging any school property. c) Smoking. d) Any form of gambling. e) Rowdy and rude behaviour, using foul language. f) Use of violence in any form. g) Casteism, communalism or practice of untouchability.',
  'The observance of rules of discipline, of the school and good behaviour is an essential condition to a student’s continuance in the school. In case a student violates the school rules or indulges in any form of indiscipline, strict action like expulsion / suspension shall be taken against the student. The key to good health is to eat right, exercise right and treat each other right.',
];

const attendanceRules = [
  'It is compulsory for all students to achieve 75% attendance before every exam, to make them eligible for the examination. In case attendance is short, the student will not be eligible for promotion/ academic awards.',
  'Students who have been sick should bring a medical certificate and leave application duly signed by parents to be submitted to the class Teacher on the day the student joins school after the illness.',
  'Parents should fill up the leave for each day the student is absent from school stating the reasons for absence.',
  'A student who has been absent on the previous day will not be admitted to the class without a letter from the parent/ note in the almanac stating the reason for the absence.',
  'Leave for going out of station should be approved at least 2 days prior to proceeding on leave.',
  'In case of an emergency, parents will be informed and they will have to report to the front desk. They are not permitted to go to the classes directly.',
  'Absenteeism is a major hindrance for the smooth progress of students in academics.',
];

const quarantineList = [
  { disease: 'Chicken Pox', period: 'Till the scabs fall off completely' },
  { disease: 'Cholera', period: 'Till the child has recovered completely' },
  { disease: 'Measles', period: 'Two weeks after the rash disappears' },
  { disease: 'Mumps', period: 'Until the swelling has gone' },
  { disease: 'Whooping Cough', period: 'Six Weeks' },
  { disease: 'Jaundice', period: 'Six Weeks' },
];

export default function InfoCorner({ onOpenEnquiry }) {
  const [activeTab, setActiveTab] = useState('conduct');

  return (
    <div className="ic-page-wrapper">
      <InnerNavbar onOpenEnquiry={onOpenEnquiry} />

      <section className="ic-hero-banner ehs-banner-ambient">
        <div className="ic-hero-inner">
          <TextReveal text="Info Corner" as="h1" className="ic-hero-title" immediate />
          <AnimatedDivider delay={0.14} color="var(--ehs-gold-bright)" />
          <Reveal variant="fadeUp" immediate delay={0.18}>
            <p className="ic-hero-subtitle" style={{ marginTop: '14px' }}>
              Code of conduct, discipline guidelines, and student attendance policies for Emerald Heights School.
            </p>
          </Reveal>
        </div>
      </section>

      <main className="ic-main-container">
        <Reveal variant="fadeUp" immediate delay={0.14} className="ic-tabs-row">
          <button
            type="button"
            className={`ic-tab-btn ${activeTab === 'conduct' ? 'active' : ''}`}
            onClick={() => setActiveTab('conduct')}
          >
            {activeTab === 'conduct' && (
              <motion.span
                layoutId="icTabPill"
                className="ic-tab-pill"
                transition={{ type: 'spring', stiffness: 360, damping: 30 }}
              />
            )}
            <span className="ic-tab-inner">
              <ShieldCheck size={17} /> Code of Conduct
            </span>
          </button>
          <button
            type="button"
            className={`ic-tab-btn ${activeTab === 'attendance' ? 'active' : ''}`}
            onClick={() => setActiveTab('attendance')}
          >
            {activeTab === 'attendance' && (
              <motion.span
                layoutId="icTabPill"
                className="ic-tab-pill"
                transition={{ type: 'spring', stiffness: 360, damping: 30 }}
              />
            )}
            <span className="ic-tab-inner">
              <CalendarCheck size={17} /> Students Attendance
            </span>
          </button>
        </Reveal>

        <AnimatePresence mode="wait">
          {activeTab === 'conduct' ? (
            <motion.div
              key="conduct"
              className="ic-rules-card"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.34, ease: EASE_LUXURY }}
            >
              <h2 className="ic-rules-header">
                <ShieldCheck size={22} /> Code of Conduct for Students
              </h2>
              <StaggerGroup className="ic-rule-list" stagger={0.04} delay={0.04} safe>
                {conductRules.map((rule, idx) => (
                  <StaggerItem key={idx} className="ic-rule-item" y={12}>
                    <span className="ic-rule-num">{idx + 1}</span>
                    <p className="ic-rule-text">{rule}</p>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </motion.div>
          ) : (
            <motion.div
              key="attendance"
              className="ic-rules-card"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.34, ease: EASE_LUXURY }}
            >
              <h2 className="ic-rules-header">
                <CalendarCheck size={22} /> Students Attendance
              </h2>
              <StaggerGroup className="ic-rule-list" stagger={0.05} delay={0.04} safe>
                {attendanceRules.map((rule, idx) => (
                  <StaggerItem key={idx} className="ic-rule-item" y={12}>
                    <span className="ic-rule-num">{idx + 1}</span>
                    <p className="ic-rule-text">{rule}</p>
                  </StaggerItem>
                ))}

                <StaggerItem className="ic-rule-item" y={12}>
                  <span className="ic-rule-num">8</span>
                  <div className="ic-rule-text" style={{ width: '100%' }}>
                    <p>
                      A student returning to school after suffering from an infection or contagious disease, must produce a doctor’s fitness certificate permitting him / her to do so. Students suffering from the diseases mentioned below, must observe the prescribed period of quarantine before returning to the school.
                    </p>
                    <div className="ic-quarantine-grid">
                      {quarantineList.map((item) => (
                        <div key={item.disease} className="ic-quarantine-box">
                          <strong>{item.disease}</strong>
                          <span>{item.period}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </StaggerItem>

                <StaggerItem className="ic-rule-item" y={12}>
                  <span className="ic-rule-num">9</span>
                  <p className="ic-rule-text">
                    Repeated absence without leave or unexplained absence for more than six consecutive days renders the student liable to have his name struck off the rolls. Re-admission may be granted only on payment of fresh admission fee. Students who do not appear in their First Term &amp; Second Term assessments due to illness or some unforeseen mishap, will be eligible for the school badges at the discretion of the Principal.
                  </p>
                </StaggerItem>
              </StaggerGroup>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer onOpenEnquiry={onOpenEnquiry} />
    </div>
  );
}

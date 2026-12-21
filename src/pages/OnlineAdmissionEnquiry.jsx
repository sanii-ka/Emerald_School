import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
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
import './OnlineAdmissionEnquiry.css';

export default function OnlineAdmissionEnquiry({ onOpenEnquiry }) {
  const [enquiryNo, setEnquiryNo] = useState('');
  const [verifyMsg, setVerifyMsg] = useState('');

  const handleVerify = (e) => {
    e.preventDefault();
    if (!enquiryNo.trim()) {
      setVerifyMsg('Please enter a valid Enquiry Number.');
      return;
    }
    setVerifyMsg(`Enquiry #${enquiryNo.trim()} verified! You may proceed with registration.`);
  };

  const handleFeePayment = () => {
    const appNo = window.prompt(
      'Enter your Application Number to proceed with Registration Fee Payment:'
    );
    if (appNo && appNo.trim()) {
      alert(`Redirecting Application #${appNo.trim()} to Registration Fee Payment gateway...`);
    }
  };

  return (
    <>
      <InnerNavbar
        pageTitle="ONLINE ADMISSION ENQUIRY / REGISTRATION"
        activeMenu="ADMISSIONS"
        onOpenEnquiry={onOpenEnquiry}
      />

      <main className="enquiry-portal-section">
        <div className="enquiry-portal-container">
          <div className="enquiry-portal-header">
            <Reveal variant="fadeUp" immediate>
              <span className="section-eyebrow">Admission Desk</span>
            </Reveal>
            <TextReveal
              text="Online Admission Enquiry & Registration"
              as="h1"
              className="enquiry-portal-title"
              immediate
              delay={0.05}
            />
            <AnimatedDivider delay={0.18} />
          </div>

          <StaggerGroup className="enquiry-cards-grid" stagger={0.1} delay={0.08} immediate>
            <StaggerItem className="portal-card">
              <div className="portal-card-header">Online Admission Enquiry</div>
              <p className="portal-card-text">
                You will receive enquiry number on your desktop Screen after enquiry submission
                and note down for the future perpesctive.
              </p>
              <motion.button
                type="button"
                className="lime-action-btn ehs-sheen-btn"
                onClick={onOpenEnquiry}
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Proceed for Online Enquiry
              </motion.button>
            </StaggerItem>

            <StaggerItem className="portal-card">
              <div className="portal-card-header">Online Registration</div>
              <p className="portal-card-text">
                <span className="portal-red-note">
                  NOTE :- Please enter the Enquiry Number if you have already made the Enquiry.
                </span>{' '}
                If you have lost/forgotten your enquiry number, please call the school office on the
                working days at
                <br />
                <strong>Ph.No. 9767892612</strong>
              </p>

              <form className="verify-input-group" onSubmit={handleVerify}>
                <input
                  type="text"
                  placeholder="Enquiry no."
                  value={enquiryNo}
                  onChange={(e) => setEnquiryNo(e.target.value)}
                />
                <button type="submit">Verify</button>
              </form>
              <AnimatePresence mode="wait">
                {verifyMsg && (
                  <motion.p
                    key={verifyMsg}
                    className="verify-feedback"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.25, ease: EASE_LUXURY }}
                  >
                    {verifyMsg}
                  </motion.p>
                )}
              </AnimatePresence>
            </StaggerItem>

            <StaggerItem className="portal-card">
              <div className="portal-card-header">Registration Fee Payment</div>
              <p className="portal-red-text">
                Click on below link &amp; Enter application number to pay registration fee and
                complete the registration process
              </p>
              <motion.button
                type="button"
                className="lime-action-btn ehs-sheen-btn"
                onClick={handleFeePayment}
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Proceed for Registration Fee Payment
              </motion.button>
            </StaggerItem>
          </StaggerGroup>
        </div>
      </main>

      <Footer onOpenEnquiry={onOpenEnquiry} />
    </>
  );
}

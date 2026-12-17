import { useState } from 'react';
import InnerNavbar from '../components/InnerNavbar';
import Footer from '../components/Footer';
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
          <div className="enquiry-cards-grid">
            <div className="portal-card">
              <div className="portal-card-header">Online Admission Enquiry</div>
              <p className="portal-card-text">
                You will receive enquiry number on your desktop Screen after enquiry submission
                and note down for the future perpesctive.
              </p>
              <button
                type="button"
                className="lime-action-btn"
                onClick={onOpenEnquiry}
              >
                Proceed for Online Enquiry
              </button>
            </div>

            <div className="portal-card">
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
              {verifyMsg && <p className="verify-feedback">{verifyMsg}</p>}
            </div>

            <div className="portal-card">
              <div className="portal-card-header">Registration Fee Payment</div>
              <p className="portal-red-text">
                Click on below link &amp; Enter application number to pay registration fee and
                complete the registration process
              </p>
              <button
                type="button"
                className="lime-action-btn"
                onClick={handleFeePayment}
              >
                Proceed for Registration Fee Payment
              </button>
            </div>
          </div>
        </div>
      </main>

      <Footer onOpenEnquiry={onOpenEnquiry} />
    </>
  );
}
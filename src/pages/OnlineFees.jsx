import { CreditCard, ShieldAlert, RotateCcw, ArrowRight } from 'lucide-react';
import InnerNavbar from '../components/InnerNavbar';
import Footer from '../components/Footer';
import './OnlineFees.css';

const feeRows = [
  { className: 'Nursery', total: '30000/-', first: '15000/-', second: '10000/-', third: '5000/-' },
  { className: 'LKG, UKG', total: '31500/-', first: '16000/-', second: '10500/-', third: '5000/-' },
  { className: 'I to IV', total: '33600/-', first: '17000/-', second: '11600/-', third: '5000/-' },
  { className: 'V to VII', total: '37800/-', first: '19000/-', second: '13800/-', third: '5000/-' },
  { className: 'VIII', total: '40000/-', first: '20000/-', second: '15000/-', third: '5000/-' },
  { className: 'IX & X', total: '44000/-', first: '22000/-', second: '17000/-', third: '5000/-' },
];

const termsList = [
  'All school fee payment made on online fee portal of the school website by you shall be compulsorily in Indian rupees.',
  'Your payment will normally reach in school account within two working days.',
  'If the card supplier declines the payment, the school is under no obligation to bring this fact to your attention. You should check with the bank/ credit/ debit card supplier that payment has been deducted from your account or not.',
  'The school will not accept the liability for a payment not reaching the school account due to your quoting incorrect details, neither the school will accept liability if payment is refused/declined by credit/debit card supplier and the bank for any reason.',
];

const refundList = [
  'Once the school fee is successfully paid it will not be refunded online.',
  'If by mistake, the fee is deposited twice by the parent in one transaction and he/she wants to get the refund of the additional/excess fee, he/she is required to submit a request letter along with both the copies of the payment receipts. The fee will be refunded by issuing account payee cheque in the name of the parent after the completion of the necessary formalities.',
  'Refund shall only be permitted in case the parent has given the fee twice because of transaction failure or otherwise.',
];

export default function OnlineFees({ onOpenEnquiry }) {
  const handleProceedPayment = () => {
    alert('Redirecting to the secure online fee payment gateway.');
  };

  return (
    <div className="of-page-wrapper">
      <InnerNavbar onOpenEnquiry={onOpenEnquiry} />

      <section className="of-hero-banner">
        <div className="of-hero-inner">
          <h1 className="of-hero-title">Online Fees Payment</h1>
          <p className="of-hero-subtitle">
            Fees structure for the academic year 2024–2025, online payment terms, and refund policy.
          </p>
        </div>
      </section>

      <main className="of-main-container">
        <div className="of-card" style={{ animationDelay: '0.05s' }}>
          <div className="of-card-header">
            <div className="of-card-icon">
              <CreditCard size={20} />
            </div>
            <h2 className="of-card-title">Fees Structure Year 2024 - 2025</h2>
          </div>

          <div className="of-table-wrap">
            <table className="of-table">
              <thead>
                <tr>
                  <th>Class</th>
                  <th>Total Fees</th>
                  <th>1st Installment</th>
                  <th>2nd Installment</th>
                  <th>3rd Installment</th>
                </tr>
              </thead>
              <tbody>
                {feeRows.map((row) => (
                  <tr key={row.className}>
                    <td><strong>{row.className}</strong></td>
                    <td className="of-total-col">{row.total}</td>
                    <td>{row.first}</td>
                    <td>{row.second}</td>
                    <td>{row.third}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="of-policy-grid">
          <div className="of-card" style={{ animationDelay: '0.1s', marginBottom: 0 }}>
            <div className="of-card-header">
              <div className="of-card-icon">
                <ShieldAlert size={20} />
              </div>
              <h2 className="of-card-title">Terms &amp; Privacy Policy</h2>
            </div>

            <p className="of-intro-text">
              These terms and conditions apply to the use of the online service for the payment of
              School fee for EHS, Akola. Please read the terms and conditions carefully. You will
              be deemed to have accepted these terms and conditions by authorizing a payment
              through the online payment service. EHS, Akola reserves the right to amend these
              terms &amp; conditions at any time without notice.
            </p>

            <div className="of-policy-list">
              {termsList.map((term, idx) => (
                <div key={idx} className="of-policy-item">
                  <span className="of-policy-num">{idx + 1}</span>
                  <span>{term}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="of-card" style={{ animationDelay: '0.15s', marginBottom: 0 }}>
            <div className="of-card-header">
              <div className="of-card-icon">
                <RotateCcw size={20} />
              </div>
              <h2 className="of-card-title">Refund Policy</h2>
            </div>

            <div className="of-policy-list">
              {refundList.map((item, idx) => (
                <div key={idx} className="of-policy-item">
                  <span className="of-policy-num">{idx + 1}</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="of-signoff">
              <strong>Principal</strong>
              <div>Emerald Heights Schools, Akola</div>
            </div>
          </div>
        </div>

        <div className="of-action-bar" style={{ marginTop: '28px' }}>
          <div className="of-action-text">
            <h3>Ready to Pay Fees?</h3>
            <p>Proceed to the secure portal to complete your installment payment in INR.</p>
          </div>
          <button type="button" className="of-pay-btn" onClick={handleProceedPayment}>
            <span>Proceed for Payment</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </main>

      <Footer onOpenEnquiry={onOpenEnquiry} />
    </div>
  );
}
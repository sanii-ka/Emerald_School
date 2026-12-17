import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer({ onOpenEnquiry }) {
  return (
    <footer className="site-footer">
      <div className="footer-main-grid">
        {/* Column 1: Logo */}
        <div className="footer-logo-col">
          <div className="footer-logo-box">
            <div className="footer-logo-emblem">E</div>
            <div className="footer-logo-text">
              <span className="footer-logo-title">EMERALD</span>
              <span className="footer-logo-subtitle">Heights School</span>
              <span className="footer-logo-tagline">Together we build better tomorrow</span>
            </div>
          </div>
        </div>

        {/* Column 2: Address, Affiliation & Contact */}
        <div className="footer-info-col">
          <h3>Emerald Heights School, Akola</h3>
          <p>Geeta Nagar, By-Pass, Akoli (KH), Akola</p>
          <p>
            <strong>Affiliation No:</strong> 1130121 &nbsp;|&nbsp;{' '}
            <strong>School Code:</strong> 30233
          </p>
          <p>
            <strong>Ph No:</strong> 9767892612
          </p>
          <p>
            <strong>Website:</strong> www.emeraldakola.com
          </p>
          <p>
            <strong>Email:</strong> infoemeraldakola@rocketmail.com, contact@emeraldakola.com
          </p>
        </div>

        {/* Column 3: Social Icons & Quick Links */}
        <div className="footer-links-col">
          <div className="footer-social-row">
            <a href="#facebook" aria-label="Facebook" className="footer-social-btn">
              f
            </a>
            <a href="#x" aria-label="X" className="footer-social-btn">
              𝕏
            </a>
            <a href="#youtube" aria-label="YouTube" className="footer-social-btn">
              ▶
            </a>
          </div>

          <ul className="footer-links-list">
            <li>
              <a
                href="/online-admission-enquiry"
                onClick={(e) => {
                  if (onOpenEnquiry) {
                    e.preventDefault();
                    onOpenEnquiry();
                  }
                }}
              >
                ADMISSION ENQUIRY
              </a>
            </li>
            <li>
              <Link to="/cbse-student-corner">CBSE STUDENT CORNER</Link>
            </li>
            <li>
              <a href="#circulars">CIRCULAR&apos;S</a>
            </li>
            <li>
              <a href="#contact">CONTACT US</a>
            </li>
            <li>
              <Link to="/euro-kids">EUROKIDS</Link>
            </li>
            <li>
              <Link to="/pre-primary">PRE-PRIMARY SCHOOL</Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom-bar">
        <p>© 2019-2026 Emerald Heights School : All rights reserved</p>
        <p>Powered by ORA Technoserve Software Pvt. Ltd.</p>
      </div>
    </footer>
  );
}
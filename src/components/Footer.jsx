import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Reveal, StaggerGroup, StaggerItem } from './MotionPrimitives';
import './Footer.css';

export default function Footer({ onOpenEnquiry }) {
  return (
    <footer id="footer" className="site-footer">
      <StaggerGroup className="footer-main-grid" stagger={0.1} delay={0.05} safe>
        {/* Column 1: Logo */}
        <StaggerItem className="footer-logo-col">
          <motion.div
            className="footer-logo-box"
            whileHover={{ y: -4, boxShadow: '0 16px 34px rgba(0, 0, 0, 0.2)' }}
            transition={{ duration: 0.3 }}
          >
            <div className="footer-logo-emblem">E</div>
            <div className="footer-logo-text">
              <span className="footer-logo-title">EMERALD</span>
              <span className="footer-logo-subtitle">Heights School</span>
              <span className="footer-logo-tagline">Together we build better tomorrow</span>
            </div>
          </motion.div>
        </StaggerItem>

        {/* Column 2: Address, Affiliation & Contact */}
        <StaggerItem className="footer-info-col">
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
        </StaggerItem>

        {/* Column 3: Social Icons & Quick Links */}
        <StaggerItem className="footer-links-col">
          <div className="footer-social-row">
            <motion.a
              href="#facebook"
              aria-label="Facebook"
              className="footer-social-btn"
              whileHover={{ y: -3, scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
            >
              f
            </motion.a>
            <motion.a
              href="#x"
              aria-label="X"
              className="footer-social-btn"
              whileHover={{ y: -3, scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
            >
              𝕏
            </motion.a>
            <motion.a
              href="#youtube"
              aria-label="YouTube"
              className="footer-social-btn"
              whileHover={{ y: -3, scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
            >
              ▶
            </motion.a>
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
        </StaggerItem>
      </StaggerGroup>

      <Reveal variant="fade" delay={0.1} safe className="footer-bottom-bar">
        <p>© 2019-2026 Emerald Heights School : All rights reserved</p>
        <p>Powered by ORA Technoserve Software Pvt. Ltd.</p>
      </Reveal>
    </footer>
  );
}

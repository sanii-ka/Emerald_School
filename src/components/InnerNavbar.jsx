import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown, ArrowRight, Menu } from 'lucide-react';
import { navLinks } from '../data/siteData';
import {
  getTopLevelPath,
  resolveSubItems,
  getActiveMenuLabel,
} from '../utils/navConfig';
import { EASE_LUXURY } from '../utils/motionConstants';
import MobileNavDrawer from './MobileNavDrawer';
import './InnerNavbar.css';

export default function InnerNavbar({ activeMenu: activeMenuProp, onOpenEnquiry }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();

  const activeMenu = getActiveMenuLabel(location.pathname, activeMenuProp);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <motion.header
        className={`inner-navbar-header ${isScrolled ? 'scrolled' : ''}`}
        initial={shouldReduceMotion ? false : { y: -14, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: EASE_LUXURY }}
      >
        <div className="inner-navbar-container">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.42, delay: 0.06, ease: EASE_LUXURY }}
          >
            <Link to="/" className="inner-logo-lockup">
              <div className="inner-logo-emblem">E</div>
              <div className="inner-logo-text">
                <span className="inner-logo-title">Emerald Heights</span>
                <span className="inner-logo-subtitle">School, Akola</span>
              </div>
            </Link>
          </motion.div>

          <nav className="inner-main-nav" aria-label="Primary Navigation">
            {navLinks.map((item, idx) => {
              const subItems = resolveSubItems(item, true);
              const hasDropdown = subItems.length > 0;
              const topPath = getTopLevelPath(item.label);
              const isActive = activeMenu === item.label;
              const isOpen = openDropdown === item.label;

              return (
                <motion.div
                  key={item.label}
                  className={`inner-nav-item ${isActive ? 'active' : ''}`}
                  onMouseEnter={() => hasDropdown && setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                  onFocus={() => hasDropdown && setOpenDropdown(item.label)}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget)) {
                      setOpenDropdown(null);
                    }
                  }}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.38,
                    delay: 0.08 + idx * 0.04,
                    ease: EASE_LUXURY,
                  }}
                >
                  {topPath ? (
                    <Link to={topPath} className="inner-nav-trigger">
                      <span>{item.label}</span>
                      {hasDropdown && (
                        <ChevronDown
                          size={12.5}
                          className={`inner-nav-chevron ${isOpen ? 'rotated' : ''}`}
                        />
                      )}
                    </Link>
                  ) : (
                    <a href={item.href} className="inner-nav-trigger">
                      <span>{item.label}</span>
                      {hasDropdown && (
                        <ChevronDown
                          size={12.5}
                          className={`inner-nav-chevron ${isOpen ? 'rotated' : ''}`}
                        />
                      )}
                    </a>
                  )}

                  {isActive && (
                    <motion.span
                      layoutId="innerActiveNavIndicator"
                      className="inner-nav-active-bar"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}

                  <AnimatePresence>
                    {hasDropdown && isOpen && (
                      <motion.div
                        className="inner-dropdown-menu"
                        initial={{ opacity: 0, y: 10, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.98 }}
                        transition={{ duration: 0.22, ease: EASE_LUXURY }}
                      >
                        {subItems.map((sub, subIdx) =>
                          sub.path ? (
                            <motion.div
                              key={sub.label}
                              initial={shouldReduceMotion ? false : { opacity: 0, x: -6 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{
                                duration: 0.18,
                                delay: subIdx * 0.025,
                                ease: EASE_LUXURY,
                              }}
                            >
                              <Link
                                to={sub.path}
                                style={{ display: 'block', width: '100%' }}
                                onClick={() => setOpenDropdown(null)}
                              >
                                {sub.label}
                              </Link>
                            </motion.div>
                          ) : (
                            <motion.div
                              key={sub.label}
                              initial={shouldReduceMotion ? false : { opacity: 0, x: -6 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{
                                duration: 0.18,
                                delay: subIdx * 0.025,
                                ease: EASE_LUXURY,
                              }}
                            >
                              <a
                                href={sub.href || item.href}
                                style={{ display: 'block', width: '100%' }}
                                onClick={(e) => {
                                  if (
                                    sub.label === 'Online Admission Enquiry' &&
                                    onOpenEnquiry
                                  ) {
                                    e.preventDefault();
                                    onOpenEnquiry();
                                  }
                                  setOpenDropdown(null);
                                }}
                              >
                                {sub.label}
                              </a>
                            </motion.div>
                          )
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </nav>

          <div className="inner-navbar-right">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.42, delay: 0.25, ease: EASE_LUXURY }}
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Link
                to="/online-admission-enquiry"
                className="inner-cta-btn ehs-sheen-btn ehs-arrow-hover"
              >
                <span>Apply Now</span>
                <ArrowRight size={14} className="ehs-arrow-icon" />
              </Link>
            </motion.div>

            <button
              type="button"
              className="inner-mobile-menu-btn"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </motion.header>

      <MobileNavDrawer
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        activeMenu={activeMenu}
        onOpenEnquiry={onOpenEnquiry}
        includeCbseCornerFallback
      />
    </>
  );
}

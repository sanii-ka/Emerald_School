import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ChevronDown, ArrowRight } from 'lucide-react';
import { navLinks } from '../data/siteData';
import {
  getTopLevelPath,
  resolveSubItems,
} from '../utils/navConfig';
import { EASE_LUXURY } from '../utils/motionConstants';
import './MobileNavDrawer.css';

const drawerVariants = {
  hidden: { x: '100%' },
  visible: {
    x: 0,
    transition: {
      duration: 0.4,
      ease: EASE_LUXURY,
      when: 'beforeChildren',
      staggerChildren: 0.055,
      delayChildren: 0.06,
    },
  },
  exit: {
    x: '100%',
    transition: { duration: 0.3, ease: EASE_LUXURY },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: 22 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.36, ease: EASE_LUXURY },
  },
};

export default function MobileNavDrawer({
  isOpen,
  onClose,
  activeMenu,
  onOpenEnquiry,
  includeCbseCornerFallback = false,
}) {
  const [expandedMenu, setExpandedMenu] = useState(null);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setExpandedMenu(null);
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const handleClose = () => {
    setExpandedMenu(null);
    onClose();
  };

  const toggleSection = (label) => {
    setExpandedMenu((prev) => (prev === label ? null : label));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="ehs-mobile-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          onClick={handleClose}
        >
          <motion.aside
            className="ehs-mobile-drawer"
            aria-label="Mobile Navigation"
            variants={drawerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="ehs-mobile-header">
              <Link to="/" className="ehs-mobile-brand" onClick={handleClose}>
                <span className="ehs-mobile-emblem">E</span>
                <div>
                  <strong>Emerald Heights</strong>
                  <small>School, Akola</small>
                </div>
              </Link>
              <motion.button
                type="button"
                className="ehs-mobile-close"
                onClick={handleClose}
                aria-label="Close navigation menu"
                whileHover={{ rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                transition={{ duration: 0.2 }}
              >
                <X size={20} />
              </motion.button>
            </div>

            <nav className="ehs-mobile-nav-list">
              {navLinks.map((item) => {
                const subItems = resolveSubItems(item, includeCbseCornerFallback);
                const hasDropdown = subItems.length > 0;
                const topPath = getTopLevelPath(item.label);
                const isActive = activeMenu === item.label;
                const isExpanded = expandedMenu === item.label;

                return (
                  <motion.div
                    key={item.label}
                    className={`ehs-mobile-item ${isActive ? 'active' : ''}`}
                    variants={itemVariants}
                  >
                    <div className="ehs-mobile-row">
                      {topPath ? (
                        <Link to={topPath} className="ehs-mobile-link" onClick={onClose}>
                          {item.label}
                        </Link>
                      ) : (
                        <a href={item.href} className="ehs-mobile-link" onClick={onClose}>
                          {item.label}
                        </a>
                      )}

                      {hasDropdown && (
                        <button
                          type="button"
                          className={`ehs-mobile-expand-btn ${isExpanded ? 'expanded' : ''}`}
                          onClick={() => toggleSection(item.label)}
                          aria-label={`Toggle ${item.label} submenu`}
                          aria-expanded={isExpanded}
                        >
                          <ChevronDown size={17} />
                        </button>
                      )}
                    </div>

                    <AnimatePresence initial={false}>
                      {hasDropdown && isExpanded && (
                        <motion.div
                          className="ehs-mobile-sublist"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: EASE_LUXURY }}
                        >
                          <div className="ehs-mobile-sublist-inner">
                            {subItems.map((sub, subIdx) =>
                              sub.path ? (
                                <motion.div
                                  key={sub.label}
                                  initial={{ opacity: 0, x: 10 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{
                                    duration: 0.24,
                                    delay: subIdx * 0.035,
                                    ease: EASE_LUXURY,
                                  }}
                                >
                                  <Link
                                    to={sub.path}
                                    className="ehs-mobile-sublink"
                                    onClick={onClose}
                                  >
                                    {sub.label}
                                  </Link>
                                </motion.div>
                              ) : (
                                <motion.div
                                  key={sub.label}
                                  initial={{ opacity: 0, x: 10 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{
                                    duration: 0.24,
                                    delay: subIdx * 0.035,
                                    ease: EASE_LUXURY,
                                  }}
                                >
                                  <a
                                    href={sub.href || item.href}
                                    className="ehs-mobile-sublink"
                                    onClick={(e) => {
                                      if (
                                        sub.label === 'Online Admission Enquiry' &&
                                        onOpenEnquiry
                                      ) {
                                        e.preventDefault();
                                        onOpenEnquiry();
                                      }
                                      onClose();
                                    }}
                                  >
                                    {sub.label}
                                  </a>
                                </motion.div>
                              )
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </nav>

            <motion.div className="ehs-mobile-footer" variants={itemVariants}>
              <Link
                to="/online-admission-enquiry"
                className="ehs-mobile-cta ehs-sheen-btn"
                onClick={onClose}
              >
                <span>Apply Now</span>
                <ArrowRight size={16} />
              </Link>
            </motion.div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

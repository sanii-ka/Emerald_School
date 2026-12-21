import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { GraduationCap, BookOpen } from 'lucide-react';
import { EASE_LUXURY } from '../utils/motionConstants';
import './PageLoader.css';

export default function PageLoader() {
  const [visible, setVisible] = useState(true);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), shouldReduceMotion ? 200 : 1050);
    return () => clearTimeout(timer);
  }, [shouldReduceMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="ehs-loader-overlay"
          role="status"
          aria-label="Loading Emerald Heights School"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: EASE_LUXURY } }}
        >
          <motion.div
            className="ehs-loader-content"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.5, ease: EASE_LUXURY }}
          >
            <div className="ehs-loader-emblem">
              <div className="ehs-loader-ring" />
              <div className="ehs-loader-ring-outer" />
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px' }}>
                <GraduationCap size={38} strokeWidth={2.1} color="#e58a6b" />
                <BookOpen size={20} strokeWidth={2.2} color="#ffffff" />
              </div>
            </div>

            <motion.div
              className="ehs-loader-title"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14, ease: EASE_LUXURY }}
            >
              Emerald Heights School
            </motion.div>
            <motion.div
              className="ehs-loader-sub"
              initial={shouldReduceMotion ? false : { opacity: 0, letterSpacing: '3px' }}
              animate={{ opacity: 1, letterSpacing: '1.8px' }}
              transition={{ duration: 0.6, delay: 0.24, ease: EASE_LUXURY }}
            >
              Together We Build Better Tomorrow
            </motion.div>

            <div className="ehs-loader-bar">
              <motion.div
                className="ehs-loader-bar-fill-smooth"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.95, ease: EASE_LUXURY }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

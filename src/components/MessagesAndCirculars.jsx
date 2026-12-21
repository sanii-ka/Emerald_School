import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Newspaper, ArrowRight } from 'lucide-react';
import { leadershipMessages, circularsList } from '../data/siteData';
import { Reveal, StaggerGroup, StaggerItem } from './MotionPrimitives';
import { EASE_LUXURY } from '../utils/motionConstants';
import './MessagesAndCirculars.css';

export default function MessagesAndCirculars() {
  const [msgIndex, setMsgIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [expanded, setExpanded] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const handlePrev = () => {
    setExpanded(false);
    setDirection(-1);
    setMsgIndex((prev) => (prev - 1 + leadershipMessages.length) % leadershipMessages.length);
  };

  const handleNext = () => {
    setExpanded(false);
    setDirection(1);
    setMsgIndex((prev) => (prev + 1) % leadershipMessages.length);
  };

  const currentMessage = leadershipMessages[msgIndex];

  return (
    <section id="circulars" className="green-split-section">
      <div className="container">
        <div className="split-grid">
          <Reveal variant="slideLeft" safe className="message-carousel-box" spatial>
            <motion.button
              type="button"
              className="carousel-arrow-btn prev"
              onClick={handlePrev}
              aria-label="Previous message"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
            >
              «
            </motion.button>

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={msgIndex}
                custom={direction}
                initial={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: direction * 24 }
                }
                animate={{ opacity: 1, x: 0 }}
                exit={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: direction * -24 }
                }
                transition={{ duration: 0.36, ease: EASE_LUXURY }}
              >
                <span className="message-eyebrow">Leadership Desk</span>
                <h3 className="message-role-title">{currentMessage.role}</h3>
                <p className="message-body-text">
                  {expanded
                    ? currentMessage.body
                    : `${currentMessage.body.slice(0, 560)}...`}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="message-carousel-footer">
              <div className="message-dots" aria-hidden="true">
                {leadershipMessages.map((msg, idx) => (
                  <button
                    key={msg.role}
                    type="button"
                    className={`message-dot ${idx === msgIndex ? 'active' : ''}`}
                    onClick={() => {
                      setExpanded(false);
                      setDirection(idx > msgIndex ? 1 : -1);
                      setMsgIndex(idx);
                    }}
                    aria-label={msg.role}
                  />
                ))}
              </div>

              <motion.button
                type="button"
                className="message-read-more-btn"
                onClick={() => setExpanded(!expanded)}
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
              >
                {expanded ? 'Read Less' : 'Read More'}
              </motion.button>
            </div>

            <motion.button
              type="button"
              className="carousel-arrow-btn next"
              onClick={handleNext}
              aria-label="Next message"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
            >
              »
            </motion.button>
          </Reveal>

          <Reveal variant="slideRight" delay={0.08} safe className="circulars-panel" spatial>
            <div className="circulars-panel-header">
              <div className="circulars-header-left">
                <Newspaper size={20} />
                <span>Latest Circulars</span>
              </div>
              <Link to="/leadership-messages" className="view-all-btn ehs-arrow-hover">
                <span>View All</span>
                <ArrowRight size={13} className="ehs-arrow-icon" />
              </Link>
            </div>

            <StaggerGroup className="circulars-scroll-list" stagger={0.07} delay={0.12} safe>
              {circularsList.map((item, index) => (
                <StaggerItem key={index} className="circular-row" y={14}>
                  <div className="circular-date-col">
                    <strong>{item.day}</strong>
                    <span>
                      {item.monthYear.split(' ')[0]}
                      <br />
                      {item.monthYear.split(' ')[1]}
                    </span>
                  </div>
                  <div className="circular-info-col">
                    <h4>{item.title}</h4>
                    <p>{item.excerpt}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

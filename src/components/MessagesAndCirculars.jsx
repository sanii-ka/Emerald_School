import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Newspaper } from 'lucide-react';
import { leadershipMessages, circularsList } from '../data/siteData';
import './MessagesAndCirculars.css';

export default function MessagesAndCirculars() {
  const [msgIndex, setMsgIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);

  const handlePrev = () => {
    setExpanded(false);
    setMsgIndex((prev) => (prev - 1 + leadershipMessages.length) % leadershipMessages.length);
  };

  const handleNext = () => {
    setExpanded(false);
    setMsgIndex((prev) => (prev + 1) % leadershipMessages.length);
  };

  const currentMessage = leadershipMessages[msgIndex];

  return (
    <section id="circulars" className="green-split-section">
      <div className="container">
        <div className="split-grid">
          <div className="message-carousel-box">
            <button
              className="carousel-arrow-btn prev"
              onClick={handlePrev}
              aria-label="Previous message"
            >
              «
            </button>

            <div>
              <span className="message-eyebrow">Leadership Desk</span>
              <h3 className="message-role-title">{currentMessage.role}</h3>
              <p className="message-body-text">
                {expanded
                  ? currentMessage.body
                  : `${currentMessage.body.slice(0, 560)}...`}
              </p>
            </div>

            <button
              className="message-read-more-btn"
              onClick={() => setExpanded(!expanded)}
            >
              {expanded ? 'Read Less' : 'Read More'}
            </button>

            <button
              className="carousel-arrow-btn next"
              onClick={handleNext}
              aria-label="Next message"
            >
              »
            </button>
          </div>

          <div className="circulars-panel">
            <div className="circulars-panel-header">
              <div className="circulars-header-left">
                <Newspaper size={20} />
                <span>Latest Circulars</span>
              </div>
              <Link to="/leadership-messages" className="view-all-btn">
                View All
              </Link>
            </div>

            <div className="circulars-scroll-list">
              {circularsList.map((item, index) => (
                <div key={index} className="circular-row">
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
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
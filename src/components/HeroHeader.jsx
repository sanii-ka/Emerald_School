import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Newspaper } from 'lucide-react';
import { navLinks, heroSlides, tickerNews } from '../data/siteData';
import './HeroHeader.css';

export default function HeroHeader({ onOpenEnquiry }) {
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = heroSlides[slideIndex];

  const getDropdownPath = (label) => {
    switch (label) {
      case 'About Us':
        return '/about-ehs';
      case 'Messages':
        return '/leadership-messages';
      case 'Infrastructure':
        return '/infrastructure';
      case 'CBSE Information':
      case 'CBSE Student Corner':
        return '/cbse-student-corner';
      case 'Admission Procedure':
        return '/admission-procedure';
      case 'Euro Kids':
      case 'Euro-Kids':
      case 'EuroKids':
        return '/euro-kids';
      case 'Pre-Primary':
      case 'Pre-Primary School':
        return '/pre-primary';
      case 'Online Admission Enquiry':
        return '/online-admission-enquiry';
      case 'Academic Planner':
      case 'Academic Calendar':
        return '/academic-calendar';
      case 'Info Corner':
        return '/info-corner';
      case 'School Timings':
      case 'School Timing':
        return '/school-timing';
      case 'Examination Module':
        return '/examination-module';
      case 'Online Fees Pay':
      case 'Online Fees Payment':
        return '/online-fees';
      case 'Academic Awards':
        return '/academic-awards';
      case 'Competition Info':
        return '/competition-info';
      default:
        return null;
    }
  };

  const admissionItems = [
    { label: 'Admission Procedure', path: '/admission-procedure' },
    { label: 'Online Admission Enquiry', path: '/online-admission-enquiry' },
    { label: 'EuroKids', path: '/euro-kids' },
    { label: 'Pre-Primary', path: '/pre-primary' },
  ];

  const educationalInfoItems = [
    { label: 'Academic Planner', path: '/academic-calendar' },
    { label: 'Info Corner', path: '/info-corner' },
    { label: 'School Timings', path: '/school-timing' },
    { label: 'Examination Module', path: '/examination-module' },
    { label: 'Online Fees Pay', path: '/online-fees' },
    { label: 'Academic Awards', path: '/academic-awards' },
    { label: 'Competition Info', path: '/competition-info' },
  ];

  return (
    <section
      id="home"
      className="hero-wrapper"
      style={{ backgroundImage: `url(${currentSlide.image})` }}
    >
      <div className="hero-overlay" />

      <header className="site-header">
        <div className="header-inner">
          <Link to="/" className="logo-lockup">
            <div className="logo-emblem">E</div>
            <div className="logo-text-group">
              <span className="logo-title">EMERALD</span>
              <span className="logo-subtitle">Heights School, Akola</span>
              <span className="logo-tagline">Together we build better tomorrow</span>
            </div>
          </Link>

          <nav className="main-nav">
            {navLinks.map((item) => (
              <div key={item.label} className="nav-item">
                {item.label === 'HOME' ? (
                  <Link to="/">{item.label}</Link>
                ) : item.label === 'ABOUT US' ? (
                  <Link to="/about-ehs">{item.label}</Link>
                ) : item.label === 'ADMISSIONS' ? (
                  <Link to="/admission-procedure">{item.label}</Link>
                ) : item.label === 'EDUCATIONAL INFO' ? (
                  <Link to="/academic-calendar">{item.label}</Link>
                ) : (
                  <a href={item.href}>{item.label}</a>
                )}

                {item.label === 'ADMISSIONS' ? (
                  <div className="dropdown-menu">
                    {admissionItems.map((sub) => (
                      <Link
                        key={sub.label}
                        to={sub.path}
                        style={{ display: 'block', width: '100%' }}
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                ) : item.label === 'EDUCATIONAL INFO' ? (
                  <div className="dropdown-menu">
                    {educationalInfoItems.map((sub) => (
                      <Link
                        key={sub.label}
                        to={sub.path}
                        style={{ display: 'block', width: '100%' }}
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                ) : (
                  item.dropdown && (
                    <div className="dropdown-menu">
                      {item.dropdown.map((sub) => {
                        const path = getDropdownPath(sub);
                        if (path) {
                          return (
                            <Link
                              key={sub}
                              to={path}
                              style={{ display: 'block', width: '100%' }}
                            >
                              {sub}
                            </Link>
                          );
                        }
                        return (
                          <a
                            key={sub}
                            href={item.href}
                            style={{ display: 'block', width: '100%' }}
                          >
                            {sub}
                          </a>
                        );
                      })}
                    </div>
                  )
                )}
              </div>
            ))}
          </nav>
        </div>
      </header>

      <div
        key={slideIndex}
        className="hero-caption-container"
        style={{ animation: 'heroFadeUp 0.7s ease-out both' }}
      >
        <h1 className="hero-main-title">{currentSlide.title}</h1>
        <p className="hero-sub-title">{currentSlide.subtitle}</p>

        <div className="hero-actions">
          <button type="button" className="hero-btn-primary" onClick={onOpenEnquiry}>
            Admission Enquiry
          </button>
          <Link to="/about-ehs" className="hero-btn-secondary">
            Explore Campus
          </Link>
        </div>

        <div className="hero-dots">
          {heroSlides.map((_, idx) => (
            <button
              key={idx}
              type="button"
              className={`hero-dot ${idx === slideIndex ? 'active' : ''}`}
              onClick={() => setSlideIndex(idx)}
              aria-label={`Slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      <div className="latest-news-bar">
        <div className="news-bar-inner">
          <div className="latest-news-badge">
            <Newspaper size={15} />
            <span>LATEST NEWS</span>
          </div>

          <div className="news-items-row">
            {tickerNews.map((news, idx) => (
              <div key={idx} className="news-ticker-item">
                <span className="news-date-pill">
                  {news.day} {news.monthYear}
                </span>
                <span className="news-ticker-text">{news.text}</span>
                <a href="#circulars" className="news-read-more">
                  Read More
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes heroFadeUp {
          from {
            opacity: 0;
            transform: translateY(18px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}
import { Link } from 'react-router-dom';
import { Bot, BookOpen, Trophy, Calculator } from 'lucide-react';
import { whyChooseFeatures } from '../data/siteData';
import './WhyChooseAndVideo.css';

const iconMap = {
  robotics: Bot,
  remedial: BookOpen,
  sports: Trophy,
  abacus: Calculator,
};

export default function WhyChooseAndVideo() {
  return (
    <>
      <section id="why-choose" className="why-choose-section">
        <div className="container">
          <div className="why-header">
            <span className="section-eyebrow">Holistic Excellence</span>
            <h2 className="why-title">Why Choose Us</h2>
            <p className="why-subtitle">WE BUILD BETTER TOMORROW</p>
          </div>

          <div className="why-grid">
            {whyChooseFeatures.map((feat) => {
              const IconComponent = iconMap[feat.iconType] || Bot;
              return (
                <div
                  key={feat.title}
                  className="feature-card"
                  style={{ backgroundImage: `url(${feat.bgImage})` }}
                >
                  <div
                    className={`feature-card-overlay ${
                      feat.theme === 'green' ? 'green-tint' : 'slate-tint'
                    }`}
                  />
                  <div className="feature-card-content">
                    <div>
                      <div className="feature-icon-circle" style={{ margin: '0 auto 18px auto' }}>
                        <IconComponent size={32} strokeWidth={2} />
                      </div>
                      <h3>{feat.title}</h3>
                      <p>{feat.description}</p>
                    </div>
                    <Link to="/infrastructure" className="feature-read-more">
                      Read More
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="video-showcase-section">
        <div className="container">
          <div className="video-header">
            <span className="section-eyebrow">Campus Highlights</span>
            <h2>School Bulletin &amp; Activities</h2>
          </div>
          <div className="video-frame-wrapper">
            <iframe
              src="https://www.youtube.com/embed/6a8Q55t297o"
              title="Emerald Heights School Akola Bulletin"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </>
  );
}
import { Link } from 'react-router-dom';
import { Bot, BookOpen, Trophy, Calculator, ArrowRight } from 'lucide-react';
import { whyChooseFeatures } from '../data/siteData';
import {
  Reveal,
  TextReveal,
  StaggerGroup,
  StaggerItem,
  ImageReveal,
  AnimatedDivider,
} from './MotionPrimitives';
import './WhyChooseAndVideo.css';

const iconMap = {
  robotics: Bot,
  remedial: BookOpen,
  sports: Trophy,
  abacus: Calculator,
};

function resolveIcon(feat) {
  if (feat.iconType && iconMap[feat.iconType]) return iconMap[feat.iconType];
  const lower = (feat.title || '').toLowerCase();
  if (lower.includes('remedial')) return BookOpen;
  if (lower.includes('sport')) return Trophy;
  if (lower.includes('abacus')) return Calculator;
  return Bot;
}

export default function WhyChooseAndVideo() {
  return (
    <>
      <section id="why-choose" className="why-choose-section">
        <div className="container">
          <div className="why-header">
            <Reveal variant="fadeUp">
              <span className="section-eyebrow">Holistic Excellence</span>
            </Reveal>
            <TextReveal text="Why Choose Us" as="h2" className="why-title" delay={0.05} />
            <Reveal variant="fadeUp" delay={0.14}>
              <p className="why-subtitle">WE BUILD BETTER TOMORROW</p>
            </Reveal>
            <AnimatedDivider delay={0.22} />
          </div>

          <StaggerGroup className="why-grid" stagger={0.1} delay={0.06} safe>
            {whyChooseFeatures.map((feat) => {
              const IconComponent = resolveIcon(feat);
              const bgImage = feat.bgImage || feat.image;

              return (
                <StaggerItem key={feat.title} className="feature-card" spatial>
                  {bgImage && (
                    <div
                      className="feature-card-bg"
                      style={{ backgroundImage: `url(${bgImage})` }}
                      aria-hidden="true"
                    />
                  )}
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
                    <Link
                      to="/infrastructure"
                      className="feature-read-more ehs-sheen-btn ehs-arrow-hover"
                    >
                      <span>Read More</span>
                      <ArrowRight size={14} className="ehs-arrow-icon" />
                    </Link>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      <section className="video-showcase-section">
        <div className="container">
          <div className="video-header">
            <Reveal variant="fadeUp">
              <span className="section-eyebrow">Campus Highlights</span>
            </Reveal>
            <TextReveal text="School Bulletin & Activities" as="h2" delay={0.06} />
            <AnimatedDivider delay={0.18} />
          </div>

          <ImageReveal direction="center" delay={0.12} className="video-frame-wrapper">
            <iframe
              src="https://www.youtube.com/embed/6a8Q55t297o"
              title="Emerald Heights School Akola Bulletin"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </ImageReveal>
        </div>
      </section>
    </>
  );
}

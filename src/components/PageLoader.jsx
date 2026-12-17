import { useEffect, useState } from 'react';
import { GraduationCap, BookOpen } from 'lucide-react';

export default function PageLoader() {
  const [fading, setFading] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFading(true), 950);
    const removeTimer = setTimeout(() => setRemoved(true), 1400);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (removed) return null;

  return (
    <div
      className={`ehs-loader-overlay ${fading ? 'fade-out' : ''}`}
      role="status"
      aria-label="Loading Emerald Heights School"
    >
      <div className="ehs-loader-emblem">
        <div className="ehs-loader-ring" />
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px' }}>
          <GraduationCap size={38} strokeWidth={2.1} color="#e58a6b" />
          <BookOpen size={20} strokeWidth={2.2} color="#ffffff" />
        </div>
      </div>

      <div className="ehs-loader-title">Emerald Heights School</div>
      <div className="ehs-loader-sub">Together We Build Better Tomorrow</div>

      <div className="ehs-loader-bar">
        <div className="ehs-loader-bar-fill" />
      </div>
    </div>
  );
}
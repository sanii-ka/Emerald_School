import { Suspense, useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'framer-motion';

import {
  EASE_LUXURY,
  VIEWPORT_DEFAULT,
  VIEWPORT_SAFE,
} from '../utils/motionConstants';

/* =========================================================
   1. Top Reading Scroll Progress Bar
   ========================================================= */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="ehs-scroll-progress"
      style={{ scaleX }}
    />
  );
}

/* =========================================================
   2. Smooth Page Transition Wrapper
   ========================================================= */
export function PageTransition({ children }) {
  const shouldReduceMotion = useReducedMotion();
  const content = (
    <Suspense
      fallback={
        <div className="ehs-route-loading" role="status">
          <span aria-hidden="true" />
          Loading page
        </div>
      }
    >
      {children}
    </Suspense>
  );

  if (shouldReduceMotion) {
    return <div className="ehs-page-transition">{content}</div>;
  }

  return (
    <motion.div
      className="ehs-page-transition"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.32, ease: EASE_LUXURY }}
    >
      {content}
    </motion.div>
  );
}

/* =========================================================
   3. Versatile Scroll-Triggered Reveal
   ========================================================= */
const revealOffsets = {
  fadeUp: { y: 26, x: 0, scale: 1 },
  fadeDown: { y: -22, x: 0, scale: 1 },
  slideLeft: { x: -32, y: 0, scale: 1 },
  slideRight: { x: 32, y: 0, scale: 1 },
  scaleIn: { x: 0, y: 14, scale: 0.96 },
  fade: { x: 0, y: 0, scale: 1 },
};

export function Reveal({
  children,
  variant = 'fadeUp',
  delay = 0,
  duration = 0.65,
  className = '',
  style,
  safe = false,
  immediate = false,
  as = 'div',
  spatial = false,
  ...rest
}) {
  const shouldReduceMotion = useReducedMotion();
  const offset = revealOffsets[variant] || revealOffsets.fadeUp;
  const MotionTag = motion[as] || motion.div;
  const revealStyle = spatial
    ? { ...style, transformPerspective: 1200, transformStyle: 'preserve-3d' }
    : style;
  const hoverProps = spatial
    ? {
        whileHover: {
          y: -4,
          rotateX: -0.6,
          rotateY: 0.6,
          transition: { duration: 0.3, ease: EASE_LUXURY },
        },
      }
    : {};

  if (shouldReduceMotion) {
    const Tag = as;
    return (
      <Tag className={className} style={revealStyle} {...rest}>
        {children}
      </Tag>
    );
  }

  const initial = {
    opacity: 0,
    x: offset.x,
    y: offset.y,
    scale: offset.scale,
    rotateX: spatial ? 2.4 : 0,
    rotateY: spatial ? -1 : 0,
  };
  const target = {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    rotateX: 0,
    rotateY: 0,
  };

  if (immediate) {
    return (
      <MotionTag
        className={className}
        style={revealStyle}
        initial={initial}
        animate={target}
        transition={{ duration, delay, ease: EASE_LUXURY }}
        {...hoverProps}
        {...rest}
      >
        {children}
      </MotionTag>
    );
  }

  return (
    <MotionTag
      className={className}
      style={revealStyle}
      initial={initial}
      whileInView={target}
      viewport={safe ? VIEWPORT_SAFE : VIEWPORT_DEFAULT}
      transition={{ duration, delay, ease: EASE_LUXURY }}
      {...hoverProps}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}

/* =========================================================
   4. Word-by-Word / Masked Typography Reveal
   ========================================================= */
export function TextReveal({
  text,
  as = 'h2',
  className = '',
  style,
  delay = 0,
  stagger = 0.045,
  duration = 0.6,
  immediate = false,
}) {
  const shouldReduceMotion = useReducedMotion();
  const Tag = as;

  if (shouldReduceMotion || typeof text !== 'string') {
    return (
      <Tag className={className} style={style}>
        {text}
      </Tag>
    );
  }

  const words = text.split(' ');
  const MotionTag = motion[as] || motion.div;

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
  };

  const wordVariants = {
    hidden: {
      y: '110%',
      opacity: 0,
    },
    visible: {
      y: '0%',
      opacity: 1,
      transition: {
        duration,
        ease: EASE_LUXURY,
      },
    },
  };

  return (
    <MotionTag
      className={`ehs-text-reveal ${className}`}
      style={style}
      variants={containerVariants}
      initial="hidden"
      {...(immediate
        ? { animate: 'visible' }
        : { whileInView: 'visible', viewport: VIEWPORT_DEFAULT })}
    >
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="ehs-word-mask">
          <motion.span className="ehs-word-inner" variants={wordVariants}>
            {word}
          </motion.span>
          {idx < words.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </MotionTag>
  );
}

/* =========================================================
   5. Stagger Container & Child Item
   ========================================================= */
export function StaggerGroup({
  children,
  className = '',
  style,
  stagger = 0.08,
  delay = 0.05,
  safe = false,
  immediate = false,
  as = 'div',
}) {
  const shouldReduceMotion = useReducedMotion();
  const Tag = as;
  const MotionTag = motion[as] || motion.div;

  if (shouldReduceMotion) {
    return (
      <Tag className={className} style={style}>
        {children}
      </Tag>
    );
  }

  const variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
  };

  return (
    <MotionTag
      className={className}
      style={style}
      variants={variants}
      initial="hidden"
      {...(immediate
        ? { animate: 'visible' }
        : { whileInView: 'visible', viewport: safe ? VIEWPORT_SAFE : VIEWPORT_DEFAULT })}
    >
      {children}
    </MotionTag>
  );
}

export function StaggerItem({
  children,
  className = '',
  style,
  y = 22,
  scale = 0.98,
  duration = 0.58,
  spatial = false,
  as = 'div',
  onClick,
  role,
  tabIndex,
  onKeyDown,
}) {
  const shouldReduceMotion = useReducedMotion();
  const Tag = as;
  const MotionTag = motion[as] || motion.div;
  const itemStyle = spatial
    ? { ...style, transformPerspective: 1000, transformStyle: 'preserve-3d' }
    : style;

  if (shouldReduceMotion) {
    return (
      <Tag
        className={className}
        style={itemStyle}
        onClick={onClick}
        role={role}
        tabIndex={tabIndex}
        onKeyDown={onKeyDown}
      >
        {children}
      </Tag>
    );
  }

  const variants = {
    hidden: {
      opacity: 0,
      y,
      scale,
      rotateX: spatial ? 3 : 0,
      rotateY: spatial ? -1.5 : 0,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      rotateX: 0,
      rotateY: 0,
      transition: { duration, ease: EASE_LUXURY },
    },
  };

  return (
    <MotionTag
      className={className}
      style={itemStyle}
      variants={variants}
      whileHover={
        spatial
          ? {
              y: -5,
              rotateX: -0.8,
              rotateY: 0.8,
              transition: { duration: 0.28, ease: EASE_LUXURY },
            }
          : undefined
      }
      onClick={onClick}
      role={role}
      tabIndex={tabIndex}
      onKeyDown={onKeyDown}
    >
      {children}
    </MotionTag>
  );
}

/* =========================================================
   6. Architectural Image Reveal (Clip Mask + Subtle Zoom Settle)
   ========================================================= */
export function ImageReveal({
  children,
  className = '',
  style,
  delay = 0,
  direction = 'bottom',
  immediate = false,
}) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <div className={className} style={style}>
        {children}
      </div>
    );
  }

  const clipInitial =
    direction === 'left'
      ? 'inset(0 100% 0 0)'
      : direction === 'center'
        ? 'inset(8% 8% 8% 8%)'
        : 'inset(100% 0 0 0)';

  const motionProps = immediate
    ? {
        initial: { clipPath: clipInitial, opacity: 0.4, scale: 1.05 },
        animate: { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, scale: 1 },
      }
    : {
        initial: { clipPath: clipInitial, opacity: 0.4, scale: 1.05 },
        whileInView: { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, scale: 1 },
        viewport: VIEWPORT_DEFAULT,
      };

  return (
    <motion.div
      className={`ehs-image-reveal ${className}`}
      style={style}
      {...motionProps}
      transition={{ duration: 0.85, delay, ease: EASE_LUXURY }}
    >
      {children}
    </motion.div>
  );
}

/* =========================================================
   7. Animated Divider / Accent Hairline
   ========================================================= */
export function AnimatedDivider({
  className = '',
  style,
  delay = 0.15,
  color = 'var(--ehs-gold)',
  width = '64px',
  centered = true,
}) {
  const shouldReduceMotion = useReducedMotion();

  const baseStyle = {
    width,
    height: '2px',
    background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
    margin: centered ? '14px auto 0' : '14px 0 0',
    borderRadius: '999px',
    transformOrigin: centered ? 'center' : 'left',
    ...style,
  };

  if (shouldReduceMotion) {
    return <div className={className} style={baseStyle} aria-hidden="true" />;
  }

  return (
    <motion.div
      aria-hidden="true"
      className={className}
      style={baseStyle}
      initial={{ scaleX: 0, opacity: 0 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={VIEWPORT_DEFAULT}
      transition={{ duration: 0.75, delay, ease: EASE_LUXURY }}
    />
  );
}

/* =========================================================
   8. Smooth Animated Counter
   ========================================================= */
export function AnimatedCounter({
  to,
  from = 0,
  duration = 1.4,
  suffix = '',
  prefix = '',
  className = '',
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const shouldReduceMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(shouldReduceMotion ? to : from);

  useEffect(() => {
    if (shouldReduceMotion || !inView) return;

    let frameId;
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = Math.min((now - startTime) / (duration * 1000), 1);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - elapsed, 3);
      const current = Math.round(from + (to - from) * eased);
      setDisplayValue(current);
      if (elapsed < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, from, to, duration, shouldReduceMotion]);

  const renderedValue = shouldReduceMotion ? to : displayValue;

  return (
    <span ref={ref} className={className}>
      {prefix}
      {renderedValue}
      {suffix}
    </span>
  );
}

/* =========================================================
   9. Parallax Scroll Section Wrapper
   ========================================================= */
export function ParallaxLayer({ children, offset = 40, className = '', style }) {
  const ref = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  if (shouldReduceMotion) {
    return (
      <div ref={ref} className={className} style={style}>
        {children}
      </div>
    );
  }

  return (
    <div ref={ref} className={className} style={{ ...style, overflow: 'hidden' }}>
      <motion.div style={{ y, height: '100%', width: '100%' }}>{children}</motion.div>
    </div>
  );
}

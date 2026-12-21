import { useEffect, useRef } from 'react';

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

function parseHexColor(value) {
  const hex = value.replace('#', '');
  const expanded = hex.length === 3 ? hex.split('').map((part) => part + part).join('') : hex;
  const parsed = Number.parseInt(expanded, 16);
  if (!Number.isFinite(parsed)) return [138, 155, 145];
  return [(parsed >> 16) & 255, (parsed >> 8) & 255, parsed & 255];
}

export default function DotGrid({
  baseColor = '#8a9b91',
  activeColor = '#d97757',
  shape = 'circle',
  dotSize = 3,
  gap = 21,
  proximity = 120,
  strength = 0.8,
  bounce = 0.35,
  tension = 0.4,
  returnDuration = 0.8,
  shockRadius = 260,
  shockStrength = 3,
  swell = 0.55,
  stretch = 0.35,
  glow = 0.2,
  fade = 0,
  intro = true,
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = canvas?.parentElement;
    const context = canvas?.getContext('2d', { alpha: true });
    if (!canvas || !container || !context) return undefined;

    const settings = {
      baseColor,
      activeColor,
      shape,
      dotSize,
      gap,
      proximity,
      strength,
      bounce,
      tension,
      returnDuration,
      shockRadius,
      shockStrength,
      swell,
      stretch,
      glow,
      fade,
      intro,
    };
    const state = {
      width: 0,
      height: 0,
      ratio: 1,
      pointerX: 0,
      pointerY: 0,
      targetX: 0,
      targetY: 0,
      targetActive: false,
      hover: 0,
      shock: null,
      startTime: 0,
      introStarted: false,
    };
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionPreference.matches;
    let frameId = 0;
    let lastFrame = 0;
    let visible = true;

    const schedule = () => {
      if (!frameId && visible && !document.hidden) {
        frameId = requestAnimationFrame(draw);
      }
    };

    const draw = (now) => {
      frameId = 0;
      if (!visible || document.hidden) return;

      const delta = lastFrame ? clamp((now - lastFrame) / 1000, 0.001, 0.05) : 1 / 60;
      lastFrame = now;
      const pointerEase = 1 - Math.exp(-delta * (4 + settings.tension * 18));
      const returnEase = 1 - Math.exp(-delta / Math.max(0.12, settings.returnDuration));
      state.pointerX += (state.targetX - state.pointerX) * pointerEase;
      state.pointerY += (state.targetY - state.pointerY) * pointerEase;
      state.hover += ((state.targetActive ? 1 : 0) - state.hover) * returnEase;

      const base = parseHexColor(settings.baseColor);
      const active = parseHexColor(settings.activeColor);
      const spacing = Math.max(settings.dotSize * 2, settings.dotSize + settings.gap);
      const columns = Math.ceil(state.width / spacing);
      const rows = Math.ceil(state.height / spacing);
      const offsetX = (state.width - (columns - 1) * spacing) / 2;
      const offsetY = (state.height - (rows - 1) * spacing) / 2;
      const centerX = state.width / 2;
      const centerY = state.height / 2;
      const focalLength = Math.max(state.height * 1.35, state.width * 0.75);
      const pointerTilt = state.hover;
      const yaw = (state.pointerX / state.width - 0.5) * 0.12 * pointerTilt;
      const pitch = 0.22 + (state.pointerY / state.height - 0.5) * 0.06 * pointerTilt;
      const cosYaw = Math.cos(yaw);
      const sinYaw = Math.sin(yaw);
      const cosPitch = Math.cos(pitch);
      const sinPitch = Math.sin(pitch);
      const introProgress =
        !settings.intro || reducedMotion
          ? 1
          : state.introStarted
            ? clamp((now - state.startTime) / 1100, 0, 1)
            : 0;
      const shockProgress = state.shock
        ? clamp((now - state.shock.time) / (settings.returnDuration * 1000), 0, 1)
        : 1;
      const shockFront = shockProgress * settings.shockRadius;

      context.setTransform(state.ratio, 0, 0, state.ratio, 0, 0);
      context.clearRect(0, 0, state.width, state.height);

      for (let row = 0; row < rows; row += 1) {
        const rowReveal = clamp((introProgress * (rows + 5) - row) / 5, 0, 1);
        if (rowReveal === 0) continue;

        for (let column = 0; column < columns; column += 1) {
          const x = offsetX + column * spacing;
          const y = offsetY + row * spacing;
          const dx = x - state.pointerX;
          const dy = y - state.pointerY;
          const distance = Math.hypot(dx, dy);
          const hoverStrength =
            !reducedMotion && state.hover > 0.01
              ? clamp(1 - distance / settings.proximity, 0, 1) *
                settings.strength *
                state.hover
              : 0;
          const shockDistance = state.shock
            ? Math.hypot(x - state.shock.x, y - state.shock.y)
            : Number.POSITIVE_INFINITY;
          const shockWidth = Math.max(14, settings.shockRadius * 0.12);
          const shockStrength =
            !reducedMotion && state.shock && shockProgress < 1
              ? clamp(1 - Math.abs(shockDistance - shockFront) / shockWidth, 0, 1) *
                (1 - shockProgress) *
                (settings.shockStrength / 5)
              : 0;
          const influence = clamp(Math.max(hoverStrength, shockStrength), 0, 1);
          const depth = hoverStrength * 34 + shockStrength * 20;
          const localX = x - centerX;
          const localY = y - centerY;
          const rotatedX = localX * cosYaw + depth * sinYaw;
          const rotatedY = localY * cosPitch - depth * sinPitch;
          const rotatedZ = -localX * sinYaw + localY * sinPitch + depth * cosYaw;
          const perspective = clamp(
            focalLength / Math.max(focalLength * 0.58, focalLength - rotatedZ),
            0.72,
            1.32
          );
          const projectedX = centerX + rotatedX * perspective;
          const projectedY = centerY + rotatedY * perspective;
          const color = base.map((channel, index) =>
            Math.round(channel + (active[index] - channel) * influence)
          );
          const radius =
            (settings.dotSize / 2) *
            perspective *
            (1 + settings.swell * influence + settings.bounce * influence * (1 - influence));
          const edgeFade = settings.fade
            ? clamp(
                Math.min(projectedX, projectedY, state.width - projectedX, state.height - projectedY) /
                  settings.fade,
                0,
                1
              )
            : 1;

          context.globalAlpha = rowReveal * edgeFade * (0.56 + influence * 0.35);
          context.fillStyle = `rgb(${color[0]}, ${color[1]}, ${color[2]})`;
          context.shadowColor = context.fillStyle;
          context.shadowBlur = influence ? settings.glow * 12 * influence : 0;

          if (settings.shape === 'square') {
            const width = radius * 2 * (1 + settings.stretch * influence);
            context.fillRect(projectedX - width / 2, projectedY - radius, width, radius * 2);
          } else {
            context.beginPath();
            context.ellipse(
              projectedX,
              projectedY,
              radius * (1 + settings.stretch * influence),
              radius,
              0,
              0,
              Math.PI * 2
            );
            context.fill();
          }
        }
      }

      context.globalAlpha = 1;
      context.shadowBlur = 0;

      const pointerMoving =
        Math.abs(state.targetX - state.pointerX) > 0.2 ||
        Math.abs(state.targetY - state.pointerY) > 0.2;
      const hoverReturning = Math.abs((state.targetActive ? 1 : 0) - state.hover) > 0.01;
      const introRunning = settings.intro && !reducedMotion && introProgress < 1;
      const shockRunning = state.shock && !reducedMotion && shockProgress < 1;

      if (pointerMoving || hoverReturning || introRunning || shockRunning) schedule();
      else lastFrame = 0;
    };

    const resize = () => {
      const bounds = container.getBoundingClientRect();
      state.width = Math.max(1, bounds.width);
      state.height = Math.max(1, bounds.height);
      state.ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(state.width * state.ratio);
      canvas.height = Math.round(state.height * state.ratio);
      schedule();
    };

    const updatePointer = (event) => {
      const bounds = container.getBoundingClientRect();
      const x = event.clientX - bounds.left;
      const y = event.clientY - bounds.top;
      const inside = x >= 0 && y >= 0 && x <= bounds.width && y <= bounds.height;
      if (inside) {
        state.targetX = x;
        state.targetY = y;
      }
      state.targetActive = inside && !reducedMotion;
      schedule();
    };

    const createShock = (event) => {
      if (reducedMotion) return;
      const bounds = container.getBoundingClientRect();
      const x = event.clientX - bounds.left;
      const y = event.clientY - bounds.top;
      if (x >= 0 && y >= 0 && x <= bounds.width && y <= bounds.height) {
        state.shock = { x, y, time: performance.now() };
        schedule();
      }
    };

    const updateMotionPreference = (event) => {
      reducedMotion = event.matches;
      if (reducedMotion) {
        state.targetActive = false;
        state.shock = null;
      }
      schedule();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    const intersectionObserver = new IntersectionObserver((entries) => {
      visible = entries.some((entry) => entry.isIntersecting);
      if (visible) {
        if (!state.introStarted) {
          state.startTime = performance.now();
          state.introStarted = true;
        }
        schedule();
      }
      else {
        cancelAnimationFrame(frameId);
        frameId = 0;
      }
    });
    intersectionObserver.observe(container);
    window.addEventListener('pointermove', updatePointer, { passive: true });
    window.addEventListener('pointerdown', createShock, { passive: true });
    document.addEventListener('visibilitychange', schedule);
    motionPreference.addEventListener('change', updateMotionPreference);
    resize();

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener('pointermove', updatePointer);
      window.removeEventListener('pointerdown', createShock);
      document.removeEventListener('visibilitychange', schedule);
      motionPreference.removeEventListener('change', updateMotionPreference);
    };
  }, [
    activeColor,
    baseColor,
    bounce,
    dotSize,
    fade,
    gap,
    glow,
    intro,
    proximity,
    returnDuration,
    shape,
    shockRadius,
    shockStrength,
    strength,
    stretch,
    swell,
    tension,
  ]);

  return <canvas ref={canvasRef} className="dot-grid-canvas" aria-hidden="true" />;
}

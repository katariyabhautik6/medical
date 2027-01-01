import React, { useEffect, useRef } from 'react';

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function renderWheelAndImaxFx(ctx, W, H, angle, pop, speedBoost, timeSec) {
  ctx.clearRect(0, 0, W, H);
  const isCruising = pop > 0.03;
  const motion = clamp((isCruising ? 0.68 : 0.08) + speedBoost * 1.3, 0, 1.8);
  const breathe = 0.5 + 0.5 * Math.sin(timeSec * 3.1);

  const wheels = [
    { cx: W * 0.336, cy: H * 0.840, tireR: W * 0.088, rimR: W * 0.056, tilt: -0.18, sx: 0.78 },
    { cx: W * 0.831, cy: H * 0.857, tireR: W * 0.104, rimR: W * 0.068, tilt: -0.14, sx: 0.80 }
  ];

  wheels.forEach((wh) => {
    ctx.save();
    ctx.translate(wh.cx, wh.cy);
    ctx.rotate(wh.tilt);
    ctx.scale(wh.sx, 1);

    ctx.fillStyle = `rgba(15, 23, 42, ${isCruising ? 0.42 : 0.24})`;
    ctx.beginPath();
    ctx.arc(0, 0, wh.rimR * 1.02, 0, Math.PI * 2);
    ctx.fill();

    const treadCount = 8;
    for (let tIdx = 0; tIdx < treadCount; tIdx++) {
      const ta = angle + (tIdx * Math.PI * 2) / treadCount;
      const treadAlpha = isCruising ? (tIdx % 2 === 0 ? 0.68 : 0.36) : 0.22;
      ctx.strokeStyle = `rgba(226, 232, 240, ${treadAlpha})`;
      ctx.lineWidth = isCruising ? 2.1 : 1.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(0, 0, wh.tireR * 0.90, ta, ta + 0.26);
      ctx.stroke();
    }

    for (let i = 0; i < 5; i++) {
      const a = angle + (i * Math.PI * 2) / 5;
      const sx = Math.cos(a) * wh.rimR * 0.94;
      const sy = Math.sin(a) * wh.rimR * 0.94;

      ctx.strokeStyle = 'rgba(15, 23, 42, 0.72)';
      ctx.lineWidth = 2.6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(sx, sy);
      ctx.stroke();

      ctx.strokeStyle = `rgba(255, 255, 255, ${isCruising ? 0.92 : 0.75})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * 2.2, Math.sin(a) * 2.2);
      ctx.lineTo(sx, sy);
      ctx.stroke();
    }

    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(0, 0, 3.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f97316';
    ctx.beginPath();
    ctx.arc(0, 0, 1.8, 0, Math.PI * 2);
    ctx.fill();

    if (motion > 0.25) {
      const ringAlpha = clamp(motion * 0.34, 0, 0.58);
      ctx.strokeStyle = `rgba(255, 255, 255, ${ringAlpha})`;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(0, 0, wh.rimR * 1.05, angle, angle + Math.PI * 0.65);
      ctx.stroke();
    }
    ctx.restore();
  });

  if (isCruising) {
    for (let rIdx = 0; rIdx < 3; rIdx++) {
      const rxShift = (angle * 9 + rIdx * 24) % 44;
      const rx = W * 0.88 - rxShift * 1.5;
      const ry = H * (0.955 + rIdx * 0.015);
      ctx.strokeStyle = `rgba(16, 132, 126, ${0.42 - rIdx * 0.1})`;
      ctx.lineWidth = 1.8;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx - 14, ry);
      ctx.stroke();
    }
  }

  const hlX = W * 0.73;
  const hlY = H * 0.438;
  const beamRadius = W * (0.12 + pop * 0.14 + breathe * 0.025);
  const hlGrad = ctx.createRadialGradient(hlX, hlY, 1.5, hlX, hlY, beamRadius);
  hlGrad.addColorStop(0, `rgba(254, 249, 195, ${0.42 + breathe * 0.2 + pop * 0.24})`);
  hlGrad.addColorStop(0.45, `rgba(250, 204, 21, ${0.14 + pop * 0.18})`);
  hlGrad.addColorStop(1, 'rgba(250, 204, 21, 0)');
  ctx.fillStyle = hlGrad;
  ctx.beginPath();
  ctx.arc(hlX, hlY, beamRadius, 0, Math.PI * 2);
  ctx.fill();

  if (pop > 0.04) {
    const coneGrad = ctx.createLinearGradient(hlX, hlY, hlX + W * 0.30, hlY + H * 0.12);
    coneGrad.addColorStop(0, `rgba(254, 240, 138, ${0.24 + pop * 0.22})`);
    coneGrad.addColorStop(1, 'rgba(254, 240, 138, 0)');
    ctx.fillStyle = coneGrad;
    ctx.beginPath();
    ctx.moveTo(hlX, hlY - 3);
    ctx.lineTo(hlX + W * 0.30, hlY + H * 0.03);
    ctx.lineTo(hlX + W * 0.25, hlY + H * 0.20);
    ctx.lineTo(hlX, hlY + 4);
    ctx.closePath();
    ctx.fill();
  }

  const isBraking = pop > 0.82 && motion < 0.15;
  const tailGlowAlpha = isBraking ? 0.55 + breathe * 0.25 : 0.22 + breathe * 0.12;
  const tlX = W * 0.198;
  const tlY = H * 0.732;
  const tlGrad = ctx.createRadialGradient(tlX, tlY, 1, tlX, tlY, W * (isBraking ? 0.095 : 0.06));
  tlGrad.addColorStop(0, `rgba(239, 68, 68, ${tailGlowAlpha})`);
  tlGrad.addColorStop(1, 'rgba(239, 68, 68, 0)');
  ctx.fillStyle = tlGrad;
  ctx.beginPath();
  ctx.arc(tlX, tlY, W * (isBraking ? 0.095 : 0.06), 0, Math.PI * 2);
  ctx.fill();

  for (let pIdx = 0; pIdx < 2; pIdx++) {
    const cycle = (timeSec * 0.95 + pIdx * 0.5) % 1;
    const exX = W * 0.21 - cycle * W * 0.10;
    const exY = H * 0.86 - cycle * H * 0.05;
    const exR = 2.2 + cycle * 4.5;
    ctx.fillStyle = `rgba(148, 163, 184, ${(1 - cycle) * 0.24})`;
    ctx.beginPath();
    ctx.arc(exX, exY, exR, 0, Math.PI * 2);
    ctx.fill();
  }

  if (motion > 0.08) {
    const trails = [
      { x: W * 0.04, y: H * 0.42, len: 16 },
      { x: W * 0.02, y: H * 0.56, len: 22 },
      { x: W * 0.10, y: H * 0.78, len: 18 }
    ];
    ctx.strokeStyle = `rgba(16, 132, 126, ${clamp(motion * 0.48, 0, 0.52)})`;
    ctx.lineWidth = 1.7;
    ctx.lineCap = 'round';
    trails.forEach((tr, idx) => {
      const shift = (angle * 5 + idx * 10) % 12;
      ctx.beginPath();
      ctx.moveTo(tr.x + shift * 0.4, tr.y - shift * 0.15);
      ctx.lineTo(tr.x + shift * 0.4 - tr.len * motion * 0.7, tr.y - shift * 0.15 - tr.len * 0.3 * motion * 0.7);
      ctx.stroke();
    });
  }
}

export default function Hero3DVisual({ onNavigate }) {
  const rightWrapRef = useRef(null);
  const rigRef = useRef(null);
  const wheelCanvasRef = useRef(null);

  useEffect(() => {
    const rig = rigRef.current;
    const wheelCanvas = wheelCanvasRef.current;
    const rightWrap = rightWrapRef.current;
    if (!rig || !wheelCanvas) return;

    const ctx = wheelCanvas.getContext && wheelCanvas.getContext('2d');
    const reduceMotion = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let lastScrollY = window.scrollY || window.pageYOffset || 0;
    let targetPop = 0;
    let currentPop = 0;
    let scrollVelocity = 0;
    let wheelAngle = 0;
    let lastTs = 0;
    let rafId = null;
    let isHeroVisible = true;
    let cachedW = 137;
    let cachedH = 156;
    let cachedMaxStopDown = 178;
    let cachedVw = window.innerWidth || 1280;

    function measureLayout() {
      cachedVw = window.innerWidth || 1280;
      const rect = rig.getBoundingClientRect();
      cachedW = Math.max(96, Math.round(rect.width || (cachedVw < 820 ? 112 : 137)));
      cachedH = Math.max(108, Math.round(rect.height || (cachedVw < 820 ? 126 : 156)));
      if (ctx) {
        const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
        const tw = Math.round(cachedW * dpr);
        const th = Math.round(cachedH * dpr);
        if (wheelCanvas.width !== tw || wheelCanvas.height !== th) {
          wheelCanvas.width = tw;
          wheelCanvas.height = th;
        }
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      const offeringsEl = document.querySelector('.offerings-grid');
      if (rightWrap && offeringsEl) {
        const rr = rightWrap.getBoundingClientRect();
        const or = offeringsEl.getBoundingClientRect();
        const gapToCardsTop = or.top - rr.bottom;
        if (Number.isFinite(gapToCardsTop)) {
          cachedMaxStopDown = cachedVw < 820
            ? clamp(gapToCardsTop - 16, 48, 125)
            : clamp(gapToCardsTop - 26, 65, 220);
        }
      }
    }

    function startLoop() {
      if (!rafId && isHeroVisible) {
        lastTs = 0;
        rafId = window.requestAnimationFrame(frame);
      }
    }

    function stopLoop() {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    function syncFromScroll() {
      const sy = window.scrollY || window.pageYOffset || 0;
      const delta = Math.abs(sy - lastScrollY);
      lastScrollY = sy;
      if (sy <= 265) {
        scrollVelocity = clamp(scrollVelocity + delta * 0.045, 0, 2.4);
      }
      targetPop = clamp(sy / 250, 0, 1);
      if (isHeroVisible) startLoop();
    }

    function applyImaxRideTransform(pop, t, speedBoost) {
      if (reduceMotion) return;
      const rideP = clamp(pop, 0, 1);
      const idleFloat = Math.sin(t * 2.6) * 2.6;
      const engineHum = Math.sin(t * 22) * (0.35 + speedBoost * 0.55);

      if (rideP <= 0.004) {
        rig.style.transform = `translate3d(0px, ${idleFloat}px, 0px)`;
        if (rightWrap && rightWrap.style.pointerEvents) rightWrap.style.pointerEvents = '';
        return;
      }

      const isMobile = cachedVw < 820;
      const stopLeftPx = isMobile
        ? Math.sin(rideP * Math.PI) * Math.min(cachedVw * 0.16, 56)
        : -rideP * Math.min(cachedVw * 0.16, 175);
      const stopDownPx = isMobile ? rideP * 14 : rideP * cachedMaxStopDown;
      const popZ = rideP * (isMobile ? 96 : 165);
      const popScale = 1 + rideP * (isMobile ? 0.18 : 0.34);
      const leanDeg = (isMobile ? 1 : -1) * rideP * 3.5 + Math.sin(t * 2.2) * 0.8;

      rig.style.transform = `translate3d(${stopLeftPx}px, ${stopDownPx + idleFloat + engineHum}px, ${popZ}px) scale(${popScale}) rotate(${leanDeg}deg)`;
      if (rightWrap) {
        const nextPE = rideP > 0.08 ? 'none' : '';
        if (rightWrap.style.pointerEvents !== nextPE) rightWrap.style.pointerEvents = nextPE;
      }
    }

    function frame(ts) {
      rafId = null;
      if (!isHeroVisible) return;
      if (!lastTs) lastTs = ts;
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;

      currentPop += (targetPop - currentPop) * 0.14;
      if (Math.abs(targetPop - currentPop) < 0.001) currentPop = targetPop;
      scrollVelocity *= 0.88;

      const isOutOnRide = currentPop > 0.03;
      const wheelSpeed = (isOutOnRide ? 8.5 : 1.1) + scrollVelocity * 16;
      wheelAngle += dt * wheelSpeed;

      const tSec = ts * 0.001;
      if (ctx) {
        renderWheelAndImaxFx(ctx, cachedW, cachedH, wheelAngle, currentPop, scrollVelocity, tSec);
      }
      applyImaxRideTransform(currentPop, tSec, scrollVelocity);

      if (!reduceMotion && isHeroVisible) {
        rafId = window.requestAnimationFrame(frame);
      }
    }

    measureLayout();
    syncFromScroll();

    let ro = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(measureLayout);
      ro.observe(rig);
    }
    window.addEventListener('resize', measureLayout, { passive: true });
    window.addEventListener('scroll', syncFromScroll, { passive: true });

    let io = null;
    if (typeof IntersectionObserver !== 'undefined' && rightWrap) {
      io = new IntersectionObserver(
        (entries) => {
          const visible = entries.some((entry) => entry.isIntersecting);
          isHeroVisible = visible;
          if (visible) startLoop();
          else stopLoop();
        },
        { rootMargin: '120px 0px 120px 0px' }
      );
      io.observe(rightWrap);
    }

    startLoop();

    return () => {
      stopLoop();
      if (io) io.disconnect();
      if (ro) ro.disconnect();
      window.removeEventListener('resize', measureLayout);
      window.removeEventListener('scroll', syncFromScroll);
    };
  }, []);

  return (
    <button
      ref={rightWrapRef}
      type="button"
      className="pe-hero-side-visual is-right"
      aria-label="3D Scooter Delivery Rider"
      onClick={() => onNavigate('/delivery')}
    >
      <div className="hero-imax-rig" id="heroImaxRig" ref={rigRef}>
        <img
          src="/assets/images/hero-3d-delivery-rider.png"
          className="hero-imax-img"
          alt="3D medicine delivery rider on scooter"
        />
        <canvas
          id="heroWheelCanvas"
          ref={wheelCanvasRef}
          className="hero-wheel-canvas"
          aria-hidden="true"
        />
      </div>
    </button>
  );
}

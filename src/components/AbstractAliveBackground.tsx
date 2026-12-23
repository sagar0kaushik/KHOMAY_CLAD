import React, { useEffect, useRef } from 'react';

export const AbstractAliveBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mobile = window.matchMedia('(pointer: coarse)').matches;
    let visible = true;
    let lastTime = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Mouse tracking with smooth lerp
    let mouse = {
      x: width / 2,
      y: height / 2,
      targetX: width / 2,
      targetY: height / 2,
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        mouse.targetX = e.touches[0].clientX;
        mouse.targetY = e.touches[0].clientY;
      }
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      mouse.targetX = width / 2;
      mouse.targetY = height / 2;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    
    window.addEventListener('resize', handleResize);

    // Floating architectural light particles (dust motes / elevation points)
    const PARTICLE_COUNT = mobile ? 16 : 32;
    const particles = Array.from({ length: PARTICLE_COUNT }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 1.8 + 0.6,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      alpha: Math.random() * 0.5 + 0.2,
      pulseSpeed: Math.random() * 0.02 + 0.005,
      pulsePhase: Math.random() * Math.PI * 2,
    }));

    // Parametric architectural ribbon layers (3D wave louvers)
    const RIBBON_COUNT = mobile ? 4 : 7;
    let time = 0;

    const render = (now = performance.now()) => {
      const frame = lastTime ? Math.min((now - lastTime) / 16.667, 2) : 1;
      lastTime = now;
      time += 0.0075 * frame;

      // Lerp mouse towards target for cinematic weight
      mouse.x += (mouse.targetX - mouse.x) * 0.04;
      mouse.y += (mouse.targetY - mouse.y) * 0.04;

      // Dark obsidian velvety background clear
      ctx.fillStyle = '#030408';
      ctx.fillRect(0, 0, width, height);

      // 1. Living Radial Ambient Lighting (Breathes and follows cursor softly)
      const ambientPulse = Math.sin(time * 0.8) * 0.08 + 0.92;
      const glowGrad = ctx.createRadialGradient(
        mouse.x,
        mouse.y,
        0,
        mouse.x,
        mouse.y,
        Math.max(width, height) * 0.75 * ambientPulse
      );
      glowGrad.addColorStop(0, 'rgba(201, 168, 130, 0.07)'); // Warm champagne gold
      glowGrad.addColorStop(0.35, 'rgba(140, 107, 75, 0.035)');
      glowGrad.addColorStop(0.7, 'rgba(15, 23, 42, 0.05)'); // Deep slate
      glowGrad.addColorStop(1, 'rgba(2, 4, 8, 0)');
      ctx.fillStyle = glowGrad;
      ctx.fillRect(0, 0, width, height);

      // Secondary ambient deep amber pool at bottom center
      const bottomGlow = ctx.createRadialGradient(
        width / 2,
        height * 0.95,
        50,
        width / 2,
        height * 0.95,
        width * 0.55
      );
      bottomGlow.addColorStop(0, 'rgba(201, 168, 130, 0.09)');
      bottomGlow.addColorStop(0.5, 'rgba(160, 95, 45, 0.025)');
      bottomGlow.addColorStop(1, 'transparent');
      ctx.fillStyle = bottomGlow;
      ctx.fillRect(0, 0, width, height);

      // 2. Parametric Kinetic Architectural Ribbon Waves
      // Simulates undulating metallic facade louvers/folds in 3D perspective
      const mouseFactorX = (mouse.x / width - 0.5) * 120;
      const mouseFactorY = (mouse.y / height - 0.5) * 60;

      for (let r = 0; r < RIBBON_COUNT; r++) {
        const layerRatio = r / (RIBBON_COUNT - 1);
        const yBase = height * 0.42 + layerRatio * (height * 0.38) + mouseFactorY * (layerRatio - 0.5);

        ctx.beginPath();
        const points = 70;
        const step = width / points;

        for (let i = 0; i <= points; i++) {
          const x = i * step;
          const nx = x / width;

          // Multiple harmonious frequencies for natural fluid architectural motion
          const wave1 = Math.sin(nx * 3.5 + time * 1.2 + r * 0.45) * 36;
          const wave2 = Math.cos(nx * 6.2 - time * 0.9 + r * 0.3) * 20;
          const wave3 = Math.sin(nx * 1.5 + time * 0.5) * 45;

          // Influence from mouse position (dynamic ripple)
          const distToMouse = Math.abs(x - mouse.x);
          const mouseWave = Math.sin(distToMouse * 0.015 - time * 2) * Math.max(0, 1 - distToMouse / (width * 0.5)) * 18;

          const y = yBase + (wave1 + wave2 + wave3 + mouseWave) * (0.6 + layerRatio * 0.55);

          if (i === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }

        // Palette transitions from deep bronze to gleaming gold to delicate metallic platinum
        ctx.save();
        const lineGrad = ctx.createLinearGradient(0, yBase - 40, width, yBase + 40);
        if (r % 2 === 0) {
          lineGrad.addColorStop(0, 'rgba(201, 168, 130, 0.02)');
          lineGrad.addColorStop(0.3, 'rgba(201, 168, 130, 0.28)');
          lineGrad.addColorStop(0.7, 'rgba(240, 215, 175, 0.35)');
          lineGrad.addColorStop(1, 'rgba(180, 120, 60, 0.02)');
        } else {
          lineGrad.addColorStop(0, 'rgba(160, 175, 195, 0.02)');
          lineGrad.addColorStop(0.4, 'rgba(201, 168, 130, 0.20)');
          lineGrad.addColorStop(0.6, 'rgba(180, 195, 215, 0.25)');
          lineGrad.addColorStop(1, 'rgba(140, 107, 75, 0.02)');
        }

        ctx.strokeStyle = lineGrad;
        ctx.lineWidth = 1 + layerRatio * 0.9;
        ctx.stroke();

        // Subtle soft translucent fill under the ribbon for depth
        ctx.lineTo(width, height);
        ctx.lineTo(0, height);
        ctx.closePath();
        const fillGrad = ctx.createLinearGradient(0, yBase, 0, height);
        fillGrad.addColorStop(0, `rgba(201, 168, 130, ${0.012 + layerRatio * 0.015})`);
        fillGrad.addColorStop(1, 'rgba(3, 4, 8, 0)');
        ctx.fillStyle = fillGrad;
        ctx.fill();

        ctx.restore();
      }

      // 3. Floating Architectural Elevation Nodes / Star Motes
      particles.forEach((p) => {
        p.x += p.vx * frame;
        p.y += p.vy * frame;
        p.pulsePhase += p.pulseSpeed * frame;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        const currentAlpha = p.alpha * (Math.sin(p.pulsePhase) * 0.35 + 0.65);

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(225, 205, 175, ${currentAlpha})`;
        ctx.fill();
      });

      // 4. Subtle top and bottom edge vignettes for smooth section transition
      const topVignette = ctx.createLinearGradient(0, 0, 0, 120);
      topVignette.addColorStop(0, 'rgba(2, 4, 8, 0.8)');
      topVignette.addColorStop(1, 'transparent');
      ctx.fillStyle = topVignette;
      ctx.fillRect(0, 0, width, 120);

      const bottomVignette = ctx.createLinearGradient(0, height - 160, 0, height);
      bottomVignette.addColorStop(0, 'transparent');
      bottomVignette.addColorStop(1, '#000000');
      ctx.fillStyle = bottomVignette;
      ctx.fillRect(0, height - 160, width, 160);

      if (visible && !document.hidden && !reduced.matches) animationFrameId = requestAnimationFrame(render);
    };

    const resume = () => {
      cancelAnimationFrame(animationFrameId);
      lastTime = 0;
      if (visible && !document.hidden) render();
    };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; resume(); });
    observer.observe(canvas);
    document.addEventListener('visibilitychange', resume);
    reduced.addEventListener('change', resume);
    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      observer.disconnect();
      document.removeEventListener('visibilitychange', resume);
      reduced.removeEventListener('change', resume);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none select-none overflow-hidden z-0 bg-[#020408]">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full block"
      />
      {/* Subtle fine architectural grid overlay for studio refinement */}
      <div
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255,255,255,0.15) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.15) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
        }}
      />
    </div>
  );
};

export default AbstractAliveBackground;

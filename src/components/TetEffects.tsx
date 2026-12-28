import React, { useEffect, useRef } from 'react';
import { useStore } from '../context/StoreContext';

interface Petal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  vRot: number;
  type: 'peach' | 'apricot' | 'snow' | 'sparkle';
  opacity: number;
}

interface FireworkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  color: string;
  size: number;
}

export const TetEffects: React.FC = () => {
  const { effectsEnabled } = useStore();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!effectsEnabled) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const isMobile = width < 768;
    const petalCount = isMobile ? 28 : 54;

    const petals: Petal[] = Array.from({ length: petalCount }, (_, i) => {
      const r = i % 10;
      const type: Petal['type'] =
        r < 4 ? 'peach' : r < 8 ? 'apricot' : 'sparkle';
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.7,
        vy: 0.8 + Math.random() * 1.1,
        size: 6 + Math.random() * 7,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.03,
        type,
        opacity: 0.55 + Math.random() * 0.4,
      };
    });

    const fireworks: FireworkParticle[] = [];

    const spawnFirework = (cx?: number, cy?: number) => {
      const x = cx ?? width * (0.2 + Math.random() * 0.6);
      const y = cy ?? height * (0.15 + Math.random() * 0.35);
      const colors = ['#D4AF37', '#D71920', '#FFF3C4', '#F4B6C2'];
      const count = isMobile ? 24 : 38;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.15;
        const speed = 1.5 + Math.random() * 3.5;
        fireworks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          color: colors[i % colors.length],
          size: 2 + Math.random() * 2,
        });
      }
    };

    const handleTriggerFirework = () => {
      spawnFirework(width * 0.3, height * 0.28);
      setTimeout(() => spawnFirework(width * 0.7, height * 0.25), 250);
    };
    window.addEventListener('nova-firework', handleTriggerFirework);

    const fireworkInterval = window.setInterval(() => {
      spawnFirework();
      if (Math.random() < 0.6) {
        setTimeout(() => spawnFirework(), 350);
      }
    }, 2000);

    const drawPetal = (p: Petal) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.globalAlpha = p.opacity;

      if (p.type === 'snow') {
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(0, 0, p.size, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.type === 'sparkle') {
        ctx.fillStyle = '#D4AF37';
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.28, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Peach or Apricot blossom petal
        ctx.fillStyle = p.type === 'peach' ? '#F4B6C2' : '#F2C94C';
        ctx.beginPath();
        ctx.moveTo(0, -p.size / 2);
        ctx.bezierCurveTo(p.size / 2, -p.size / 2, p.size / 2, p.size / 2, 0, p.size / 2);
        ctx.bezierCurveTo(-p.size / 2, p.size / 2, -p.size / 2, -p.size / 2, 0, -p.size / 2);
        ctx.fill();
      }
      ctx.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of petals) {
        p.x += p.vx + Math.sin(p.y * 0.01) * 0.3;
        p.y += p.vy;
        p.rotation += p.vRot;

        if (p.y > height + 20) {
          p.y = -20;
          p.x = Math.random() * width;
        }
        if (p.x > width + 20) p.x = -20;
        if (p.x < -20) p.x = width + 20;

        drawPetal(p);
      }

      for (let i = fireworks.length - 1; i >= 0; i--) {
        const f = fireworks[i];
        f.x += f.vx;
        f.y += f.vy;
        f.vy += 0.04; // gravity
        f.alpha -= 0.016;
        if (f.alpha <= 0) {
          fireworks.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = f.alpha;
        ctx.fillStyle = f.color;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      clearInterval(fireworkInterval);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('nova-firework', handleTriggerFirework);
    };
  }, [effectsEnabled]);

  if (!effectsEnabled) return null;

  return (
    <>
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 z-40"
        aria-hidden="true"
      />
      <img
        src="https://anonyviet.com/resource/tet/banner_left.png"
        alt=""
        className="pointer-events-none fixed left-0 top-0 z-30 hidden w-24 sm:block md:w-32 lg:w-auto"
      />
      <img
        src="https://anonyviet.com/resource/tet/banner_right.png"
        alt=""
        className="pointer-events-none fixed right-0 top-0 z-30 hidden w-24 sm:block md:w-32 lg:w-auto"
      />
      <img
        src="https://anonyviet.com/resource/tet/banner_header.png"
        alt=""
        className="pointer-events-none fixed bottom-4 left-4 z-30 hidden w-24 md:block lg:w-auto"
      />
    </>
  );
};

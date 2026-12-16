import React, { useEffect, useRef } from 'react';
import { useStore } from '../context/StoreContext';

export const AnonyVietSnow: React.FC = () => {
  const { effectsEnabled } = useStore();
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!effectsEnabled) return;

    const container = containerRef.current;
    if (!container) return;

    const isMobile = window.innerWidth < 768;
    const no = isMobile ? 25 : 55;

    const dx: number[] = [];
    const xp: number[] = [];
    const yp: number[] = [];
    const am: number[] = [];
    const stx: number[] = [];
    const sty: number[] = [];
    const dots: HTMLSpanElement[] = [];

    let docWidth = window.innerWidth - 20;
    let docHeight = window.innerHeight;

    for (let i = 0; i < no; i++) {
      dx[i] = 0;
      xp[i] = Math.random() * (docWidth - 30);
      yp[i] = Math.random() * docHeight;
      am[i] = Math.random() * 20;
      stx[i] = 0.02 + Math.random() / 10;
      sty[i] = 0.7 + Math.random();

      const span = document.createElement('span');
      span.textContent = '*';
      span.style.position = 'fixed';
      span.style.zIndex = '35';
      span.style.pointerEvents = 'none';
      span.style.fontSize = '18px';
      span.style.color = '#ffffff';
      span.style.textShadow = '0 0 6px rgba(255,255,255,0.8)';
      span.style.top = `${yp[i]}px`;
      span.style.left = `${xp[i]}px`;
      container.appendChild(span);
      dots.push(span);
    }

    let animId = 0;
    const step = () => {
      docWidth = window.innerWidth - 20;
      docHeight = window.innerHeight;

      for (let i = 0; i < no; i++) {
        yp[i] += sty[i];
        if (yp[i] > docHeight - 20) {
          xp[i] = Math.random() * (docWidth - am[i] - 30);
          yp[i] = -15;
          stx[i] = 0.02 + Math.random() / 10;
          sty[i] = 0.7 + Math.random();
        }
        dx[i] += stx[i];
        dots[i].style.top = `${yp[i]}px`;
        dots[i].style.left = `${xp[i] + am[i] * Math.sin(dx[i])}px`;
      }
      animId = requestAnimationFrame(step);
    };

    animId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(animId);
      dots.forEach((d) => d.remove());
    };
  }, [effectsEnabled]);

  if (!effectsEnabled) return null;

  return (
    <div ref={containerRef} className="pointer-events-none" aria-hidden="true">
      <img
        src="https://anonyviet.com/resource/tuyetroi/topleft.png"
        alt=""
        className="pointer-events-none fixed left-0 top-0 z-30 hidden w-24 sm:block md:w-32 lg:w-auto"
      />
      <img
        src="https://anonyviet.com/resource/tuyetroi/topright.png"
        alt=""
        className="pointer-events-none fixed right-0 top-0 z-30 hidden w-24 sm:block md:w-32 lg:w-auto"
      />
      <div
        className="pointer-events-none fixed -bottom-12 left-0 z-30 h-[104px] w-full bg-repeat-x opacity-90"
        style={{
          backgroundImage:
            'url(https://anonyviet.com/resource/tuyetroi/footer-christmas.png)',
          backgroundPosition: 'bottom left',
        }}
      />
      <img
        src="https://anonyviet.com/resource/tuyetroi/bottomleft.png"
        alt=""
        className="pointer-events-none fixed bottom-5 left-5 z-30 hidden w-20 md:block lg:w-auto"
      />
    </div>
  );
};

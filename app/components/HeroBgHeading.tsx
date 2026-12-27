'use client';

import { useEffect, useRef } from 'react';
import { useTheme } from 'next-themes';

export default function HeroBgHeading() {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === 'dark';
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const onMove = (e: MouseEvent) => {
      // Up to 20px sideways and 10px up or down
      const x = (e.clientX / window.innerWidth - 0.5) * 40;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      if (ref.current) ref.current.style.transform = `translate(${x}px, ${y}px)`;
    };

    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <div aria-hidden="true" className="hidden lg:flex pointer-events-none absolute inset-0 z-0 select-none overflow-hidden">
      <div
        ref={ref}
        className={`absolute left-[10%] top-[35%] whitespace-nowrap pr-[0.15em] bg-gradient-to-b bg-clip-text text-[13vw] font-black leading-none tracking-[-0.15em] text-transparent transition-transform duration-500 ease-out ${isDark ? "from-white/10 to-white/[0.03]" : "from-black/10 to-black/[0.03]"
          }`}>
        PORTFOLIO
      </div>
    </div >
  );
}
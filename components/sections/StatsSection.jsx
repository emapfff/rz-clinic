'use client';
import { useEffect, useRef, useState } from 'react';
import { STATS } from '@/lib/data';

function useCountUp(target, started) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!started) return;
    let start = 0;
    const duration = 1800;
    const step = (ts) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      const ease = p < 0.5 ? 2 * p * p : -1 + (4 - 2 * p) * p;
      setVal(Math.round(ease * target));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, started]);
  return val;
}

function StatItem({ stat, started }) {
  const v = useCountUp(stat.value, started);
  return (
    <div className="text-center px-6 sm:px-10 py-6 sm:py-8 border border-ink-6 rounded-lg hover:border-gold/30 transition-colors duration-300 w-full sm:w-72">
      <div className="font-display font-extrabold text-gold leading-none mb-2"
        style={{ fontSize: 'clamp(36px, 5vw, 64px)' }}>
        {stat.prefix && <span className="mb-1 block text-base font-semibold">{stat.prefix}</span>}
        {v.toLocaleString('ru-RU')}{stat.suffix}
      </div>
      <div className="text-sm text-dark/60 uppercase tracking-wider font-display font-medium">{stat.label}</div>
    </div>
  );
}

export default function StatsSection() {
  const [started, setStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setStarted(true); obs.disconnect(); }
    }, { threshold: 0.3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={ref} className="py-16 sm:py-20 bg-ink-3 border-y border-ink-6">
      <div className="container">
        <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-4">
          {STATS.map((s, i) => <StatItem key={i} stat={s} started={started} />)}
        </div>
      </div>
    </section>
  );
}

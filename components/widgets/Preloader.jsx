'use client';
import { useEffect } from 'react';

export default function Preloader() {
  useEffect(() => {
    // Runs after hydration — hide immediately
    const el = document.getElementById('preloader');
    if (!el) return;
    el.style.transition = 'opacity .4s ease, visibility .4s ease';
    el.style.opacity = '0';
    el.style.visibility = 'hidden';
    el.style.pointerEvents = 'none';
    setTimeout(() => el.remove(), 450);
  }, []);

  return null;
}

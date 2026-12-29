'use client';

import { useEffect, useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { PlatformSection } from '@/components/PlatformSection';
import { CasesSection } from '@/components/CasesSection';
import { PartnersSection } from '@/components/PartnersSection';
import { CTASection } from '@/components/CTASection';
import { Footer } from '@/components/Footer';

export default function App() {
  const [isDark, setIsDark] = useState(() => localStorage.getItem('theme') === 'dark');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  useEffect(() => {
    // The sections mount after the initial request, including on bookmarked links.
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
  }, []);

  return (
    <div id="top" className="min-h-screen text-slate-950 dark:text-slate-50">
      <Navbar isDark={isDark} onToggleTheme={() => setIsDark((current) => !current)} />
      <main>
        <Hero />
        <PlatformSection />
        <CasesSection />
        <PartnersSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}

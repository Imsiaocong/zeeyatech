'use client';

import { useEffect, useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { PlatformSection } from '@/components/PlatformSection';
import { CasesSection } from '@/components/CasesSection';
import { PartnersSection } from '@/components/PartnersSection';
import { Suppliers } from '@/components/Suppliers';
import { CTASection } from '@/components/CTASection';
import { Footer } from '@/components/Footer';

export default function App() {
  const [isDark, setIsDark] = useState(() => localStorage.getItem('theme') === 'dark');
  const [suppliers, setSuppliers] = useState(() => window.location.hash === '#suppliers');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  useEffect(() => {
    const onRouteChange = () => setSuppliers(window.location.hash === '#suppliers');
    window.addEventListener('hashchange', onRouteChange);
    return () => window.removeEventListener('hashchange', onRouteChange);
  }, []);

  useEffect(() => {
    // A fragment can be resolved before React has mounted its destination.
    document.title = suppliers ? 'Become a supplier | ZeeyaTech' : 'ZeeyaTech | Managed Data Annotation and Collection';
    const id = window.location.hash.slice(1) || 'top';
    document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
  }, [suppliers]);

  return (
    <div id="top" className="min-h-screen text-slate-950 dark:text-slate-50">
      <Navbar isDark={isDark} suppliers={suppliers} onToggleTheme={() => setIsDark((current) => !current)} />
      <main>
        {suppliers ? <Suppliers /> : (
          <>
            <Hero />
            <PlatformSection />
            <CasesSection />
            <PartnersSection />
            <CTASection />
          </>
        )}
      </main>
      <Footer suppliers={suppliers} />
    </div>
  );
}

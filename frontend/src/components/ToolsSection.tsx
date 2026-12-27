'use client';

import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

const tools = [
  { icon: '◧', color: '#3b82f6', bg: 'rgba(59,130,246,0.12)', title: 'Image and video annotation', desc: 'Use boxes, polygons and keypoints to label objects, segment images, mark text for OCR and track objects across video frames.' },
  { icon: '◇', color: '#a855f7', bg: 'rgba(168,85,247,0.12)', title: '3D point clouds and 4D data', desc: 'Label LiDAR point clouds, track objects over time and align data from multiple sensors for autonomous driving.' },
  { icon: '⬡', color: '#22d3ee', bg: 'rgba(34,211,238,0.12)', title: 'Human feedback for LLMs', desc: 'Collect conversations, rank model responses and rate them on multiple criteria for reinforcement learning from human feedback (RLHF).' },
  { icon: '♬', color: '#f97316', bg: 'rgba(249,115,22,0.12)', title: 'Speech and audio annotation', desc: 'Mark phonemes, identify speakers and label emotions in recordings for speech recognition and text-to-speech models.' },
  { icon: '¶', color: '#ec4899', bg: 'rgba(236,72,153,0.12)', title: 'Text annotation', desc: 'Identify named entities and their relationships, classify documents, label sentiment and align translations with the original text.' },
  { icon: '▶', color: '#10b981', bg: 'rgba(16,185,129,0.12)', title: 'Multimodal video annotation', desc: 'Connect visual events with dialogue, text and sounds in the same video to train models that work across these formats.' },
];

function RevealCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('visible');
          obs.unobserve(el);
        }
      },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} className={cn('reveal', className)}>
      {children}
    </div>
  );
}

export function ToolsSection() {
  return (
    <section id="tools" className="relative z-10 py-24 px-8 max-w-[1200px] mx-auto">
      <h2 className="text-center mb-4 text-[2rem] font-extrabold tracking-tight reveal">Data annotation tools</h2>
      <p className="text-center text-slate-600 dark:text-slate-300 max-w-[640px] mx-auto mb-14 text-base reveal">
        Choose tools for your training task, from detecting objects in images to ranking responses from language models.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tools.map((t, i) => (
          <RevealCard key={i}>
            <div className="glass h-full rounded-[1.25rem] p-6 xl:p-8 relative overflow-hidden transition-transform duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[0_20px_60px_rgba(0,0,0,0.25)] cursor-default group">
              <div
                className="absolute w-[200px] h-[200px] rounded-full blur-[80px] opacity-[0.18] pointer-events-none transition-opacity duration-400 group-hover:opacity-[0.32]"
                style={{ top: i % 2 === 0 ? '-40px' : undefined, bottom: i % 2 === 0 ? undefined : '-40px', left: i % 3 === 0 ? '-40px' : i % 3 === 1 ? '50%' : undefined, right: i % 3 === 2 ? '-40px' : undefined, background: t.color }}
              />
              <div className="w-12 h-12 rounded-xl flex items-center justify-center text-xl font-bold mb-5" style={{ background: t.bg, color: t.color }}>
                {t.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{t.title}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{t.desc}</p>
            </div>
          </RevealCard>
        ))}
      </div>
    </section>
  );
}

'use client';

import { useEffect, useRef } from 'react';

const steps = [
  { num: '01', color: 'text-blue-700 dark:text-blue-400', bg: 'rgba(59,130,246,0.1)', title: 'Generate initial labels', desc: 'AI can segment an entire image in one click or label individual objects you select, even without prior examples.' },
  { num: '02', color: 'text-purple-700 dark:text-purple-400', bg: 'rgba(168,85,247,0.1)', title: 'Refine annotations', desc: 'Annotators adjust object boundaries with AI assistance. Accuracy can exceed 95% on object detection and semantic segmentation tasks.' },
  { num: '03', color: 'text-cyan-700 dark:text-cyan-400', bg: 'rgba(34,211,238,0.1)', title: 'Check label quality', desc: 'Automated checks flag missing or incorrect labels for human review, cutting manual review time by 70%.' },
];

function RevealBlock({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add('visible'); obs.unobserve(el); } },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${className || ''}`}>{children}</div>;
}

export function AISection() {
  return (
    <section id="ai" className="relative z-10 py-24 px-8 max-w-[1200px] mx-auto">
      <h2 className="text-center mb-4 text-[2rem] font-extrabold tracking-tight reveal">AI-assisted annotation</h2>
      <p className="text-center text-slate-600 dark:text-slate-300 max-w-[640px] mx-auto mb-14 text-base reveal">
        We combine automated labeling with human review to prepare accurate training data faster and at a lower cost.
      </p>

      <div className="grid md:grid-cols-2 gap-16 items-center">
        <div className="flex flex-col gap-8">
          {steps.map((s) => (
            <RevealBlock key={s.num}>
              <div className="flex gap-4 items-start">
                <div className={`shrink-0 w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm glass ${s.color}`} style={{ background: s.bg }}>
                  {s.num}
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-1.5">{s.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{s.desc}</p>
                </div>
              </div>
            </RevealBlock>
          ))}
        </div>

        <RevealBlock>
          <div className="relative rounded-3xl p-6 flex flex-col items-center justify-center min-h-[380px] overflow-hidden glass">
            <div className="ai-orb w-[140px] h-[140px] rounded-full relative bg-[radial-gradient(circle_at_30%_30%,rgba(59,130,246,0.2),rgba(168,85,247,0.15),transparent)] flex items-center justify-center animate-[orbFloat_6s_ease-in-out_infinite]">
              <span className="text-[2rem] font-black text-blue-400 tracking-tight">AI</span>
            </div>
            <style>{`
              .ai-orb::before {
                content: '';
                position: absolute;
                inset: -8px;
                border-radius: 50%;
                border: 1px solid rgba(59,130,246,0.15);
                animation: orbPulse 3s ease-in-out infinite;
              }
              .ai-orb::after {
                content: '';
                position: absolute;
                inset: -24px;
                border-radius: 50%;
                border: 1px dashed rgba(168,85,247,0.1);
                animation: orbSpin 20s linear infinite;
              }
            `}</style>
            <div className="mt-6 text-center font-semibold text-slate-600 dark:text-slate-300 text-sm tracking-wider">INTELLIGENT DATA ENGINE</div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}

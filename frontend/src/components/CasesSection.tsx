import { useState } from 'react';
import { AircraftDiagram, PatentDiagram, SnookerDiagram } from './CaseDiagrams';
import { cn } from '@/lib/utils';

const studies = [
  {
    title: 'Aircraft segmentation',
    field: 'Remote sensing',
    Diagram: AircraftDiagram,
    description: 'We outlined aircraft in aerial imagery and paired each image with a PNG mask. We preserved the original split of 187 training images and 66 test images.',
    number: '253',
    unit: 'segmentation masks',
  },
  {
    title: 'Snooker ball detection',
    field: 'Sports analytics',
    Diagram: SnookerDiagram,
    description: 'We marked ball centers across 500 frames using eight color classes. The COCO and YOLO exports match point for point, with less than 0.01 pixel of rounding difference.',
    number: '8,281',
    unit: 'ball centers',
  },
  {
    title: 'Patent analysis',
    field: 'Language processing',
    Diagram: PatentDiagram,
    description: 'We tagged models, methods, data and effects in 1,118 patent text records. The JSONL export captures 7,237 relationships, including which data each model processes.',
    number: '18,815',
    unit: 'entity mentions',
  },
];

export function CasesSection() {
  const [labels, setLabels] = useState(true);
  return (
    <section id="cases" className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/60">
      <div className="page-width section-space">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="eyebrow mb-4">Case studies</p>
            <h2 className="section-title">What we delivered</h2>
            <p className="body-copy mt-3 text-sm">The counts reflect actual project files. We use illustrations to keep client data private.</p>
          </div>
          <button type="button" role="switch" aria-checked={labels}
            onClick={() => setLabels(!labels)} className="flex items-center gap-2.5 py-2 text-sm font-medium">
            Show annotations
            <span className={cn('flex h-6 w-11 items-center rounded-full p-1 transition-colors', labels ? 'bg-blue-600' : 'bg-slate-500')}>
              <span className={cn('size-4 rounded-full bg-white shadow transition-transform', labels && 'translate-x-5')} />
            </span>
          </button>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {studies.map(({ title, field, Diagram, description, number, unit }) => (
            <article key={title} className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900">
              <Diagram labels={labels} />
              <div className="flex flex-1 flex-col p-5 xl:p-7">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-400">{field}</p>
                <h3 className="text-[1.3rem] font-bold tracking-tight">{title}</h3>
                <p className="body-copy mb-6 mt-2 text-[15px]">{description}</p>
                <p className="mt-auto flex flex-wrap items-baseline gap-x-2 border-t border-slate-200 pt-4 text-sm text-slate-600 dark:border-slate-700 dark:text-slate-300">
                  <strong className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white">{number}</strong> {unit}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

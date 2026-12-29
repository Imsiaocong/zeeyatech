import { useState } from 'react';
import { CheckCircle2, Layers, MessageCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import maritime from '../illustrations/maritime.svg';

// Illustrative batches only. This public preview never connects to a client workspace.
const batches = [
  { status: 'Accepted', frames: 1200, color: 'bg-blue-600 dark:bg-blue-500' },
  { status: 'In review', frames: 400, color: 'bg-sky-400' },
  { status: 'In progress', frames: 400, color: 'bg-slate-200 dark:bg-slate-600' },
];
const total = batches.reduce((sum, b) => sum + b.frames, 0);
const accepted = batches[0].frames;
const format = (n: number) => n.toLocaleString('en-US');
const views = ['Progress', 'Batches', 'Project Q&A'] as const;

export function ProjectPreview() {
  const [view, setView] = useState<typeof views[number]>('Progress');

  return (
    <aside aria-label="Example client workspace" className="preview mx-auto w-full min-w-0 max-w-[570px] rounded-[1.35rem] border border-slate-200 bg-white p-4 sm:p-6 dark:border-slate-700 dark:bg-slate-900">
      <div className="mb-4 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <Layers className="text-blue-600 dark:text-blue-400" size={21} aria-hidden="true" />
          <h2 className="text-[15px] font-bold tracking-tight sm:text-lg">Maritime detection</h2>
        </div>
        <span className="rounded-md bg-slate-100 px-2 py-1 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">Demo</span>
      </div>
      <img className="w-full rounded-xl" src={maritime} width="900" height="320" alt="Illustration of a cargo ship, a small boat and a buoy with detection boxes." />
      <div role="group" aria-label="Workspace views" className="flex gap-5 border-b border-slate-200 text-xs font-semibold sm:gap-7 sm:text-sm dark:border-slate-700">
        {views.map((label) => (
          <button type="button" key={label} onClick={() => setView(label)} aria-pressed={view === label}
            aria-controls="workspace-view" className={cn('-mb-px border-b-2 py-3.5 transition-colors',
              view === label ? 'border-blue-600 text-blue-600 dark:border-blue-400 dark:text-blue-400'
                : 'border-transparent text-slate-500 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400')}>
            {label}
          </button>
        ))}
      </div>
      <div id="workspace-view" aria-live="polite" className="flex min-h-36 flex-col justify-center pt-4 text-xs sm:text-sm">
        {view === 'Progress' && (
          <>
            <div className="flex items-baseline justify-between gap-2">
              <p className="font-medium"><strong className="text-lg font-bold sm:text-xl">{format(accepted)}</strong> of {format(total)} frames accepted</p>
              <span className="font-bold text-blue-600 dark:text-blue-400">{(accepted / total) * 100}%</span>
            </div>
            <div className="mb-5 mt-3 flex h-2.5 gap-1 overflow-hidden rounded-full" aria-hidden="true">
              {batches.map((b) => <span key={b.status} className={b.color} style={{ flex: b.frames }} />)}
            </div>
            <dl className="flex justify-between">
              {batches.map((b) => (
                <div key={b.status}>
                  <dt className="flex items-center gap-1.5 text-[11px] text-slate-600 sm:text-[13px] dark:text-slate-300">
                    <span className={cn('size-2 rounded-full', b.color)} />{b.status}
                  </dt>
                  <dd className="mt-1 pl-3.5 text-base font-bold tabular-nums">{format(b.frames)}</dd>
                </div>
              ))}
            </dl>
          </>
        )}
        {view === 'Batches' && (
          <ul className="divide-y divide-slate-100 dark:divide-slate-800">
            {batches.map((b, index) => (
              <li key={b.status} className="flex items-center justify-between gap-1 py-2.5">
                <strong>Batch 0{index + 1}</strong>
                <span className="text-slate-600 dark:text-slate-300">{format(b.frames)} frames</span>
                <span className="flex w-[6.4rem] items-center gap-2"><span className={cn('size-2 rounded-full', b.color)} />{b.status}</span>
              </li>
            ))}
          </ul>
        )}
        {view === 'Project Q&A' && (
          <div className="space-y-3">
            <p className="flex items-start gap-2 font-semibold"><MessageCircle className="mt-0.5 shrink-0 text-blue-500" size={17} />Should the box include the boat’s wake?</p>
            <div className="rounded-lg bg-slate-50 p-3 leading-relaxed dark:bg-slate-800">
              <span className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400"><CheckCircle2 size={14} />Resolved</span>
              Draw the box around the visible boat only. Leave out the wake and the shadow on the water.
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}

import { InteractiveGlobe } from '@/components/ui/interactive-globe';

export function Hero() {
  return (
    <section className="relative z-10 min-h-screen flex items-center px-5 sm:px-10 lg:px-16 pt-24 pb-12">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_42%,rgba(105,190,255,0.12),transparent_30%)] pointer-events-none" />
      <div className="relative w-full max-w-[1500px] mx-auto">
        <div className="absolute right-[20%] top-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-sky-100/70 dark:bg-blue-950/30 blur-3xl pointer-events-none" />
        <div className="relative grid lg:grid-cols-2 items-center min-h-[min(720px,calc(100vh-9rem))]">
          <div className="min-w-0 max-w-xl mx-auto lg:mx-0 flex flex-col justify-center py-8 xl:pl-8 relative z-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-sm text-slate-600 dark:text-slate-300 dark:border-white/15 dark:bg-white/5 mb-8 w-fit shadow-sm animate-fade-up">
              <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
              Data collection and annotation
            </div>
            <h1 className="text-[clamp(1.875rem,10.5vw,4.25rem)] lg:text-[min(5.1vw,4.25rem)] font-black tracking-tight leading-[1.08] text-slate-950 dark:text-white mb-6 animate-fade-up [animation-delay:100ms]">
              From raw data<br />{' '}
              <span className="bg-gradient-to-r from-blue-600 to-cyan-600 dark:from-blue-400 dark:to-cyan-300 bg-clip-text text-transparent">to training data</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-9 animate-fade-up [animation-delay:250ms]">
              We collect real-world data for AI teams. Our annotators use AI to apply initial labels, refine them by hand and check each dataset before delivery.
            </p>
            <div className="flex gap-3 flex-wrap mb-12 animate-fade-up [animation-delay:400ms]">
              <a href="login.html" target="_blank" rel="noopener noreferrer" className="px-5 sm:px-7 py-3 rounded-full text-sm font-semibold text-white bg-slate-950 dark:bg-blue-600 no-underline shadow-lg shadow-slate-900/15 transition-all hover:-translate-y-0.5 hover:bg-blue-600 dark:hover:bg-blue-500">Open platform</a>
              <a href="#cta" className="px-5 sm:px-7 py-3 rounded-full text-sm font-semibold text-slate-700 no-underline border border-slate-200 bg-white dark:border-white/20 dark:bg-white/5 dark:text-slate-100 transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:text-blue-600 dark:hover:text-blue-300">Request a plan</a>
            </div>
            <div className="flex justify-between max-w-md gap-2 text-slate-950 dark:text-white">
              <div><p className="text-2xl sm:text-3xl font-extrabold">150+</p><p className="text-xs text-slate-600 dark:text-slate-300 mt-1">Collection sites</p></div>
              <div className="w-px h-10 bg-slate-200 dark:bg-white/20" />
              <div><p className="text-2xl sm:text-3xl font-extrabold">99.8%</p><p className="text-xs text-slate-600 dark:text-slate-300 mt-1">Label accuracy</p></div>
              <div className="w-px h-10 bg-slate-200 dark:bg-white/20" />
              <div><p className="text-2xl sm:text-3xl font-extrabold">6.8×</p><p className="text-xs text-slate-600 dark:text-slate-300 mt-1">Faster delivery</p></div>
            </div>
          </div>
          <div className="flex items-center justify-center min-w-0 relative z-10">
            <InteractiveGlobe size={660} dotColor="rgba(66, 157, 245, ALPHA)" arcColor="rgba(66, 157, 245, 0.5)" markerColor="rgba(49, 183, 235, 1)" />
          </div>
        </div>
      </div>
    </section>
  );
}

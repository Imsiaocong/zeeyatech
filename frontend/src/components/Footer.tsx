export function Footer() {
  return (
    <footer className="relative z-10 border-t border-slate-200 py-12 px-8 flex justify-between items-center max-w-[1200px] mx-auto flex-wrap gap-4 dark:border-white/[0.08]">
      <div className="text-xs text-slate-600 dark:text-neutral-400">&copy; 2026 ZeeyaTech. Your data partner for AI.</div>
      <div className="flex gap-6">
        <a href="#" className="text-xs text-slate-600 no-underline transition-colors duration-300 hover:text-slate-900 dark:text-neutral-400 dark:hover:text-white">Privacy Policy</a>
        <a href="#" className="text-xs text-slate-600 no-underline transition-colors duration-300 hover:text-slate-900 dark:text-neutral-400 dark:hover:text-white">Terms of Service</a>
      </div>
    </footer>
  );
}

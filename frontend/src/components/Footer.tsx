import { ArrowUp } from 'lucide-react';

export function Footer() {
  return (
    <footer className="page-width flex flex-wrap items-center justify-between gap-4 py-7 text-sm text-slate-600 dark:text-slate-300">
      <span>&copy; {new Date().getFullYear()} ZeeyaTech</span>
      <a className="flex items-center gap-2 hover:underline" href="#top">Back to top <ArrowUp size={15} /></a>
    </footer>
  );
}

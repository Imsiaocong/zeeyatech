import { ArrowLeft, ArrowUp } from 'lucide-react';

export function Footer({ suppliers }: { suppliers: boolean }) {
  return (
    <footer className="page-width flex flex-wrap items-center justify-between gap-4 py-7 text-sm text-slate-600 dark:text-slate-300">
      <span>&copy; {new Date().getFullYear()} ZeeyaTech</span>
      {!suppliers && <a className="hover:underline" href="#suppliers">Become a supplier</a>}
      <a className="flex items-center gap-2 hover:underline" href="#top">
        {suppliers ? <><ArrowLeft size={15} /> Back to homepage</> : <>Back to top <ArrowUp size={15} /></>}
      </a>
    </footer>
  );
}

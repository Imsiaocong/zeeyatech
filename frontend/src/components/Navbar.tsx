import { useEffect, useRef, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { cn } from '@/lib/utils';

const links = [
  ['#platform', 'Our platform'],
  ['#cases', 'Case studies'],
  ['#partners', 'Partners'],
  ['#suppliers', 'Suppliers'],
  ['#cta', 'Contact'],
];

type NavbarProps = {
  suppliers: boolean;
  isDark: boolean;
  onToggleTheme: () => void;
};

export function Navbar({ isDark, onToggleTheme, suppliers }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function dismiss(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
        menuButton.current?.focus();
      }
    }
    document.addEventListener('keydown', dismiss);
    return () => document.removeEventListener('keydown', dismiss);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/60 bg-white/90 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/90">
      <nav aria-label="Main" className="page-width flex h-[72px] items-center justify-between"
        onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}>
        <a href="#top" onClick={() => setOpen(false)} className="flex items-center gap-2 text-lg min-[375px]:text-2xl font-extrabold tracking-[-.05em]">
          <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true">
            <path fill="#2563eb" d="M1 7 16 0l15 7-15 7Z"/>
            <path fill="#5094ff" d="m1 12 15 7 15-7v5l-15 7-15-7Z"/>
            <path fill="#2563eb" d="m1 21 15 7 15-7v4l-15 7-15-7Z"/>
          </svg>
          <span>Zeeya<span className="text-blue-600 dark:text-blue-400">Tech</span></span>
        </a>
        <button ref={menuButton} type="button" aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open} aria-controls="site-links" onClick={() => setOpen(!open)}
          className="icon-button order-last ml-2 md:hidden">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
        <ul id="site-links" className={cn('absolute inset-x-0 top-full max-h-[calc(100dvh-72px)] flex-col overflow-auto border-b border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950 md:static md:flex md:flex-row md:gap-5 md:overflow-visible md:border-0 md:bg-transparent md:p-0 md:dark:bg-transparent lg:mr-24 lg:gap-9', open ? 'flex' : 'hidden')}>
          {links.map(([href, label]) => (
            <li key={href}>
              <a className="block whitespace-nowrap px-2 py-3 text-sm font-medium text-slate-600 transition-colors hover:text-blue-600 aria-[current=page]:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400 dark:aria-[current=page]:text-blue-400 md:px-0"
                aria-current={suppliers && href === '#suppliers' ? 'page' : undefined}
                href={href} onClick={() => setOpen(false)}>{label}</a>
            </li>
          ))}
        </ul>
        <a href="#cta" onClick={() => setOpen(false)} className="ml-auto mr-2 py-2 text-sm font-medium hover:text-blue-600 md:hidden">Contact</a>
        <button type="button" onClick={onToggleTheme} className="icon-button"
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}>
          {isDark ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </nav>
    </header>
  );
}

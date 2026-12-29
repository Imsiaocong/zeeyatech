import { useEffect, useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';

const email = 'di.wang@zeeyatech.com';
const requestUrl = `mailto:${email}?subject=${encodeURIComponent('Free annotation sample request')}`;

export function SampleContact({ showDetailsLink = false }: { showDetailsLink?: boolean }) {
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    if (!feedback) return;
    const timer = window.setTimeout(() => setFeedback(''), 4000);
    return () => window.clearTimeout(timer);
  }, [feedback]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setFeedback('Copied');
    } catch {
      setFeedback('Select the email address to copy it manually.');
    }
  }

  return (
    <div className={`flex flex-col gap-3 ${showDetailsLink ? 'items-start' : 'items-center'}`}>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <a
          href={requestUrl}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-4 sm:px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700 dark:hover:bg-blue-500"
        >
          <Mail aria-hidden="true" className="size-4 shrink-0" />
          Request a Free Annotation Sample
        </a>
        {showDetailsLink && (
          <a href="#cta" className="text-sm font-semibold text-blue-700 hover:underline dark:text-blue-300">
            How it works
          </a>
        )}
      </div>
      <div className="relative flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
        <a href={`mailto:${email}`} className="select-all underline underline-offset-4 hover:text-blue-600 dark:hover:text-blue-300">
          {email}
        </a>
        <button
          type="button"
          onClick={copyEmail}
          aria-label="Copy email address"
          className="inline-flex items-center gap-1.5 rounded-lg px-2 py-2 font-medium hover:bg-blue-100 dark:hover:bg-white/10"
        >
          {feedback === 'Copied' ? <Check aria-hidden="true" className="size-4" /> : <Copy aria-hidden="true" className="size-4" />}
          {feedback === 'Copied' ? feedback : 'Copy'}
        </button>
        <span role="status" className={feedback === 'Copied' ? 'sr-only' : 'absolute top-full left-0 text-xs'}>
          {feedback}
        </span>
      </div>
    </div>
  );
}

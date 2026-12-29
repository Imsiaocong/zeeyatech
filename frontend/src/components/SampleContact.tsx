import { useEffect, useState } from 'react';
import { ArrowDown, Check, Copy, Mail } from 'lucide-react';

const email = 'di.wang@zeeyatech.com';
const request = new URLSearchParams({
  subject: 'Free annotation sample request',
  body: 'Hello ZeeyaTech,\n\nI would like a free annotation sample.\n\nTask and data type:\nLabeling guidelines:\nOutput format:\nTarget date:\n',
});
const requestUrl = `mailto:${email}?${request.toString().replace(/\+/g, '%20')}`;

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
    <div className="flex flex-col items-start gap-3">
      <div className="flex flex-wrap items-center gap-3">
        <a href={requestUrl} className={showDetailsLink ? 'action action-primary' : 'action bg-white text-blue-950 hover:bg-blue-50'}>
          <Mail aria-hidden="true" className="size-4 shrink-0 max-[359px]:hidden" />
          {showDetailsLink ? 'Get a free pilot' : 'Request a free annotation sample'}
        </a>
        {showDetailsLink && (
          <a className="action action-secondary" href="#cases">Case studies <ArrowDown className="max-[359px]:hidden" size={16} /></a>
        )}
      </div>
      <div className={`relative flex flex-wrap items-center gap-x-2 text-sm ${showDetailsLink ? 'text-slate-600 dark:text-slate-300' : 'text-blue-100'}`}>
        <a href={`mailto:${email}`} className="select-all underline underline-offset-4 hover:no-underline">{email}</a>
        <button type="button" onClick={copyEmail} aria-label="Copy email address"
          className="inline-flex items-center gap-1.5 rounded-lg px-2 py-2 font-medium hover:underline">
          {feedback === 'Copied' ? <Check aria-hidden="true" size={16} /> : <Copy aria-hidden="true" size={16} />}
          {feedback === 'Copied' ? feedback : 'Copy'}
        </button>
        {showDetailsLink && (
          <a href="#cta" className="py-2 font-semibold text-blue-700 hover:underline dark:text-blue-300">How it works</a>
        )}
        <span role="status" className={feedback === 'Copied' ? 'sr-only' : 'absolute top-full left-0 text-xs'}>
          {feedback}
        </span>
      </div>
    </div>
  );
}

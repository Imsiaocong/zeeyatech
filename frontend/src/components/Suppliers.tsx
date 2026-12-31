import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowRight, Check, Copy, Mail, MessageSquareText, UsersRound } from 'lucide-react';
import { composeEmail, email } from '@/lib/contact';

const skills = [
  'Image & video', '3D & LiDAR', 'Text & NLP',
  'Speech & audio', 'Model evaluation', 'Data collection',
];

const field = 'mt-2 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-base font-normal text-slate-950 placeholder:text-slate-400 focus:border-blue-500 dark:border-slate-600 dark:bg-slate-950 dark:text-white';
const label = 'block min-w-0 text-sm font-semibold';

type Draft = { subject: string; body: string };

function ApplicationReview({ draft, edit }: { draft: Draft; edit: () => void }) {
  const message = useRef<HTMLTextAreaElement>(null);
  const [feedback, setFeedback] = useState('');

  async function copy() {
    try {
      await navigator.clipboard.writeText(draft.body);
      setFeedback('Application copied. Paste it into an email and send it to us.');
    } catch {
      message.current?.select();
      setFeedback('Select and copy the message above, then paste it into your email.');
    }
  }

  return (
    <div className="space-y-5">
      <p className="body-copy text-sm">
        Your application is ready to send. Open your email app and press Send, or copy the message into your webmail.
      </p>
      <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
        <dt className="text-slate-500 dark:text-slate-400">To</dt>
        <dd className="select-all break-all font-medium">{email}</dd>
        <dt className="text-slate-500 dark:text-slate-400">Subject</dt>
        <dd className="select-all break-words font-medium">{draft.subject}</dd>
      </dl>
      <textarea ref={message} className={field + ' leading-relaxed'} rows={10} readOnly value={draft.body} aria-label="Application email" />
      <div className="flex flex-wrap items-center gap-3">
        <a className="action action-primary" href={composeEmail(draft.subject, draft.body)}>
          <Mail size={17} />Open email app
        </a>
        <button type="button" className="action action-secondary" onClick={copy}><Copy size={16} />Copy message</button>
      </div>
      <p className="body-copy text-sm empty:hidden" role="status">{feedback}</p>
      <button type="button" onClick={edit} className="flex items-center gap-2 text-sm font-semibold text-blue-700 hover:underline dark:text-blue-300">
        <ArrowLeft size={16} />Edit details
      </button>
    </div>
  );
}

function SupplierForm() {
  const [fullTime, setFullTime] = useState('');
  const [partTime, setPartTime] = useState('');
  const [draft, setDraft] = useState<Draft | null>(null);
  const [error, setError] = useState('');
  const heading = useRef<HTMLHeadingElement>(null);
  const total = Number(fullTime) + Number(partTime);
  const validSize = [Number(fullTime), Number(partTime), total].every(n => Number.isSafeInteger(n) && n >= 0);

  useEffect(() => {
    if (draft) {
      heading.current?.focus({ preventScroll: true });
      heading.current?.scrollIntoView({ block: 'start' });
    }
  }, [draft]);

  function review(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('team')).trim();
    const contact = String(data.get('contact')).trim();
    const areas = data.getAll('expertise').join(', ');
    const notes = String(data.get('notes')).trim();
    if (!validSize || total === 0) {
      setError('Enter at least one full-time or part-time team member.');
      event.currentTarget.querySelector<HTMLInputElement>('[name=fullTime]')?.focus();
      return;
    }
    if (!areas && !notes) {
      setError('Choose an area of expertise or describe your specialty.');
      event.currentTarget.querySelector<HTMLTextAreaElement>('textarea')?.focus();
      return;
    }
    setDraft({
      subject: 'Supplier application — ' + name,
      body: [
        'Hello ZeeyaTech,', '', 'We would like to join your supplier network.', '',
        'Team: ' + name, 'Contact email: ' + contact,
        'Team size: ' + total, 'Full-time: ' + Number(fullTime), 'Part-time: ' + Number(partTime),
        'Areas of expertise: ' + (areas || notes),
        ...(areas && notes ? ['', 'Additional experience:', notes] : []),
      ].join('\r\n'),
    });
  }

  return (
    <div className="preview min-w-0 rounded-[1.35rem] border border-slate-200 bg-white p-5 sm:p-8 dark:border-slate-700 dark:bg-slate-900">
      <h2 ref={heading} tabIndex={-1} className="mb-6 flex scroll-mt-8 items-center gap-3 text-xl font-bold tracking-tight outline-none sm:text-2xl">
        <UsersRound size={23} className="text-blue-600 dark:text-blue-400" />
        {draft ? 'Review your application' : 'Team profile'}
      </h2>
      {/* Keep inputs mounted so applicants can edit a draft without losing their entries. */}
      <form hidden={!!draft} onSubmit={review} onChange={() => setError('')} className="space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className={label}>Team or company name
            <input className={field} name="team" autoComplete="organization" placeholder="Your team" required pattern=".*\S.*" maxLength={100} />
          </label>
          <label className={label}>Contact email
            <input className={field} type="email" name="contact" autoComplete="email" placeholder="you@company.com" required maxLength={254} />
          </label>
        </div>
        <fieldset className="min-w-0">
          <legend className="mb-2 w-full text-sm font-semibold">
            Team size
            <output aria-live="polite" className="float-right font-semibold tabular-nums text-blue-700 dark:text-blue-300">
              {validSize ? total : '–'} total
            </output>
          </legend>
          <div className="grid grid-cols-2 gap-3 rounded-xl bg-slate-50 p-3.5 sm:gap-4 dark:bg-slate-800">
            <label className={label}>Full-time
              <input className={field} type="number" name="fullTime" inputMode="numeric" min="0" step="1" placeholder="0"
                value={fullTime} onChange={(e) => setFullTime(e.target.value)} />
            </label>
            <label className={label}>Part-time
              <input className={field} type="number" name="partTime" inputMode="numeric" min="0" step="1" placeholder="0"
                value={partTime} onChange={(e) => setPartTime(e.target.value)} />
            </label>
          </div>
        </fieldset>
        <fieldset className="min-w-0">
          <legend className="text-sm font-semibold">Areas of expertise</legend>
          <p className="body-copy mb-3 mt-1 text-sm">Select all that apply or describe your specialty below.</p>
          <div className="flex flex-wrap gap-2">
            {skills.map(skill => (
              <label key={skill} className="cursor-pointer">
                <input type="checkbox" name="expertise" value={skill} className="peer sr-only" />
                <span className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-slate-200 px-3 text-sm font-medium text-slate-700 hover:border-blue-400 peer-checked:border-blue-600 peer-checked:bg-blue-600 peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-blue-400 peer-focus-visible:ring-offset-2 dark:border-slate-600 dark:text-slate-200 [&>svg]:hidden peer-checked:[&>svg]:block">
                  <Check size={14} aria-hidden="true" />{skill}
                </span>
              </label>
            ))}
          </div>
          <label className="mt-4 block">
            <span className="sr-only">Other specialties or project experience</span>
            <textarea name="notes" className={field} rows={2} maxLength={500} placeholder="Other specialties, languages or an example project" />
          </label>
        </fieldset>
        {error && <p className="text-sm font-medium text-red-700 dark:text-red-300" role="alert">{error}</p>}
        <button type="submit" className="action action-primary w-full">Review application <ArrowRight size={17} /></button>
      </form>
      {draft && <ApplicationReview draft={draft} edit={() => setDraft(null)} />}
    </div>
  );
}

export function Suppliers() {
  return (
    <section id="suppliers" className="hero relative isolate min-h-[calc(100svh-76px)] overflow-hidden pt-[72px]">
      <div className="page-width grid items-center gap-8 py-10 sm:py-14 lg:grid-cols-[.85fr_1.15fr] lg:gap-[6%] lg:py-16">
        <div className="mx-auto w-full max-w-2xl">
          <p className="eyebrow mb-5">Supplier network</p>
          <h1 className="text-[clamp(2.25rem,5vw,4rem)] font-extrabold leading-[1.08] tracking-[-.055em]">
            Partner with <span className="text-blue-600 dark:text-blue-400">ZeeyaTech</span>
          </h1>
          <p className="body-copy mt-5 text-base sm:text-lg">
            We work with teams that collect, label and review training data. Tell us how many people are on your team and what you do best.
          </p>
          <div className="mt-8 hidden space-y-6 border-t border-slate-200 pt-7 lg:block dark:border-slate-700">
            <div className="flex gap-4">
              <Mail className="mt-1 shrink-0 text-blue-600 dark:text-blue-400" size={20} />
              <div>
                <h2 className="font-semibold">Send your profile by email</h2>
                <p className="body-copy mt-1 text-sm">Review the draft first, then send it from your own inbox.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <MessageSquareText className="mt-1 shrink-0 text-blue-600 dark:text-blue-400" size={20} />
              <div>
                <h2 className="font-semibold">Discuss a project</h2>
                <p className="body-copy mt-1 text-sm">If your skills and capacity match a project, we’ll contact you about the scope, timeline and rates.</p>
              </div>
            </div>
          </div>
          <p className="body-copy mt-3 text-sm lg:hidden">Review your profile and send it by email. We’ll contact you if a project matches your team.</p>
        </div>
        <div className="mx-auto w-full min-w-0 max-w-2xl"><SupplierForm /></div>
      </div>
    </section>
  );
}

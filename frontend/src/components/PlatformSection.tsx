import { ClipboardCheck, FolderKanban, MessagesSquare, UsersRound } from 'lucide-react';

const steps = [
  {
    icon: ClipboardCheck,
    title: 'Agree on a sample',
    text: 'We label a small sample using your guidelines. You check the tricky examples and the export format before the full team starts.',
  },
  {
    icon: UsersRound,
    title: 'Assign each batch',
    text: 'We can screen annotators with a task-specific test and assign batches to those who pass. They can work directly in your tools.',
  },
  {
    icon: MessagesSquare,
    title: 'Resolve edge cases',
    text: 'Your team can publish rules and answer questions in the project workspace. We pin decisions so everyone applies the same standard.',
  },
  {
    icon: FolderKanban,
    title: 'Approve as you go',
    text: 'Scheduled progress reports show how much work is in. Review each batch, flag issues and track accepted totals separately.',
  },
];

export function PlatformSection() {
  return (
    <section id="platform" className="border-y border-slate-200/80 bg-white dark:border-white/10 dark:bg-slate-950">
      <div className="page-width section-space">
        <p className="eyebrow mb-4">Our in-house platform</p>
        <h2 className="section-title">How we manage your project</h2>
        <p className="body-copy mt-4 max-w-3xl text-base sm:text-lg">
          We built our platform to keep every submission, decision and approval with its project.
          When an assignment changes hands, we can reassign just the unfinished work and keep your previous approvals intact.
        </p>
        <ol className="mt-10 grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <li key={title}>
              <div className="mb-5 flex items-center gap-4 text-blue-600 dark:text-blue-400">
                <Icon size={27} strokeWidth={1.7} aria-hidden="true" />
                <span className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
                <span className="font-mono text-xs font-medium tracking-wider" aria-hidden="true">0{i + 1}</span>
              </div>
              <h3 className="mb-2 text-xl font-bold tracking-tight">{title}</h3>
              <p className="body-copy text-[15px]">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

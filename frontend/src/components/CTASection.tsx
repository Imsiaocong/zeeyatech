import { SampleContact } from '@/components/SampleContact';

export function CTASection() {
  return (
    <section id="cta" className="relative z-10 text-center py-24 sm:py-32 px-5">
      <h2 className="text-[clamp(2rem,4vw,3rem)] font-black tracking-tight leading-tight mb-4">
        Try Before You Commit
      </h2>
      <p className="text-slate-600 dark:text-slate-300 max-w-xl mx-auto leading-relaxed">
        Email us a small sample of your data and your annotation guidelines.
        If you have a labeled example, include it too.
        We'll annotate your sample for free and send it back for your review.
      </p>
      <p className="mt-4 mb-8 text-sm font-semibold">
        No registration required. No commitment.
      </p>
      <SampleContact />
    </section>
  );
}

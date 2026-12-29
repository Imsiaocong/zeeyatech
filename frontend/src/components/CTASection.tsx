import { SampleContact } from './SampleContact';

export function CTASection() {
  return (
    <section id="cta" className="relative overflow-hidden bg-blue-950 text-white">
      <div className="page-width section-space grid items-center gap-8 lg:grid-cols-[1fr_auto]">
        <div>
          <h2 className="section-title">Start with a free annotation pilot</h2>
          <p className="mt-4 max-w-[40rem] leading-relaxed text-blue-100">
            Email us a small sample of your data and your annotation guidelines.
            Include a labeled example if you have one. We’ll annotate the sample for free
            and send it back in your requested format for review.
          </p>
          <p className="mt-4 text-sm font-semibold">No registration required. No commitment.</p>
        </div>
        <SampleContact />
      </div>
    </section>
  );
}

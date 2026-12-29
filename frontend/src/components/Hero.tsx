import { SampleContact } from './SampleContact';
import { ProjectPreview } from './ProjectPreview';

export function Hero() {
  return (
    <section className="hero relative isolate overflow-hidden pt-[72px]">
      <div className="page-width grid items-center gap-9 py-12 sm:gap-12 sm:py-20 lg:min-h-[min(740px,calc(100svh-72px))] lg:grid-cols-[1.03fr_1fr] lg:gap-[4%] lg:py-24">
        <div className="mx-auto max-w-2xl lg:mx-0">
          <p className="eyebrow mb-6">Data services for AI teams</p>
          <h1 className="text-[clamp(2rem,10.2vw,4.6rem)] font-extrabold leading-[1.07] tracking-[-.06em] lg:text-[clamp(3rem,4.85vw,4.25rem)]">
            Data annotation,<br />
            <span className="text-blue-600 dark:text-blue-400">managed for you.</span>
          </h1>
          <p className="body-copy mb-8 mt-6 max-w-[32rem] text-base sm:text-lg">
            Our team collects, labels and reviews your training data.
            Use our project management platform to track progress, clarify labeling rules and approve each batch as it arrives.
          </p>
          <SampleContact showDetailsLink />
        </div>
        <ProjectPreview />
      </div>
    </section>
  );
}

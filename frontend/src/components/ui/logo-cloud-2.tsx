import { PlusIcon } from 'lucide-react';

import { cn } from '@/lib/utils';

export type Logo = {
  src: string;
  alt: string;
  imageClass?: string;
};

type LogoCloudProps = React.ComponentProps<'ul'> & {
  logos: Logo[];
};

export function LogoCloud({ logos, className, ...props }: LogoCloudProps) {
  return (
    <ul
      className={cn(
        'grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-px border border-slate-200 bg-slate-200 dark:border-white/15 dark:bg-white/15',
        className
      )}
      {...props}
    >
      {logos.map((logo, index) => (
        <li
          key={logo.alt}
          className="relative flex flex-col items-center gap-3 bg-white px-2 py-6 sm:px-4 sm:py-8 dark:bg-neutral-950"
        >
          <div className="flex h-20 w-28 max-w-full items-center justify-center overflow-hidden rounded-lg bg-white sm:h-24 sm:w-36">
            <img
              src={logo.src}
              alt={logo.alt}
              loading="lazy"
              className={cn('h-16 w-[88%] select-none object-contain sm:h-20', logo.imageClass)}
            />
          </div>
          <span aria-hidden="true" className="text-balance text-center text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200">
            {logo.alt}
          </span>
          <PlusIcon
            aria-hidden="true"
            strokeWidth={1}
            className={cn(
              'absolute -bottom-3 -right-3 z-10 size-6 bg-white text-slate-400 dark:bg-neutral-950 dark:text-neutral-500',
              index % 2 === 1 || index >= logos.length - 2 ? 'hidden' : 'block',
              index % 3 === 2 || index >= logos.length - 3 ? 'sm:hidden' : 'sm:block',
              index % 4 === 3 || index >= logos.length - 4 ? 'lg:hidden' : 'lg:block'
            )}
          />
        </li>
      ))}
    </ul>
  );
}

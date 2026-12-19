import {type Ref} from 'react';
import {hero} from '../content';

/**
 * The hero frame's type: an eyebrow, the headline and intro line, and two
 * actions. A soft shadow sits under the type so it reads over the film.
 * Every `[data-out]` node is blurred away by the Stage as the camera moves.
 */
export function HeroCopy({ref}: {ref?: Ref<HTMLDivElement>}) {
  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 z-10">
      <div
        data-out
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(60%_70%_at_0%_20%,rgb(11_12_14/0.72),transparent_70%),radial-gradient(45%_35%_at_0%_100%,rgb(11_12_14/0.65),transparent_75%)]"
      />

      <div className="absolute inset-x-0 top-0 mx-auto max-w-[1680px] px-5 pt-[clamp(124px,20vh,210px)] md:px-10">
        <p data-out className="label text-blue">
          {hero.eyebrow}
        </p>
        <h1
          data-out
          className="display mt-4 max-w-[18ch] text-bone max-md:text-[clamp(32px,8.6vw,48px)] md:text-[clamp(40px,4.4vw,78px)]"
        >
          {hero.title}
        </h1>
      </div>

      <div className="relative mx-auto flex h-full max-w-[1680px] items-end justify-between gap-10 px-5 pb-8 md:px-10 md:pb-12">
        <p data-out className="max-w-[36ch] text-[14px] leading-[1.55] text-bone/75 md:text-[15px]">
          {hero.body}
        </p>
        <div data-out className="pointer-events-auto flex shrink-0 items-center gap-3 max-md:hidden">
          <a href={hero.ctaPrimary.href} className="label rounded-full bg-bone px-6 py-3.5 text-ink transition-opacity hover:opacity-85">
            {hero.ctaPrimary.label}
          </a>
          <a
            href={hero.ctaSecondary.href}
            className="label rounded-full border border-bone/25 px-6 py-3.5 text-bone transition-colors hover:border-bone/50"
          >
            {hero.ctaSecondary.label}
          </a>
        </div>
      </div>
    </div>
  );
}

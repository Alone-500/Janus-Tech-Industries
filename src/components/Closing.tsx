import type {CSSProperties} from 'react';
import {closing, products} from '../content';
import {contactStore} from '../lib/contact';
import {useReveals} from '../hooks/useReveals';

/**
 * After the film unpins: a paper-light sheet with rounded shoulders rises
 * over the last frame, summarising both concepts and pointing at Products.
 */
export function Closing() {
  const ref = useReveals<HTMLElement>();

  return (
    <section
      ref={ref}
      id="products"
      className="relative z-10 -mt-[12svh] rounded-t-[clamp(28px,4vw,64px)] bg-paper px-5 pt-[clamp(72px,12vh,140px)] pb-[clamp(64px,10vh,120px)] text-ink md:px-10"
    >
      <div className="mx-auto max-w-[1680px]">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p data-reveal className="label text-blue-deep">
              Two concepts, one direction
            </p>
            <h2 data-reveal style={{'--d': '80ms'} as CSSProperties} className="display mt-4 text-[clamp(44px,7.6vw,128px)]">
              {closing.title}
            </h2>
          </div>
        </div>

        <ul className="mt-[clamp(40px,8vh,96px)] grid gap-6 md:grid-cols-2 md:gap-6" id="h1geo">
          {products.map((p, i) => (
            <li
              key={p.id}
              id={p.id === 'h1' ? 'h1' : 'geoenergy'}
              data-reveal
              style={{'--d': `${i * 110}ms`} as CSSProperties}
              className="rounded-[24px] bg-ink p-7 text-bone md:p-9"
            >
              <p className="label text-blue">{p.kicker}</p>
              <p className="display mt-2 text-[clamp(30px,2.8vw,46px)]">{p.name}</p>
              <p className="mt-1 text-[13px] font-medium text-bone/70">{p.tag}</p>
              <p className="mt-3 max-w-[48ch] text-[13.5px] leading-[1.6] text-bone/60">{p.blurb}</p>
              <p className="mt-4 text-[11.5px] text-bone/35">{p.note}</p>
            </li>
          ))}
        </ul>

        <div
          data-reveal
          className="mt-[clamp(40px,7vh,80px)] flex flex-col gap-6 rounded-[28px] bg-ink px-6 py-6 text-bone md:flex-row md:items-center md:justify-between md:px-10 md:py-7"
        >
          <p className="display text-[28px] md:text-[32px]">Want to know more?</p>
          <button type="button" onClick={() => contactStore.setOpen(true)} className="label h-13 rounded-full bg-blue px-8 py-4 text-ink">
            {closing.cta.label}
          </button>
        </div>
      </div>
    </section>
  );
}

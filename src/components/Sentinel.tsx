import type {CSSProperties} from 'react';
import {sentinel} from '../content';
import {useReveals} from '../hooks/useReveals';

export function Sentinel() {
  const ref = useReveals<HTMLElement>();
  return (
    <section ref={ref} id="sentinel" className="bg-paper px-5 py-[clamp(64px,10vh,120px)] text-ink md:px-10">
      <div className="mx-auto max-w-[1680px]">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p data-reveal className="label text-blue-deep">
              {sentinel.kicker}
            </p>
            <h2 data-reveal style={{'--d': '80ms'} as CSSProperties} className="display mt-4 text-[clamp(38px,6vw,84px)]">
              {sentinel.title}
            </h2>
          </div>
          <p data-reveal style={{'--d': '160ms'} as CSSProperties} className="max-w-[40ch] text-[14px] leading-[1.6] text-ink/60 md:col-span-5 md:justify-self-end">
            {sentinel.body}
          </p>
        </div>

        <ul className="mt-[clamp(40px,7vh,88px)] grid gap-5 md:grid-cols-3">
          {sentinel.features.map((f, i) => (
            <li
              key={f.title}
              data-reveal
              style={{'--d': `${i * 110}ms`} as CSSProperties}
              className="rounded-[22px] border border-ink/10 bg-ink/[0.02] p-7"
            >
              <p className="display text-[24px]">{f.title}</p>
              <p className="mt-2 text-[13.5px] leading-[1.6] text-ink/55">{f.body}</p>
            </li>
          ))}
        </ul>

        <p data-reveal className="mt-8 text-[11.5px] text-ink/40">
          {sentinel.note}
        </p>
      </div>
    </section>
  );
}

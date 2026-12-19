import type {CSSProperties} from 'react';
import {security} from '../content';
import {useReveals} from '../hooks/useReveals';

export function Security() {
  const ref = useReveals<HTMLElement>();
  return (
    <section ref={ref} id="security" className="bg-ink px-5 py-[clamp(64px,10vh,120px)] text-bone md:px-10">
      <div className="mx-auto max-w-[1680px]">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p data-reveal className="label text-blue">
              {security.kicker}
            </p>
            <h2 data-reveal style={{'--d': '80ms'} as CSSProperties} className="display mt-4 text-[clamp(38px,6vw,84px)]">
              {security.title}
            </h2>
          </div>
          <p data-reveal style={{'--d': '160ms'} as CSSProperties} className="max-w-[40ch] text-[14px] leading-[1.6] text-bone/60 md:col-span-5 md:justify-self-end">
            {security.body}
          </p>
        </div>

        <ul className="mt-[clamp(40px,7vh,88px)] grid gap-5 md:grid-cols-3">
          {security.services.map((s, i) => (
            <li
              key={s.title}
              data-reveal
              style={{'--d': `${i * 110}ms`} as CSSProperties}
              className="rounded-[22px] border border-bone/10 bg-bone/[0.03] p-7"
            >
              <p className="display text-[24px]">{s.title}</p>
              <p className="mt-2 text-[13.5px] leading-[1.6] text-bone/55">{s.body}</p>
            </li>
          ))}
        </ul>

        <div data-reveal className="mt-[clamp(40px,7vh,88px)] grid gap-4 md:grid-cols-4">
          {security.process.map((p, i) => (
            <div key={p.step} className="flex items-center gap-3">
              <span className="label flex size-9 shrink-0 items-center justify-center rounded-full border border-bone/20 text-bone/60">
                {i + 1}
              </span>
              <div>
                <p className="text-[14px] font-medium text-bone">{p.step}</p>
                <p className="text-[12px] text-bone/45">{p.body}</p>
              </div>
            </div>
          ))}
        </div>

        <p data-reveal className="mt-8 text-[11.5px] text-bone/35">
          {security.note}
        </p>
      </div>
    </section>
  );
}

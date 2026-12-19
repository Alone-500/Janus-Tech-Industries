import {founder} from '../content';
import {useReveals} from '../hooks/useReveals';

/** Deliberately sparse — the founder's photo and note are added later. */
export function Founder() {
  const ref = useReveals<HTMLElement>();
  return (
    <section ref={ref} id="founder" className="bg-paper px-5 py-[clamp(56px,9vh,110px)] text-ink md:px-10">
      <div className="mx-auto max-w-[1680px]">
        <div className="grid items-center gap-8 md:grid-cols-12">
          <div
            data-reveal
            aria-hidden
            className="flex aspect-square items-center justify-center rounded-[22px] border border-dashed border-ink/15 text-center md:col-span-3"
          >
            <p className="label text-ink/30">Photo to come</p>
          </div>
          <div className="md:col-span-9">
            <p data-reveal className="label text-blue-deep">
              {founder.kicker}
            </p>
            <h2 data-reveal className="display mt-3 text-[clamp(28px,4vw,52px)]">
              {founder.title}
            </h2>
            <p data-reveal className="mt-3 max-w-[60ch] text-[14px] leading-[1.6] text-ink/55">
              {founder.body}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

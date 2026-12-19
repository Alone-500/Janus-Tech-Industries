import {footer, nav} from '../content';
import {contactStore} from '../lib/contact';
import {useFitText} from '../hooks/useFitText';
import {useReveals} from '../hooks/useReveals';

export function Footer() {
  const ref = useReveals<HTMLElement>();
  const word = useFitText<HTMLSpanElement>();

  return (
    <footer ref={ref} className="relative overflow-hidden bg-ink px-5 pt-[clamp(56px,9vh,110px)] pb-8 text-bone md:px-10">
      <div className="mx-auto max-w-[1680px]">
        <div className="grid gap-10 md:grid-cols-12">
          <div data-reveal className="md:col-span-7">
            <p className="display text-[clamp(30px,3.2vw,48px)]">
              Let's talk <span className="text-blue">products</span>
            </p>
            <button
              type="button"
              onClick={() => contactStore.setOpen(true)}
              className="label mt-6 inline-flex rounded-full bg-bone px-6 py-3.5 text-ink"
            >
              Talk to the team
            </button>
          </div>
          <nav data-reveal className="md:col-span-5 md:justify-self-end" aria-label="Footer">
            <p className="label text-bone/40">Sections</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5">
              {nav.map((n) => (
                <li key={n.label}>
                  <a href={n.href} className="text-[13.5px] text-bone/75 transition-colors hover:text-blue">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-[clamp(48px,9vh,100px)]" aria-hidden>
          <span ref={word} className="display inline-block leading-[0.8] whitespace-nowrap text-bone">
            JANUS
          </span>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-bone/10 pt-6 text-[11.5px] text-bone/35 md:flex-row md:justify-between">
          <p>© 2026 Janus Tech Industries</p>
          <p className="max-w-[60ch]">{footer.note}</p>
        </div>
      </div>
    </footer>
  );
}

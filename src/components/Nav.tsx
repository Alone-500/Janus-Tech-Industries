import {nav} from '../content';
import {contactStore} from '../lib/contact';
import {scrollToHash} from '../lib/scroll';

/**
 * Thin top bar, white in `mix-blend-difference` so it reads over both the
 * dark film and the lighter sections below.
 */
export function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 text-white mix-blend-difference">
      <div className="mx-auto flex h-16 max-w-[1680px] items-center justify-between px-5 md:h-20 md:px-10">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            scrollToHash('#top');
          }}
          className="flex items-baseline gap-3"
          aria-label="Janus Tech Industries home"
        >
          <span className="display text-[20px] tracking-[0.1em] md:text-[22px]">JANUS</span>
        </a>

        <nav className="flex items-center gap-7 max-md:hidden" aria-label="Primary">
          {nav.map((n) => (
            <a
              key={n.label}
              href={n.href}
              onClick={(e) => {
                e.preventDefault();
                scrollToHash(n.href);
              }}
              className="group relative text-[12.5px] tracking-[0.02em] text-white/80 transition-colors hover:text-white"
            >
              {n.label}
              <span className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-0 bg-white transition-transform duration-500 ease-silk group-hover:origin-left group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => contactStore.setOpen(true)}
          className="label rounded-full border border-white/30 px-4 py-2 text-white/90 hover:border-white/60 hover:text-white"
        >
          Talk to us
        </button>
      </div>
    </header>
  );
}

import {type Ref} from 'react';
import {products, type Product} from '../content';

type Props = {product: Product; side: 'left' | 'right'; ref?: Ref<HTMLElement>};

const INDEX: Record<Product['id'], string> = {h1: '01', geo: '02'};

/**
 * The info panel that slides in once the camera has landed on a product.
 * Desktop: a full-height panel from the left or right edge (the Stage
 * narrows the film so the model stays in view). Phones: a bottom sheet.
 * The Stage drives `transform` and the `[data-k]` stagger directly.
 *
 * HYDRA H1 additionally carries a short real walkaround clip of the
 * concept model as a supplementary close-up, beneath the rendered turntable.
 */
export function ProductCard({product, side, ref}: Props) {
  return (
    <aside
      ref={ref}
      aria-label={`${product.name} — details`}
      style={{visibility: 'hidden'}}
      className={`absolute z-30 flex flex-col overflow-y-auto bg-paper text-ink will-change-transform
        max-md:inset-x-0 max-md:bottom-0 max-md:h-[72svh] max-md:rounded-t-[26px] max-md:px-5 max-md:pt-5 max-md:pb-6
        md:inset-y-0 md:w-[clamp(400px,38vw,600px)] md:px-[clamp(28px,3vw,52px)] md:pt-24 md:pb-[clamp(20px,3vh,36px)]
        ${side === 'left' ? 'md:left-0' : 'md:right-0'}`}
    >
      <div data-k className="label flex items-center justify-between text-ink/45">
        <span>
          N°{INDEX[product.id]} <span className="text-ink/25">/ 0{products.length}</span>
        </span>
        <span>{product.kicker}</span>
      </div>

      <h3 data-k className="display mt-[clamp(10px,2.4vh,22px)] text-[clamp(32px,3.6vw,56px)] max-md:text-[34px]">
        {product.name}
      </h3>
      <p data-k className="mt-1 text-[13px] font-medium text-ink/70">
        {product.tag}
      </p>

      <p data-k className="mt-3 max-w-[46ch] text-[13px] leading-[1.55] text-ink/55">
        {product.blurb}
      </p>

      {product.id === 'h1' ? (
        <div data-k className="relative mt-[clamp(12px,2.4vh,22px)] overflow-hidden rounded-[18px] bg-ink">
          <video
            src={`${import.meta.env.BASE_URL}video/hydra-h1-walkaround.mp4`}
            muted
            loop
            playsInline
            autoPlay
            preload="metadata"
            className="aspect-video w-full object-cover"
          />
          <span className="label absolute bottom-3 left-4 text-bone/60">Walkaround — concept render</span>
        </div>
      ) : null}

      <dl data-k className="mt-4 grid grid-cols-1 gap-2.5 border-t border-ink/10 pt-3">
        {product.specs.map((s) => (
          <div key={s.label} className="flex items-baseline justify-between gap-4">
            <dt className="label shrink-0 text-ink/40">{s.label}</dt>
            <dd className="text-right text-[12.5px] font-medium text-ink/80">{s.value}</dd>
          </div>
        ))}
      </dl>

      <p data-k className="mt-4 text-[11.5px] leading-[1.5] text-ink/40">{product.note}</p>
    </aside>
  );
}

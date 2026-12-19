import {FRAME_COUNT, type SceneName} from './frames';
import {clamp, easeOutCubic, range, smoothstep} from './math';

/**
 * The pinned stage is one continuous move across two products: a crane
 * through the HYDRA H1 hydrogen car, then a crane through the HYDRA
 * GEOENERGY plant — each one scrubbing its own 48-frame camera move rendered
 * offline from the real GLB models. `u` is scroll progress through the
 * pinned stage, 0 to 1.
 */

export const WINDOWS = {
  heroOut: [0.0, 0.05] as [number, number],
  h1HoldIn: [0.05, 0.08] as [number, number],
  h1Scrub: [0.08, 0.34] as [number, number],
  h1Hold: [0.34, 0.42] as [number, number],
  geoHoldIn: [0.42, 0.45] as [number, number],
  geoScrub: [0.45, 0.7] as [number, number],
  geoHold: [0.7, 0.78] as [number, number],
  rewind: [0.78, 0.84] as [number, number],
  wide: [0.84, 0.9] as [number, number],
  outroIn: [0.9, 0.96] as [number, number],
};

export type CardWindow = {inA: number; inB: number; outA: number; outB: number; side: 'left' | 'right'};

export const CARDS: CardWindow[] = [
  {inA: WINDOWS.h1Hold[0] - 0.015, inB: WINDOWS.h1Hold[0] + 0.015, outA: WINDOWS.h1Hold[1] - 0.01, outB: WINDOWS.h1Hold[1] + 0.02, side: 'right'},
  {inA: WINDOWS.geoHold[0] - 0.015, inB: WINDOWS.geoHold[0] + 0.015, outA: WINDOWS.geoHold[1] - 0.01, outB: WINDOWS.geoHold[1] + 0.02, side: 'left'},
];

/** 0 → 1 as the card slides in (eased out), 1 → 0 as it leaves (eased in). */
export function cardAmount(u: number, w: CardWindow): number {
  if (u <= w.inA || u >= w.outB) return 0;
  if (u < w.inB) return easeOutCubic(range(u, w.inA, w.inB));
  if (u <= w.outA) return 1;
  const t = range(u, w.outA, w.outB);
  return 1 - t * t * t;
}

export const holdAmount = (u: number, w: CardWindow) => clamp((u - w.inA) / (w.outB - w.inA));

export const HERO_OUT: [number, number] = WINDOWS.heroOut;
export const OUTRO_IN: [number, number] = WINDOWS.outroIn;

const FRAME_MAX = FRAME_COUNT - 1;

/** Which scene is on screen, and which of its 48 frames, for a given `u`. */
export function sceneAt(u: number): {scene: SceneName; frame: number} {
  if (u < WINDOWS.h1Hold[1]) {
    if (u < WINDOWS.h1Scrub[0]) return {scene: 'h1', frame: 0};
    if (u < WINDOWS.h1Scrub[1]) {
      const t = smoothstep(range(u, WINDOWS.h1Scrub[0], WINDOWS.h1Scrub[1]));
      return {scene: 'h1', frame: t * FRAME_MAX};
    }
    return {scene: 'h1', frame: FRAME_MAX};
  }
  if (u < WINDOWS.geoHold[1]) {
    if (u < WINDOWS.geoScrub[0]) return {scene: 'geo', frame: 0};
    if (u < WINDOWS.geoScrub[1]) {
      const t = smoothstep(range(u, WINDOWS.geoScrub[0], WINDOWS.geoScrub[1]));
      return {scene: 'geo', frame: t * FRAME_MAX};
    }
    return {scene: 'geo', frame: FRAME_MAX};
  }
  if (u < WINDOWS.rewind[1]) {
    // Fast rewind of the H1 shot back to its wide opening frame.
    const t = smoothstep(range(u, WINDOWS.rewind[0], WINDOWS.rewind[1]));
    return {scene: 'h1', frame: (1 - t) * FRAME_MAX};
  }
  return {scene: 'h1', frame: 0};
}

/** Active card index for a given `u`, or -1. */
export function activeCard(u: number): {index: number; amount: number} {
  let active = -1;
  let activeE = 0;
  CARDS.forEach((w, i) => {
    const e = cardAmount(u, w);
    if (e > activeE) {
      activeE = e;
      active = i;
    }
  });
  return {index: active, amount: activeE};
}

/** Chapter rail state: -1 outside the stage, else the product index. */
export function chapterAt(u: number): number {
  if (u < 0.1 || u > 0.92) return -1;
  return u < WINDOWS.h1Hold[1] + 0.02 ? 0 : 1;
}

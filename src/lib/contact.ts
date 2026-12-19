import {useEffect, useState} from 'react';

/** Tiny open/closed store for the contact sheet, shared across Nav/Hero/Closing CTAs. */
let open = false;
const listeners = new Set<() => void>();

export const contactStore = {
  setOpen(v: boolean) {
    open = v;
    listeners.forEach((fn) => fn());
  },
};

export function useContactOpen(): boolean {
  const [, force] = useState(0);
  useEffect(() => {
    const fn = () => force((n) => n + 1);
    listeners.add(fn);
    return () => {
      listeners.delete(fn);
    };
  }, []);
  return open;
}

declare global {
  interface Window {
    /** Filled in once real contact details exist; both empty is a valid, honest state. */
    JANUS_CONTACT?: {whatsapp?: string; email?: string};
  }
}

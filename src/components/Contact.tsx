import {useEffect, useMemo, useState} from 'react';
import {contactStore, useContactOpen} from '../lib/contact';

const TOPICS = ['HYDRA H1', 'HYDRA GEOENERGY', 'Sentinel', 'Security services', 'Something else'];

/**
 * A contact sheet rather than a form that posts somewhere that doesn't
 * exist yet: it builds a draft message and hands it to WhatsApp or email
 * when those are configured (`window.JANUS_CONTACT`), and offers a copy
 * button either way. Leaving both unset is an honest, working state.
 */
export function Contact() {
  const open = useContactOpen();
  const [topic, setTopic] = useState(TOPICS[0]);
  const [name, setName] = useState('');
  const [edited, setEdited] = useState(false);
  const [draftMsg, setDraftMsg] = useState('');
  const [note, setNote] = useState('');

  const cfg = typeof window !== 'undefined' ? window.JANUS_CONTACT || {} : {};
  const digits = useMemo(() => String(cfg.whatsapp || '').replace(/\D/g, ''), [cfg.whatsapp]);
  const email = String(cfg.email || '').trim();

  const draft = (t: string, who: string) =>
    `Hello Janus Tech Industries, I would like to talk about: ${t.toLowerCase()}.` +
    (who ? `\n\nMy name is ${who}.` : '') +
    '\n\n';

  useEffect(() => {
    if (!edited) setDraftMsg(draft(topic, name));
  }, [topic, name, edited]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && contactStore.setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const waHref = digits ? `https://wa.me/${digits}?text=${encodeURIComponent(draftMsg)}` : undefined;
  const mailHref = email
    ? `mailto:${email}?subject=${encodeURIComponent(`Janus Tech Industries: ${topic}`)}&body=${encodeURIComponent(draftMsg)}`
    : undefined;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(draftMsg);
      setNote('Message copied.');
    } catch {
      setNote('Select the message above and copy it with your keyboard.');
    }
  };

  return (
    <>
      <div
        aria-hidden
        onClick={() => contactStore.setOpen(false)}
        className={`fixed inset-0 z-50 bg-ink/60 backdrop-blur-[2px] transition-opacity duration-500 ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Talk to the team"
        data-lenis-prevent
        className={`fixed inset-x-0 bottom-0 z-50 mx-auto max-w-[560px] rounded-t-[26px] bg-paper p-6 text-ink transition-transform duration-500 ease-drawer md:top-1/2 md:bottom-auto md:w-full md:-translate-y-1/2 md:rounded-[26px] md:p-8 ${
          open ? 'translate-y-0' : 'translate-y-full md:translate-y-[120%]'
        }`}
      >
        <div className="flex items-center justify-between">
          <p className="display text-[26px]">Talk to the team</p>
          <button type="button" onClick={() => contactStore.setOpen(false)} className="label text-ink/50 hover:text-ink">
            Close ✕
          </button>
        </div>

        <label className="label mt-5 block text-ink/45">
          What's this about
          <select
            value={topic}
            onChange={(e) => {
              setTopic(e.target.value);
              setEdited(false);
            }}
            className="mt-1.5 block w-full rounded-xl border border-ink/15 bg-transparent px-3 py-2.5 text-[14px] font-normal normal-case tracking-normal text-ink"
          >
            {TOPICS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </label>

        <label className="label mt-3 block text-ink/45">
          Your name (optional)
          <input
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setEdited(false);
            }}
            className="mt-1.5 block w-full rounded-xl border border-ink/15 bg-transparent px-3 py-2.5 text-[14px] font-normal normal-case tracking-normal text-ink"
          />
        </label>

        <label className="label mt-3 block text-ink/45">
          Message
          <textarea
            value={draftMsg}
            onChange={(e) => {
              setDraftMsg(e.target.value);
              setEdited(true);
            }}
            rows={4}
            className="mt-1.5 block w-full resize-none rounded-xl border border-ink/15 bg-transparent px-3 py-2.5 text-[13.5px] leading-[1.5] font-normal normal-case tracking-normal text-ink"
          />
        </label>

        <div className="mt-4 flex flex-wrap gap-3">
          {waHref && (
            <a href={waHref} target="_blank" rel="noreferrer" className="label rounded-full bg-ink px-5 py-3 text-bone">
              WhatsApp
            </a>
          )}
          {mailHref && (
            <a href={mailHref} className="label rounded-full border border-ink/20 px-5 py-3 text-ink">
              Email
            </a>
          )}
          <button type="button" onClick={copy} className="label rounded-full border border-ink/20 px-5 py-3 text-ink">
            Copy message
          </button>
        </div>
        <p className="mt-3 text-[11.5px] text-ink/40">
          {note || (!waHref && !mailHref ? 'Direct messaging is being set up — copy your message and send it to us once it is.' : 'This opens your own WhatsApp or mail app with the message filled in.')}
        </p>
      </div>
    </>
  );
}

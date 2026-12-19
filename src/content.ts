/**
 * All copy lives here, in one place, so nothing in a component is invented
 * on the fly. Every claim below is the honest, concept-stage description
 * Janus itself gave for these projects — no stats, capacities or
 * testimonials are asserted that weren't already true of the source site.
 */

export const nav = [
  {label: 'Products', href: '#products'},
  {label: 'Energy', href: '#geoenergy'},
  {label: 'H1', href: '#h1'},
  {label: 'Sentinel', href: '#sentinel'},
  {label: 'Security', href: '#security'},
];

export const hero = {
  eyebrow: 'Janus Tech Industries',
  title: 'Software, security testing and ideas that solve real problems.',
  body: 'Janus Tech Industries builds software products, tests software and AI systems the way an attacker would, and protects the servers they run on.',
  ctaPrimary: {label: 'Explore products', href: '#products'},
  ctaSecondary: {label: 'Talk to the team', href: '#contact'},
};

export type Product = {
  id: 'h1' | 'geo';
  kicker: string;
  name: string;
  tag: string;
  blurb: string;
  specs: {label: string; value: string}[];
  note: string;
};

export const products: Product[] = [
  {
    id: 'h1',
    kicker: 'Concept',
    name: 'HYDRA H1',
    tag: 'Hydrogen fuel-cell car',
    blurb:
      'A hydrogen fuel-cell car concept. It carries its own hydrogen tanks and fuel cell — the hydrogen is what GEOENERGY is designed to make.',
    specs: [
      {label: 'Power', value: 'Hydrogen fuel cell'},
      {label: 'Storage', value: 'Onboard hydrogen tanks'},
      {label: 'Stage', value: 'Concept — no performance figures asserted'},
    ],
    note: 'Shown down to its parts — hydrogen and fuel cell, battery and electrical, drivetrain, thermal, chassis and body.',
  },
  {
    id: 'geo',
    kicker: 'Concept',
    name: 'HYDRA GEOENERGY',
    tag: 'Geothermal + green-hydrogen plant',
    blurb:
      'A geothermal water-treatment and green-hydrogen facility concept. Heat from the ground makes power, clean water and hydrogen on one site.',
    specs: [
      {label: 'Input', value: 'Geothermal heat'},
      {label: 'Output', value: 'Power, clean water, hydrogen'},
      {label: 'Stage', value: 'Concept — massing study, no capacities asserted'},
    ],
    note: 'Concept stage: a massing study. No capacities or safety distances are asserted.',
  },
];

export const sentinel = {
  kicker: 'Demo',
  title: 'Sentinel keeps a stolen phone findable.',
  body: 'A phone-protection concept. Report a device stolen, see its last known location, get alerted when the SIM is removed, and keep its identity through a factory reset. You can also check a used phone before buying it.',
  note: 'Try the demo; everything in it is simulated.',
  features: [
    {
      title: 'Report and recover',
      body: 'Flag the phone, lock it remotely, and request a new location fix.',
    },
    {
      title: 'Survives a reset',
      body: 'The identity persists, so a wiped phone still asks for its owner.',
    },
    {
      title: 'Check before you buy',
      body: 'Look up a used phone and see if it has an active theft report.',
    },
  ],
};

export const security = {
  kicker: 'Security',
  title: 'Break it before someone else does.',
  body: 'A team of red teamers and penetration testers who attack software and AI systems the way a real adversary would, then help close what they find. The same team protects the servers those systems run on.',
  services: [
    {
      title: 'Red teaming',
      body: 'Realistic, goal-driven attack simulations against your people, process and systems.',
    },
    {
      title: 'Penetration testing',
      body: 'Software and AI systems tested for the flaws attackers look for first, including model and prompt abuse.',
    },
    {
      title: 'Server protection',
      body: 'Hardening and monitoring for the machines that keep your product online.',
    },
  ],
  process: [
    {step: 'Scope', body: 'Agree targets and rules'},
    {step: 'Probe', body: 'Map the attack surface'},
    {step: 'Exploit', body: 'Prove what is reachable'},
    {step: 'Fix', body: 'Report and retest'},
  ],
  note: 'Process shown is a placeholder; the final method will be confirmed.',
};

export const founder = {
  kicker: 'Founder',
  title: 'A note from the founder will live here.',
  body: 'Why Janus exists, what it builds, and the problems it intends to solve for the people who use it — coming soon.',
};

export const outro = {
  line1: 'Two ideas.',
  line2: 'One company.',
};

export const closing = {
  title: 'Let us build the next thing.',
  cta: {label: 'Talk to the team', href: '#contact'},
};

export const footer = {
  note: 'Demo build with placeholder content. Contact details, copy and models will be added.',
};

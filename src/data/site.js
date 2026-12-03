/* =========================================================
   SITE COPY — everything that isn't a video lives here.
   Text from reference/original.html + docs/BRIEF.md.
   ========================================================= */

export const STUDIO = {
  name: 'Paperboat Design Studios',
  legalName: 'Paperboat Design Studios Pvt. Ltd.',
  wordmark: 'PAPERBOAT',
  wordmarkSub: 'DESIGN STUDIOS PVT LTD',
  city: 'Mumbai, India',
  founded: 2011,
};

export const CONTACT = {
  email: 'contact@paperboatstudios.co',
  phoneDisplay: '+91 82912 44233',
  phoneTel: '+918291244233',
  whatsapp: '918291244233',
};

/* Nav links follow page order (agreed in Phase 0). */
export const NAV = {
  links: [
    { id: 'about', label: 'Who We Are' },
    { id: 'spotlight', label: 'Spotlight' },
    { id: 'work', label: 'Work' },
    { id: 'capabilities', label: 'Capabilities' },
    { id: 'directors', label: 'Directors' },
    { id: 'awards', label: 'Awards' },
  ],
  cta: { id: 'contact', label: 'Contact Us' },
};

/* Hero: no headline — eyebrow + lead only (user decision). */
export const HERO = {
  srTitle: 'Paperboat Design Studios',
  eyebrow: 'MUMBAI • 2D/3D ANIMATION • LIVE ACTION • GENERATIVE AI',
  lead: 'From Venice-acclaimed hand-painted cinema to AI-driven brand worlds — 15+ years of visual storytelling by Paperboat Design Studios.',
  primaryCta: 'Watch Showreel With Sound',
  secondaryCta: 'Explore Our Work',
  meta: [
    { pre: 'Est.', b: '2011' },
    { b: '250+', post: 'Artists' },
    { b: '2×', post: 'ANN Studio of the Year' },
    { post: 'Venice · FICCI BAF' },
  ],
  hud: { reel: 'PB—REEL 01', coords: '19.0760° N · 72.8777° E · Mumbai' },
};

export const MARQUEE = {
  label: 'Trusted by broadcasters & brands',
  clients: [
    'Disney India', 'Ogilvy', 'ZEE', 'Discovery Kids', 'Nickelodeon', 'Sony', 'Cadbury',
    'Nestlé', 'Reebok', 'Tata Motors', 'Volkswagen', 'Himalaya Wellness', 'Nissan', 'Star Health',
  ],
  secondRow: ['2D Animation', '3D Animation', 'Feature Films', 'Live-Action TVCs', 'Generative AI', 'Title Design', 'Publishing'],
};

export const ABOUT = {
  label: 'Who We Are',
  n: '01',
  title: ['A paper boat set adrift in 2011 — now a ', { em: 'fleet.' }],
  paragraphs: [
    'Founded in 2011 in Mumbai by three visionary storytellers, Paperboat began with a simple, stubborn idea: every frame deserves the care of something made by hand.',
    "Today it is a 250+ artist powerhouse — acquired by Singapore's Vistas Media Capital in 2021 — where traditional hand-crafted artistry meets cutting-edge generative AI. Hand-painted festival cinema, record-pace episodic television, brand films and AI-native features all sail out of the same harbour.",
  ],
  chips: [
    { text: 'Mumbai, India' },
    { text: 'Est. 2011' },
    { text: 'Vistas Media Capital · 2021', accent: 'orange' },
  ],
  metrics: [
    { code: 'M—01', top: 'Legacy', count: 15, suffix: '+', label: 'Years', sub: 'Legacy of Storytelling' },
    { code: 'M—02', top: 'Crew', count: 250, suffix: '+', label: 'Artists', sub: '2D, 3D, VFX & AI Specialists' },
    { code: 'M—03', top: '52 Episodes', count: 134, unit: 'days', label: 'Record Delivery', sub: '52 episodes of Bandbudh Aur Budbak', ticks: 52, accent: 'orange' },
    { code: 'M—04', top: 'laurel', count: 2, unit: '× winner', label: 'ANN Studio of the Year', sub: '2021 & 2022', accent: 'orange' },
  ],
};

/* The studio motto, lit word by word as you scroll; "differently." arrives scattered and settles. */
export const MANIFESTO = {
  label: 'What we believe',
  phrases: [
    { t: 'We love doing' },
    { t: 'different things,', accent: 'blue' },
    { t: 'and doing things' },
    { t: 'differently.', accent: 'orange', scatter: true },
  ],
  signoff: 'Paperboat Design Studios · since 2011',
};

export const SECTIONS = {
  spotlight: {
    n: '02', label: 'Theatrical & Festival Spotlight',
    title: ['Cinema, painted ', { em: 'by hand.' }],
    lede: "Two landmark feature films that took Indian animation to the world's festival stages — from the Lido in Venice to the FICCI BAF podium.",
  },
  work: {
    n: '03', label: 'Master Showreel & Archive',
    title: ['The ', { em: 'Archive.' }],
    lede: 'Series, brand films, AI-native features and product concepts. Pick a reel — each one opens in the theatre.',
  },
  capabilities: {
    n: '04', label: 'Core Capabilities',
    title: ['Four disciplines. ', { em: 'One' }, ' ', { em: 'harbour.', accent: 'orange' }],
    lede: 'From the first doodle to final grade — and now, from prompt to premiere — our crews move between craft and code without dropping the story.',
  },
  directors: {
    n: '05', label: 'Directors & Studio Leadership',
    title: ['The three who ', { em: 'folded' }, ' the first boat.'],
    lede: 'Filmmakers first. Founders second. Together they steer a studio that refuses to do the same thing twice.',
  },
  awards: {
    n: '06', label: 'Awards & Recognition',
    title: ['Laurels, earned ', { em: 'frame' }, ' by frame.'],
    badge: { num: '2×', text: ['Studio of', 'the Year'] },
  },
  contact: {
    n: '07', label: 'Contact Us',
    title: ["Got a story? Let's ", { em: 'set it afloat.' }],
    lede: "Build your brief in under a minute. We'll format it and open WhatsApp or your mail app — nothing is stored on this page.",
  },
};

/* SVG inner markup for 64×64 line icons (stroke=currentColor) */
export const CAPABILITIES = [
  {
    no: '01', title: '2D, 3D & Animated Series',
    line: 'Original IPs and episodic television built at broadcast scale, with characters that live for seasons.',
    items: ['Original IPs', 'Episodic Television', 'Character Design'],
    cta: 'Start a series brief', briefType: 'Animated Series / IP',
    icon: '<rect x="6" y="14" width="40" height="30" rx="4"/><rect x="18" y="22" width="40" height="30" rx="4"/><circle cx="38" cy="37" r="7"/><path d="M10 8h18"/>',
  },
  {
    no: '02', title: 'Feature Films & Live-Action TVCs',
    line: 'Theatrical cinema, brand commercials and hybrid films that blend live action with animation.',
    items: ['Theatrical Cinema', 'Brand Commercials', 'Hybrid Films'],
    cta: 'Start a film brief', briefType: 'TV Commercial',
    icon: '<rect x="6" y="22" width="52" height="34" rx="3"/><path d="M6 22l8-12 10 2-6 10M24 12l12 2-6 8M36 14l12 2-6 6"/><path d="M28 32v14l12-7z"/>',
  },
  {
    no: '03', title: 'Paperboat Generative AI Lab', isLab: true, badge: 'AI Lab',
    line: 'AI feature films, rapid pre-visualisation and stylised AI product films — directed by storytellers, not prompts.',
    items: ['AI Feature Films', 'Rapid Pre-Vis', 'Stylised AI Product Films'],
    cta: 'Start an AI brief', briefType: 'AI Film / Product Concept',
    icon: '<circle cx="32" cy="32" r="6"/><circle cx="12" cy="14" r="4"/><circle cx="52" cy="14" r="4"/><circle cx="12" cy="50" r="4"/><circle cx="52" cy="50" r="4"/><path d="M15 17l12 11M49 17L37 28M15 47l12-11M49 47L37 36M32 6v20M32 38v20"/>',
  },
  {
    no: '04', title: 'Brand Design, Titles & Publishing',
    line: "Show packaging, title design, book illustration and interactive media with an illustrator's hand.",
    items: ['Show Packaging', 'Book Illustration', 'Interactive Media'],
    cta: 'Start a design brief', briefType: null, // no matching form type: just scroll to Contact
    icon: '<path d="M8 52V12h20c8 0 12 4 12 10s-4 10-12 10H8"/><path d="M36 52l20-20M44 52h12V40"/><circle cx="50" cy="14" r="6"/>',
  },
];

/* Order agreed with the user: Soumitra → Aashish → Mayank.
   Photos live in public/directors/ (900px wide; originals in assets/directors-originals/). */
const DIR_PHOTOS = `${import.meta.env.BASE_URL}directors/`;
export const DIRECTORS = [
  {
    name: 'Soumitra Ranade', initials: 'SR', role: 'Co-Founder & Creative Director', photo: `${DIR_PHOTOS}soumitra-ranade.jpg`,
    bio: "An acclaimed filmmaker, writer and visual storyteller, Soumitra is the studio's narrative conscience — guiding the artistic soul that runs from hand-painted festival cinema to the smallest brand film.",
    creds: [{ text: 'Writer' }, { text: 'Filmmaker' }, { text: 'Creative Direction', accent: 'orange' }],
    blobs: [
      { size: '65%', pos: { right: '-10%', top: '-8%' }, color: 'var(--brand-orange-light)' },
      { size: '55%', pos: { left: '-8%', bottom: '-10%' }, color: 'var(--brand-blue-deep)' },
    ],
  },
  {
    name: 'Aashish Mall', initials: 'AM', role: 'Co-Founder & Director', photo: `${DIR_PHOTOS}aashish-mall.jpg`,
    bio: "A visionary filmmaker and producer who treats every new frontier as a canvas. Aashish steers Paperboat's leap into generative storytelling — directing Shatak, billed as India's first AI feature film — while keeping craft, not tools, at the centre of every frame.",
    creds: [{ text: 'Shatak' }, { text: 'Generative AI Lab', accent: 'orange' }, { text: 'Producer' }],
    blobs: [
      { size: '70%', pos: { left: '-10%', top: '-10%' }, color: 'var(--brand-blue)' },
      { size: '50%', pos: { right: '-5%', bottom: '-5%' }, color: 'var(--brand-orange)' },
    ],
  },
  {
    name: 'Mayank Patel', initials: 'MP', role: 'Co-Founder & Director', photo: `${DIR_PHOTOS}mayank-patel.jpg`,
    bio: 'An animation veteran and production architect, Mayank builds the pipelines that let 250+ artists move as one — scaling high-volume global series and brand campaigns without losing the hand-made touch.',
    creds: [{ text: 'Animated Series' }, { text: 'Production Pipeline', accent: 'orange' }, { text: 'Brand Campaigns' }],
    blobs: [
      { size: '60%', pos: { left: '20%', top: '-15%' }, color: 'var(--brand-blue)' },
      { size: '45%', pos: { left: '-6%', bottom: '0' }, color: 'var(--brand-orange)' },
    ],
  },
];

export const AWARDS = [
  { body: 'ANN Awards', honour: 'Studio of the Year', work: 'Paperboat Design Studios', detail: '2021 & 2022' },
  { body: 'Venice Film Festival', honour: "International Film Critics' Week", work: 'Bombay Rose', detail: 'Feature Film · Official Selection' },
  { body: 'FICCI BAF Awards', honour: 'Best Animated Feature', work: 'Goopi Gawaiyaa Bagha Bajaiyaa', detail: 'Feature Film' },
  { body: 'ANN Awards', honour: 'Best Animated Brand Film', work: 'Perk Disclaimers', detail: 'Brand Film' },
];

/* Contact / brief builder. Icons are 24×24 inner SVG markup. */
export const BRIEF = {
  types: [
    { value: 'TV Commercial', icon: '<rect x="2" y="5" width="20" height="13" rx="2"/><path d="M8 21h8M12 18v3"/>' },
    { value: 'Animated Series / IP', icon: '<rect x="3" y="3" width="13" height="13" rx="2"/><rect x="8" y="8" width="13" height="13" rx="2"/>' },
    { value: 'AI Film / Product Concept', icon: '<path d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2z"/>' },
    { value: 'Feature Film', icon: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M7 4v16M17 4v16M2 9h5M2 15h5M17 9h5M17 15h5"/>' },
  ],
  steps: ['Project type', 'About you', 'The brief', 'Send it'],
  fields: {
    name: { label: 'Your name *', required: true },
    brand: { label: 'Brand / Company' },
    email: { label: 'Email (optional)' },
    brief: { label: 'Tell us the story, audience, timeline & budget range *', required: true, max: 1200 },
  },
  sendWhatsapp: 'Send on WhatsApp',
  sendEmail: 'Send by Email',
  previewLabel: 'Live message preview',
  emailSubject: (type, brand) => `New ${type} brief${brand ? ` — ${brand}` : ''}`,
};

export const LOCATIONS = {
  hq: {
    k: 'Mumbai HQ', v: 'Crescent Royale, Andheri West',
    address: ['501/502, 5th Floor, Crescent Royale,', 'Off New Link Road, Veera Desai Road,', 'Andheri West, Mumbai 400053'],
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Crescent+Royale+Off+New+Link+Road+Andheri+West+Mumbai+400053',
    mapLabel: 'Open in Maps ↗',
  },
  branch: {
    k: 'Branch Studio', v: 'Sai Arpan, Mira Road East',
    address: ['303, 3rd Floor, Sai Arpan Bldg,', 'Near PG Vora School,', 'Mira Road East 401107'],
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Sai+Arpan+Near+Joggers+Park+Mira+Road+East+Maharashtra+401107',
    mapLabel: 'Open in Maps ↗',
  },
};

export const FOOTER = {
  blurb: '2D/3D animation, feature films, live-action TVCs and generative AI — crafted in Mumbai since 2011. A Vistas Media Capital company.',
  exploreTitle: 'Explore',
  talkTitle: 'Talk to us',
  socialTitle: 'Follow the boat',
};

/* Social profiles (footer). An empty url renders a greyed-out icon. */
export const SOCIAL = [
  { key: 'vimeo', label: 'Vimeo', url: 'https://vimeo.com/paperboatstudios' },
  { key: 'youtube', label: 'YouTube', url: 'https://www.youtube.com/channel/UCUGrU3y03nrPAJ4S2vkx8Ow' },
  { key: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/PaperboatAnimationStudios/' },
  { key: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/paperboat_design_studios/' },
  { key: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/company/paperboat-design-studios/' },
];

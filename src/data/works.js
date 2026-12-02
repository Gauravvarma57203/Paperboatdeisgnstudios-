/* =========================================================
   WORKS — all 20 videos, in running order (docs/BRIEF.md §9)
   Unlisted Vimeo links keep their privacy hash: vimeo.com/ID/HASH
   ========================================================= */

export const CATEGORIES = {
  hero: 'Flagship Reel',
  spotlight: 'Feature Film',
  animation: 'Animation',
  brand: 'Brand Commercial',
  'ai-films': 'AI Film',
  'ai-product': 'AI Product Concept',
  showreels: 'Showreel',
};

export const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'animation', label: 'Animation' },
  { key: 'brand', label: 'Brand Commercials' },
  { key: 'ai-films', label: 'AI Films' },
  { key: 'ai-product', label: 'AI Product Concepts' },
  { key: 'showreels', label: 'Showreels' },
];

const RAW = [
  {
    id: 1, title: 'Paperboat AI Showreel', cat: 'hero', client: 'Paperboat Design Studios',
    tag: '2026 Flagship Reel',
    url: 'https://vimeo.com/1198779989/9dcc3fcb24',
    description: "A fast-paced short edit of Paperboat Design Studios' AI showreel, made from quick cuts of the studio's best AI-generated visuals. It's a short, punchy introduction to the studio's AI creative work.",
  },
  {
    id: 2, title: 'The World of Goopi and Bagha', cat: 'spotlight', client: 'Feature Film',
    tag: 'FICCI BAF Winner • Feature Film', laurel: ['FICCI BAF', 'Best Animated Feature'], theme: 'goopi',
    cta: 'Watch the film',
    url: 'https://vimeo.com/95361198/b28949dc4b',
    description: "An animated musical fantasy about two would-be musicians whose magical gifts take them on an extraordinary journey. It's a vibrant story of music, friendship and imagination for audiences of all ages.",
  },
  {
    id: 3, title: 'Bombay Rose – Trailer', cat: 'spotlight', client: 'Feature Film',
    tag: 'Venice Film Festival • Feature Film', laurel: ["Venice Critics' Week", 'Official Selection'], theme: 'rose',
    cta: 'Watch the trailer',
    url: 'https://vimeo.com/1189394274/34d2471efc',
    description: "The trailer for the animated feature Bombay Rose, a hand-painted, poetic portrait of love and life on the streets of Mumbai. Rich colours and lyrical visuals bring the city's dreams, struggles and romance to life.",
  },
  {
    id: 4, title: 'Bandbudh aur Budbak 2.0', cat: 'animation', client: 'ZeeQ · Original IP',
    url: 'https://vimeo.com/1243166001/73682c7a5e',
    description: 'A fresh new season of the much-loved animated comedy about two mischievous school friends whose bright ideas always end in chaos. Full of colourful characters, school-life fun and laugh-out-loud misadventures.',
  },
  {
    id: 5, title: 'A&O for ZEE', cat: 'animation', client: 'ZEE Network',
    url: 'https://vimeo.com/1216596892/d9c383ed7c',
    description: "A children's animation project made for ZEE, with colourful characters and fun adventure. It shows the studio's strength in character animation and storytelling for young audiences.",
  },
  {
    id: 6, title: 'Fukrey Boyz', cat: 'animation', client: 'Discovery Kids',
    url: 'https://vimeo.com/1001975560/5ee417b459',
    description: 'An energetic animated teaser that introduces the Fukrey Boyzzz and their crazy, fun-filled world. Bold colours, quirky humour and lively character animation set the tone for the adventures ahead.',
  },
  {
    id: 7, title: 'Reebok Parkour', cat: 'animation', client: 'Reebok',
    url: 'https://vimeo.com/391953015/2762519537',
    description: 'An animated advertisement for Reebok footwear, full of fast, freestyle parkour action across the city. Dynamic illustrated animation shows the grip, flexibility and performance of the shoes in motion.',
  },
  {
    id: 8, title: 'Himalaya Ayurvedic Oil', cat: 'brand', client: 'Himalaya Wellness',
    url: 'https://vimeo.com/1224639747/82eda02912',
    description: 'A recent advertisement for Himalaya Ayurveda Secrets Hair Growth Oil, which the brand says is inspired by Aditya Paaka Vidhi and promises new hair growth in 8 weeks. It joins the product’s Ayurvedic heritage with a fresh, modern beauty look.',
  },
  {
    id: 9, title: 'Nissan', cat: 'brand', client: 'Nissan Motors',
    url: 'https://vimeo.com/445789298/17a0d7eb72',
    description: "A sleek car commercial for Nissan with close-up design details, dynamic camera moves and a premium cinematic look. It captures the car's bold styling and powerful road presence in every frame.",
  },
  {
    id: 10, title: 'Star Health', cat: 'brand', client: 'Star Health Insurance',
    url: 'https://vimeo.com/1220103064/e80ac8b5fa',
    description: "An advertisement for Star Health Insurance on why protecting your family's health and future matters. Relatable stories and polished visuals carry its message of care, trust and financial security.",
  },
  {
    id: 11, title: 'JKMAXX', cat: 'brand', client: 'JK Maxx Paints',
    url: 'https://vimeo.com/1231019149/956bf4ee1e',
    description: 'An AI-powered advertisement for JKMAXX Paints, turning colour into a rich visual story. Calm, inviting scenes show how the right paint transforms a space and the feeling of home.',
  },
  {
    id: 12, title: 'Shatak', cat: 'ai-films', client: 'Feature Production',
    url: 'https://vimeo.com/1168720736',
    description: 'The trailer for Shatak: Sangh Ke 100 Varsh, a film that revisits the 100-year history of the Rashtriya Swayamsevak Sangh (RSS). Narrated by Ajay Devgn, this AI-driven feature uses large-scale generated visuals to retell a century of history.',
  },
  {
    id: 13, title: 'SHOONYA_WG_AI Concept', cat: 'ai-films', client: 'Paperboat AI Lab',
    url: 'https://vimeo.com/1215374408/f40c73ad0f',
    description: 'An AI-generated sci-fi short set in a futuristic city that has reached zero crime. Huge cityscapes and imaginative world-building explore what a technology-driven utopia might look like.',
  },
  {
    id: 14, title: 'नायिका – The Heroine', cat: 'ai-films', client: 'Paperboat AI Lab',
    url: 'https://vimeo.com/1220724509/957a3f8c55',
    description: 'A young woman refuses to stay inside the limits her society sets for girls. In spite of every barrier, she steps out, grows and claims her freedom — a moving tribute to women’s empowerment.',
  },
  {
    id: 15, title: 'Kuku Headphones – AI Concept', cat: 'ai-product', client: 'Spec Work', isSpec: true,
    url: 'https://vimeo.com/1238705643/f44bb7faf6',
    description: "A striking concept film for wireless headphones, with bold lighting and dramatic product reveals. It captures the headphones' style, comfort and immersive sound through high-impact visuals.",
  },
  {
    id: 16, title: 'Rotring Pen – AI Concept', cat: 'ai-product', client: 'Spec Work', isSpec: true,
    url: 'https://vimeo.com/1238743602/d20f1a1c1a',
    description: "An AI-generated product concept that celebrates precision engineering and the craft of fine writing. Macro shots and a clean, minimal look highlight the pen's sharp detail and design.",
  },
  {
    id: 17, title: 'VOVO Ultra Soft Cabinet Hinge – AI Concept', cat: 'ai-product', client: 'Spec Work', isSpec: true,
    url: 'https://vimeo.com/1238765761/fe537d5236',
    description: 'An AI-generated product film showing the smooth, silent soft-close action of a premium cabinet hinge. Sleek close-ups and a dark, modern style highlight its engineering, durability and refined finish.',
  },
  {
    id: 18, title: 'Vaseline – AI Concept', cat: 'ai-product', client: 'Spec Work', isSpec: true,
    url: 'https://vimeo.com/1233894102/9b14b29339',
    description: 'An AI-created concept film showing the nourishing, protective care of a skincare product. Warm, relatable visuals show everyday moments where healthy, comfortable skin makes a difference.',
  },
  {
    id: 19, title: 'Paperboat AI Showreel 02', cat: 'showreels', client: 'Paperboat Design Studios',
    url: 'https://vimeo.com/918259579/e279212ba0',
    description: "A showcase of the studio's AI-driven creative work, from cinematic worlds to product films and experimental visuals. It shows how the studio combines artistic vision with the latest AI tools.",
  },
  {
    id: 20, title: 'Paperboat Showreel 03', cat: 'showreels', client: 'Paperboat Design Studios',
    url: 'https://vimeo.com/1179890675/59ae20d09b',
    description: "A collection of the studio's earlier work in one reel, covering animation, commercials and film projects. A quick look at the studio's journey, range and storytelling over the years.",
  },
];

/* Normalise: add zero-padded index + category label + defaults */
export const WORKS = RAW.map((w) => ({
  isSpec: false,
  tag: CATEGORIES[w.cat],
  ...w,
  index: String(w.id).padStart(2, '0'),
  category: CATEGORIES[w.cat],
}));

export const getWork = (id) => WORKS.find((w) => w.id === id);

export const HERO_WORK = getWork(1);
export const SPOTLIGHT_WORKS = WORKS.filter((w) => w.cat === 'spotlight');
export const ARCHIVE_WORKS = WORKS.filter((w) => w.id >= 4);

/** Works for an archive filter key ('all' = #04–#20). */
export const worksForFilter = (key) =>
  key === 'all' ? ARCHIVE_WORKS : ARCHIVE_WORKS.filter((w) => w.cat === key);

/** { all: 17, animation: 4, … } */
export const countByFilter = () =>
  Object.fromEntries(FILTERS.map((f) => [f.key, worksForFilter(f.key).length]));

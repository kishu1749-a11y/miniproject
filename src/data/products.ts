import {
  ComputedMetrics,
  PlatformBreakdown,
  ProductSentimentData,
  SocialPlatform,
  SocialReview,
} from '../types/sentiment';

export const POPULAR_PRODUCTS = [
  'Sony WH-1000XM5',
  'Dyson Airwrap',
  'Nike Pegasus 41',
  'iPhone 16 Pro',
  'Olaplex No. 3',
] as const;

export const SOCIAL_PLATFORMS: SocialPlatform[] = [
  'Reddit',
  'YouTube',
  'X (Twitter)',
  'TikTok',
  'Instagram',
];

const PRESET_DATA: Record<string, Omit<ProductSentimentData, 'name'>> = {
  'Sony WH-1000XM5': {
    raw: 5232,
    removed: 412,
    pos: 64.2,
    neu: 21.4,
    neg: 14.4,
    praise: 'Noise cancellation, battery',
    complaint: 'Earcup heat',
    platforms: [
      { name: 'Reddit', count: 1420, pos: 68, neu: 19, neg: 13 },
      { name: 'YouTube', count: 1180, pos: 71, neu: 18, neg: 11 },
      { name: 'X (Twitter)', count: 960, pos: 54, neu: 26, neg: 20 },
      { name: 'TikTok', count: 780, pos: 65, neu: 22, neg: 13 },
      { name: 'Instagram', count: 480, pos: 61, neu: 25, neg: 14 },
    ],
    reviews: [
      {
        id: 'sony-1',
        platform: 'Reddit',
        sentiment: 'positive',
        cleaned:
          'ANC blocks out subway noise completely and battery easily lasts my whole workweek.',
        raw: 'ANC blocks out subway noise completely!! 🔥🔥 and battery easily lasts my whole workweek https://amzn.to/spam #ad',
        removedItems: ['URL', 'Hashtag', 'Emojis', 'Punctuation'],
      },
      {
        id: 'sony-2',
        platform: 'X (Twitter)',
        sentiment: 'negative',
        cleaned:
          'Earcups get warm after two hours on calls and the hinge feels stiffer than XM4.',
        raw: '@SonySupport Earcups get warm after two hours on calls and the hinge feels stiffer than XM4 😤😤 #headphones',
        removedItems: ['Mention', 'Hashtag', 'Emojis'],
      },
      {
        id: 'sony-3',
        platform: 'YouTube',
        sentiment: 'neutral',
        cleaned:
          'Multipoint pairing works reliably between Mac and Android, though call mic is average outdoors.',
        raw: 'Multipoint pairing works reliably between Mac and Android, though call mic is average outdoors. Check my bio!!',
        removedItems: ['Spam CTA', 'Punctuation'],
      },
      {
        id: 'sony-4',
        platform: 'TikTok',
        sentiment: 'positive',
        cleaned:
          'Lightweight enough for 8-hour flights and quick charge saved me before boarding.',
        raw: 'Lightweight enough for 8-hour flights ✈️ and quick charge saved me before boarding #fyp #tech',
        removedItems: ['Hashtags', 'Emoji'],
      },
      {
        id: 'sony-5',
        platform: 'Instagram',
        sentiment: 'positive',
        cleaned:
          'Matte finish looks clean at the desk and voice isolation on Zoom calls is clear.',
        raw: 'Matte finish looks clean at the desk ✨ and voice isolation on Zoom calls is clear!! DM for promo #sony',
        removedItems: ['Promo CTA', 'Hashtag', 'Emoji'],
      },
      {
        id: 'sony-6',
        platform: 'Reddit',
        sentiment: 'neutral',
        cleaned:
          'Case is noticeably larger than the folding XM4 design, so it takes extra backpack room.',
        raw: 'Case is noticeably larger than the folding XM4 design, so it takes extra backpack room. https://imgur.com/x',
        removedItems: ['URL'],
      },
    ],
  },
  'Dyson Airwrap': {
    raw: 6890,
    removed: 620,
    pos: 58.6,
    neu: 23.1,
    neg: 18.3,
    praise: 'Zero heat damage, speed',
    complaint: 'High price, learning curve',
    platforms: [
      { name: 'TikTok', count: 2410, pos: 64, neu: 21, neg: 15 },
      { name: 'Instagram', count: 1620, pos: 61, neu: 23, neg: 16 },
      { name: 'YouTube', count: 1120, pos: 57, neu: 24, neg: 19 },
      { name: 'Reddit', count: 680, pos: 45, neu: 26, neg: 29 },
      { name: 'X (Twitter)', count: 440, pos: 51, neu: 27, neg: 22 },
    ],
    reviews: [
      {
        id: 'dyson-1',
        platform: 'TikTok',
        sentiment: 'positive',
        cleaned:
          'Cut my morning blowout time in half without leaving my ends dry.',
        raw: 'Cut my morning blowout time in half!! 💖✨ without leaving my ends dry #hairtok #dyson',
        removedItems: ['Hashtags', 'Emojis', 'Punctuation'],
      },
      {
        id: 'dyson-2',
        platform: 'Reddit',
        sentiment: 'negative',
        cleaned:
          'Curls drop within two hours on fine hair unless you use heavy mousse.',
        raw: 'Curls drop within two hours on fine hair unless you use heavy mousse 😒 Waste of $600 imo http://bit.ly/x',
        removedItems: ['URL', 'Emoji'],
      },
      {
        id: 'dyson-3',
        platform: 'YouTube',
        sentiment: 'neutral',
        cleaned:
          'Attachments click in securely, though the travel case is bulky for carry-on bags.',
        raw: 'Attachments click in securely, though the travel case is bulky for carry-on bags. Subscribe for more!',
        removedItems: ['Spam CTA'],
      },
      {
        id: 'dyson-4',
        platform: 'Instagram',
        sentiment: 'positive',
        cleaned:
          'Coanda smoothing brush leaves wavy hair sleek in about ten minutes.',
        raw: 'Coanda smoothing brush leaves wavy hair sleek in about ten minutes 😍 #hairroutine #gifted',
        removedItems: ['Hashtags', 'Emoji'],
      },
      {
        id: 'dyson-5',
        platform: 'X (Twitter)',
        sentiment: 'negative',
        cleaned:
          'Price jumped again this year and the filter still needs frequent cleaning.',
        raw: '@Dyson Price jumped again this year and the filter still needs frequent cleaning 🤦‍♀️',
        removedItems: ['Mention', 'Emoji'],
      },
    ],
  },
  'Nike Pegasus 41': {
    raw: 3410,
    removed: 218,
    pos: 71.5,
    neu: 17.8,
    neg: 10.7,
    praise: 'ReactX cushion, durability',
    complaint: 'Narrow toe box',
    platforms: [
      { name: 'Reddit', count: 1090, pos: 74, neu: 17, neg: 9 },
      { name: 'Instagram', count: 840, pos: 73, neu: 18, neg: 9 },
      { name: 'YouTube', count: 590, pos: 69, neu: 19, neg: 12 },
      { name: 'TikTok', count: 410, pos: 70, neu: 17, neg: 13 },
      { name: 'X (Twitter)', count: 262, pos: 66, neu: 20, neg: 14 },
    ],
    reviews: [
      {
        id: 'nike-1',
        platform: 'Reddit',
        sentiment: 'positive',
        cleaned:
          'ReactX foam feels noticeably bouncier on 10-mile tempo runs than the 40.',
        raw: 'ReactX foam feels noticeably bouncier on 10-mile tempo runs than the 40 🏃‍♂️💨 #running',
        removedItems: ['Hashtag', 'Emojis'],
      },
      {
        id: 'nike-2',
        platform: 'X (Twitter)',
        sentiment: 'negative',
        cleaned:
          'Toe box runs slightly narrow for wide feet on long summer runs.',
        raw: '@NikeRunning Toe box runs slightly narrow for wide feet on long summer runs 👟',
        removedItems: ['Mention', 'Emoji'],
      },
      {
        id: 'nike-3',
        platform: 'YouTube',
        sentiment: 'neutral',
        cleaned:
          'Outsole traction holds well on wet pavement; weight is right around 10.4 oz.',
        raw: 'Outsole traction holds well on wet pavement; weight is right around 10.4 oz. Link in desc!',
        removedItems: ['Spam CTA'],
      },
      {
        id: 'nike-4',
        platform: 'Instagram',
        sentiment: 'positive',
        cleaned:
          'Passed 250 miles and the rubber outsole shows very little wear.',
        raw: 'Passed 250 miles 🔥 and the rubber outsole shows very little wear #marathonprep #nike',
        removedItems: ['Hashtags', 'Emoji'],
      },
      {
        id: 'nike-5',
        platform: 'TikTok',
        sentiment: 'positive',
        cleaned:
          'Heel lockdown improved immediately after switching to standard runner lacing.',
        raw: 'Heel lockdown improved immediately after switching to standard runner lacing!! #runtok #fyp',
        removedItems: ['Hashtags', 'Punctuation'],
      },
    ],
  },
  'iPhone 16 Pro': {
    raw: 14820,
    removed: 1340,
    pos: 54.8,
    neu: 26.2,
    neg: 19.0,
    praise: '4K120 video, battery life',
    complaint: 'Camera Control placement',
    platforms: [
      { name: 'X (Twitter)', count: 4620, pos: 51, neu: 27, neg: 22 },
      { name: 'YouTube', count: 3840, pos: 62, neu: 23, neg: 15 },
      { name: 'Reddit', count: 2490, pos: 49, neu: 28, neg: 23 },
      { name: 'TikTok', count: 1580, pos: 58, neu: 26, neg: 16 },
      { name: 'Instagram', count: 950, pos: 57, neu: 27, neg: 16 },
    ],
    reviews: [
      {
        id: 'iphone-1',
        platform: 'YouTube',
        sentiment: 'positive',
        cleaned:
          '4K 120fps Dolby Vision footage looks sharp straight out of the pocket.',
        raw: '4K 120fps Dolby Vision footage looks sharp straight out of the pocket!! 🎥🔥 #shotoniphone',
        removedItems: ['Hashtag', 'Emojis', 'Punctuation'],
      },
      {
        id: 'iphone-2',
        platform: 'Reddit',
        sentiment: 'negative',
        cleaned:
          'Camera Control button sits too low for comfortable one-handed portrait shots.',
        raw: 'Camera Control button sits too low for comfortable one-handed portrait shots 🙄🙄',
        removedItems: ['Emojis'],
      },
      {
        id: 'iphone-3',
        platform: 'X (Twitter)',
        sentiment: 'neutral',
        cleaned:
          'A18 Pro thermals stay cooler than 15 Pro during extended gaming sessions.',
        raw: 'A18 Pro thermals stay cooler than 15 Pro during extended gaming sessions. RT to win!',
        removedItems: ['Spam CTA'],
      },
      {
        id: 'iphone-4',
        platform: 'TikTok',
        sentiment: 'positive',
        cleaned:
          'Battery comfortably gets me past 9 PM with heavy camera and maps use.',
        raw: 'Battery comfortably gets me past 9 PM with heavy camera and maps use 🔋✨ #apple #fyp',
        removedItems: ['Hashtags', 'Emojis'],
      },
      {
        id: 'iphone-5',
        platform: 'Instagram',
        sentiment: 'neutral',
        cleaned:
          'Ultrawide upgrade helps macro shots, though standard daylight photos feel similar.',
        raw: 'Ultrawide upgrade helps macro shots, though standard daylight photos feel similar. Follow @deals',
        removedItems: ['Mention', 'Spam CTA'],
      },
    ],
  },
  'Olaplex No. 3': {
    raw: 4120,
    removed: 380,
    pos: 61.0,
    neu: 20.5,
    neg: 18.5,
    praise: 'Bond repair, shine',
    complaint: 'Small bottle size',
    platforms: [
      { name: 'TikTok', count: 1480, pos: 64, neu: 19, neg: 17 },
      { name: 'Instagram', count: 980, pos: 62, neu: 21, neg: 17 },
      { name: 'Reddit', count: 720, pos: 55, neu: 22, neg: 23 },
      { name: 'YouTube', count: 390, pos: 61, neu: 21, neg: 18 },
      { name: 'X (Twitter)', count: 170, pos: 56, neu: 24, neg: 20 },
    ],
    reviews: [
      {
        id: 'ola-1',
        platform: 'TikTok',
        sentiment: 'positive',
        cleaned:
          'Noticeably reduced breakage after two weekly 10-minute treatments.',
        raw: 'Noticeably reduced breakage after two weekly 10-minute treatments ✨✨ #olaplex #haircare',
        removedItems: ['Hashtags', 'Emojis'],
      },
      {
        id: 'ola-2',
        platform: 'Reddit',
        sentiment: 'negative',
        cleaned:
          'Bottle finishes quickly on thick hair and price per ounce feels steep.',
        raw: 'Bottle finishes quickly on thick hair and price per ounce feels steep 💸 https://spam.link',
        removedItems: ['URL', 'Emoji'],
      },
      {
        id: 'ola-3',
        platform: 'Instagram',
        sentiment: 'neutral',
        cleaned:
          'Works best as a pre-shampoo treatment rather than an overnight mask.',
        raw: 'Works best as a pre-shampoo treatment rather than an overnight mask. #skincare',
        removedItems: ['Hashtag'],
      },
      {
        id: 'ola-4',
        platform: 'YouTube',
        sentiment: 'positive',
        cleaned:
          'Helped restore softness after bleaching without weighing fine ends down.',
        raw: 'Helped restore softness after bleaching without weighing fine ends down!! 💕 Link below',
        removedItems: ['Spam CTA', 'Emoji', 'Punctuation'],
      },
      {
        id: 'ola-5',
        platform: 'X (Twitter)',
        sentiment: 'negative',
        cleaned:
          'Did not notice much difference on untreated hair compared to a basic conditioner.',
        raw: '@Olaplex Did not notice much difference on untreated hair compared to a basic conditioner #review',
        removedItems: ['Mention', 'Hashtag'],
      },
    ],
  },
};

function hashProduct(name: string): number {
  let h = 0;
  for (let i = 0; i < name.length; i++) {
    h = ((h << 5) - h + name.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

export function getProductSentiment(name: string, jitterSeed = 0): ProductSentimentData {
  const trimmed = name.trim();
  const matchedKey = Object.keys(PRESET_DATA).find(
    (k) => k.toLowerCase() === trimmed.toLowerCase()
  );

  if (matchedKey) {
    const preset = PRESET_DATA[matchedKey];
    if (jitterSeed === 0) {
      return { name: matchedKey, ...preset, isCustom: false };
    }
    // Slight deterministic delta on user-triggered "Re-run collection"
    const deltaRaw = ((jitterSeed * 37) % 140) - 40;
    const raw = Math.max(1000, preset.raw + deltaRaw);
    const removed = Math.max(50, preset.removed + ((jitterSeed * 13) % 34) - 10);
    const deltaPos = (((jitterSeed * 7) % 15) - 7) * 0.1;
    const deltaNeg = (((jitterSeed * 5) % 11) - 5) * 0.1;
    const pos = Number(Math.max(30, Math.min(82, preset.pos + deltaPos)).toFixed(1));
    const neg = Number(Math.max(5, Math.min(35, preset.neg + deltaNeg)).toFixed(1));
    const neu = Number((100 - pos - neg).toFixed(1));
    const cleaned = raw - removed;
    const totalOrig = preset.platforms.reduce((acc, p) => acc + p.count, 0);
    const platforms = preset.platforms.map((p, idx) => {
      const ratio = p.count / totalOrig;
      const pPos = Math.max(25, Math.min(85, Math.round(p.pos + deltaPos)));
      const pNeg = Math.max(5, Math.min(35, Math.round(p.neg + deltaNeg)));
      const pNeu = Math.max(5, 100 - pPos - pNeg);
      return {
        ...p,
        count:
          idx === preset.platforms.length - 1
            ? Math.max(10, cleaned - preset.platforms.slice(0, -1).reduce((s, x) => s + Math.round((x.count / totalOrig) * cleaned), 0))
            : Math.round(ratio * cleaned),
        pos: pPos,
        neu: pNeu,
        neg: pNeg,
      };
    });
    return { name: matchedKey, ...preset, raw, removed, pos, neu, neg, platforms, isCustom: false };
  }

  // Deterministic synthesis for any custom searched product name
  const h = hashProduct(trimmed.toLowerCase()) + jitterSeed * 19;
  const raw = 2400 + (h % 6500);
  const removed = Math.round(raw * (0.06 + (h % 5) * 0.01));
  const pos = Number((48 + (h % 26) + (h % 9) * 0.1).toFixed(1));
  const neg = Number((10 + (h % 14) + (h % 7) * 0.1).toFixed(1));
  const neu = Number((100 - pos - neg).toFixed(1));
  const cleaned = raw - removed;
  const shares = [0.28, 0.24, 0.2, 0.16, 0.12];

  const platforms: PlatformBreakdown[] = SOCIAL_PLATFORMS.map((platformName, idx) => {
    const pPos = Math.max(25, Math.min(82, Math.round(pos + (idx % 2 === 0 ? 4 : -4))));
    const pNeg = Math.max(6, Math.min(35, Math.round(neg + (idx % 3 === 0 ? -2 : 3))));
    const pNeu = 100 - pPos - pNeg;
    const count =
      idx === SOCIAL_PLATFORMS.length - 1
        ? cleaned - shares.slice(0, -1).reduce((s, sh) => s + Math.round(cleaned * sh), 0)
        : Math.round(cleaned * shares[idx]);
    return { name: platformName, count, pos: pPos, neu: pNeu, neg: pNeg };
  });

  const slug = trimmed.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 16) || 'product';
  const reviews: SocialReview[] = [
    {
      id: `${slug}-1`,
      platform: 'Reddit',
      sentiment: 'positive',
      cleaned: `${trimmed} delivers consistent everyday performance and feels well-built for the price.`,
      raw: `${trimmed} delivers consistent everyday performance!! 🔥 and feels well-built for the price https://promo.link`,
      removedItems: ['URL', 'Emoji', 'Punctuation'],
    },
    {
      id: `${slug}-2`,
      platform: 'X (Twitter)',
      sentiment: 'negative',
      cleaned: `Customer support response for ${trimmed} took three days and packaging arrived dented.`,
      raw: `@BrandHelp Customer support response for ${trimmed} took three days 😡 and packaging arrived dented #fail`,
      removedItems: ['Mention', 'Hashtag', 'Emoji'],
    },
    {
      id: `${slug}-3`,
      platform: 'YouTube',
      sentiment: 'neutral',
      cleaned: `Compared ${trimmed} against two alternatives; specs match expectations with minor trade-offs.`,
      raw: `Compared ${trimmed} against two alternatives; specs match expectations. Subscribe & hit bell!!`,
      removedItems: ['Spam CTA', 'Punctuation'],
    },
    {
      id: `${slug}-4`,
      platform: 'TikTok',
      sentiment: 'positive',
      cleaned: `Setup for ${trimmed} took under five minutes and worked right out of the box.`,
      raw: `Setup for ${trimmed} took under five minutes ⚡✨ #unboxing #fyp`,
      removedItems: ['Hashtags', 'Emojis'],
    },
    {
      id: `${slug}-5`,
      platform: 'Instagram',
      sentiment: 'neutral',
      cleaned: `Finish and design of ${trimmed} look clean in daily use; availability varies by region.`,
      raw: `Finish and design of ${trimmed} look clean in daily use 📸 #review #linkinbio`,
      removedItems: ['Hashtags', 'Emoji'],
    },
  ];

  return {
    name: trimmed,
    raw,
    removed,
    pos,
    neu,
    neg,
    praise: 'Build quality, value',
    complaint: 'Shipping & availability',
    platforms,
    reviews,
    isCustom: true,
  };
}

export function computeMetrics(data: ProductSentimentData): ComputedMetrics {
  const cleaned = data.raw - data.removed;
  const posCount = Math.round(cleaned * (data.pos / 100));
  const neuCount = Math.round(cleaned * (data.neu / 100));
  const negCount = cleaned - posCount - neuCount;
  const net = Number((data.pos - data.neg).toFixed(1));
  const netFormatted = `${net >= 0 ? '+' : ''}${net.toFixed(1)}`;
  const verdict =
    net >= 35
      ? 'Strong positive brand perception'
      : net >= 15
      ? 'Moderately positive reception'
      : net >= 0
      ? 'Mixed sentiment — monitor closely'
      : 'Negative leaning — investigate issues';

  return {
    cleaned,
    posCount,
    neuCount,
    negCount,
    net,
    netFormatted,
    verdict,
  };
}

export function exportReviewsCsv(productName: string, reviews: SocialReview[]): void {
  const header = ['Platform', 'Sentiment', 'Cleaned Comment', 'Raw Comment', 'Removed Noise'];
  const escape = (val: string) => `"${val.replace(/"/g, '""')}"`;
  const rows = reviews.map((r) => [
    escape(r.platform),
    escape(r.sentiment),
    escape(r.cleaned),
    escape(r.raw),
    escape(r.removedItems.join('; ')),
  ]);
  const csv = [header.join(','), ...rows.map((r) => r.join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${productName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-sentiment.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

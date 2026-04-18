// data.jsx — content & copy for Mary Foot Spa (original, non-copyrighted)

const BRANCHES = [
  {
    id: 'al-wasl',
    name: 'Al Wasl',
    city: 'Dubai',
    address: 'Al Wasl Road, Jumeirah',
    phone: '+971 50 386 6683',
    hours: 'Daily · 10:00 – 23:00',
    pin: '01',
    rating: 4.5,
    featured: true,
  },
  {
    id: 'mirdif',
    name: 'Mirdif Uptown',
    city: 'Dubai',
    address: 'Uptown Mirdif',
    phone: '+971 50 170 6688',
    hours: 'Daily · 10:00 – 23:00',
    pin: '02',
    rating: 4.6,
  },
  {
    id: 'nad-al-hamar',
    name: 'Nad Al Hamar',
    city: 'Dubai',
    address: 'Nad Al Hamar Avenues',
    phone: '+971 50 634 3399',
    hours: 'Daily · 10:00 – 23:00',
    pin: '03',
    rating: 4.4,
  },
  {
    id: 'abu-hail',
    name: 'Abu Hail',
    city: 'Dubai',
    address: 'Abu Hail, Deira',
    phone: '+971 50 422 5108',
    hours: 'Daily · 10:00 – 23:00',
    pin: '04',
    rating: 4.5,
  },
  {
    id: 'ajman',
    name: 'Ajman',
    city: 'Ajman',
    address: 'Ajman Corniche area',
    phone: '+971 50 917 5566',
    hours: 'Daily · 11:00 – 23:00',
    pin: '05',
    rating: 4.3,
  },
  {
    id: 'abu-dhabi',
    name: 'Abu Dhabi · Al Fursan',
    city: 'Abu Dhabi',
    address: 'Al Fursan, Abu Dhabi',
    phone: '+971 50 752 3188',
    hours: 'Daily · 10:00 – 23:00',
    pin: '06',
    rating: 4.5,
  },
];

const SISTER = {
  name: 'Real Foot Lounge',
  tag: 'Our sister lounge — a quieter, slower room next door.',
};

const SERVICES = [
  {
    id: 'signature-foot',
    num: '01',
    name: 'Signature Foot Massage',
    italic: 'Foot',
    desc: 'Sixty unhurried minutes of warm oil, firm hands, and the deep pressure-point work the house is known for.',
    price: 'AED 110',
    priceVal: 110,
    dur: '60 min',
  },
  {
    id: 'reflexology',
    num: '02',
    name: 'Reflexology Ritual',
    italic: 'Ritual',
    desc: 'An ancient pressure-map of the body, read through the sole. Restores circulation, clarity, and sleep.',
    price: 'AED 130',
    priceVal: 130,
    dur: '75 min',
  },
  {
    id: 'full-body',
    num: '03',
    name: 'Full Body Relaxation',
    italic: 'Body',
    desc: 'Head, shoulders, back and legs — a slow, warm sequence for a body that has been standing too long.',
    price: 'AED 180',
    priceVal: 180,
    dur: '90 min',
  },
  {
    id: 'thai',
    num: '04',
    name: 'Thai Stretch & Pressure',
    italic: 'Stretch',
    desc: 'Passive stretches and thumb-walking along the meridians. You will feel taller walking out.',
    price: 'AED 160',
    priceVal: 160,
    dur: '75 min',
  },
  {
    id: 'hot-stone',
    num: '05',
    name: 'Hot Stone Therapy',
    italic: 'Heat',
    desc: 'Basalt stones, slow heat, deep glide. For tension that has made itself a home.',
    price: 'AED 200',
    priceVal: 200,
    dur: '75 min',
  },
  {
    id: 'couple',
    num: '06',
    name: 'The Together Hour',
    italic: 'Together',
    desc: 'A side-by-side room, two sets of hands, one quiet hour for two people who never sit down.',
    price: 'AED 320',
    priceVal: 320,
    dur: '60 min',
  },
];

const TESTIMONIALS = [
  {
    quote: 'No frills, no fuss — just the best foot massage in the city. I walk out lighter than I walked in.',
    name: 'Layla H.',
    branch: 'Al Wasl',
  },
  {
    quote: 'I have been coming on Thursdays for three years. The team know the knots in my back by name now.',
    name: 'Omar S.',
    branch: 'Mirdif Uptown',
  },
  {
    quote: 'Quiet, clean, unshowy. A proper therapeutic hour. The kind of place you recommend to friends in a whisper.',
    name: 'Priya K.',
    branch: 'Nad Al Hamar',
  },
];

const JOURNAL = [
  {
    cat: 'Reading',
    date: 'Mar 2026',
    readmin: '6 min',
    title: 'Why your feet carry your week — and how to put it down.',
    excerpt: 'The sole has 7,200 nerve endings. It is also the first thing to hold your mood. A short note on why reflexology works where it works.',
    large: true,
  },
  {
    cat: 'Ritual',
    date: 'Feb 2026',
    readmin: '4 min',
    title: 'A five-minute nightly foot ritual for bad sleepers.',
    excerpt: 'Warm water, a drop of lavender, three pressure points. You do not need a therapist to find quiet.',
  },
  {
    cat: 'House Notes',
    date: 'Jan 2026',
    readmin: '3 min',
    title: 'We opened in Al Fursan — and we are taking our time.',
    excerpt: 'On deliberately slow growth, training a new team, and why the new room smells the same as the old one.',
  },
];

const TICKER = [
  'walk to better health',
  'six rooms · one hand',
  'open daily until eleven',
  'reflexology · foot · body · stretch',
  '376+ five-star visits',
  'since 2012',
];

// Expose globals
Object.assign(window, { BRANCHES, SISTER, SERVICES, TESTIMONIALS, JOURNAL, TICKER });

export const categories = [
  {
    id: "chocolates",
    name: "Intimacy Chocolates",
    short: "Chocolates",
    image: "/images/chocolates.webp",
    detail: "Small-batch indulgences to savour together.",
  },
  {
    id: "gifts",
    name: "Gift Sets",
    short: "Gift Sets",
    image: "/images/gifts.webp",
    detail: "Beautifully paired keepsakes for your favourite person.",
  },
  {
    id: "candles",
    name: "Scented Candles",
    short: "Candles",
    image: "/images/candles.webp",
    detail: "Warm light and evocative scents for slow evenings.",
  },
  {
    id: "rituals",
    name: "Intimate Wellness",
    short: "Wellness",
    image: "/images/rituals.webp",
    detail: "A considered collection for moments of connection.",
  },
  { id:"clothes", name:"Couples’ Clothing", short:"Clothing", image:"/images/couples/robes.webp", detail:"Matching pieces for time together." },
];
export const products = [
  {
    id: "noir-chocolate",
    name: "The Midnight Cacao Bar",
    category: "chocolates",
    price: 790,
    stock: 30,
    detail:
      "A dark chocolate bar with a lingering cocoa finish, wrapped in our signature blush sleeve.",
    spec: "70 g · Dark chocolate · Contains milk and soy. May contain nuts.",
    tag: "Bestseller",
  },
  {
    id: "evening-duet",
    favourite: true,
    name: "The Evening Duet Gift Set",
    category: "gifts",
    price: 2490,
    stock: 16,
    detail:
      "A gift box for two featuring signature dark chocolate and a scented candle, finished with a satin ribbon.",
    spec: "One 70 g chocolate bar and one 100 g candle · Gift box included",
    tag: "Signature",
  },
  {
    id: "velvet-flame",
    favourite: true,
    name: "Velvet Hour Candle",
    category: "candles",
    price: 1490,
    stock: 20,
    detail:
      "Amber, cedar and soft floral notes unfold as the room settles into candlelight.",
    spec: "180 g · Cotton wick · Keep burning candles within sight.",
    tag: "Bestseller",
  },
  {
    id: "afterglow-oil",
    name: "Afterglow Body Oil",
    category: "rituals",
    price: 1290,
    stock: 18,
    detail:
      "A silky body oil with a delicate botanical aroma for an unhurried evening ritual.",
    spec: "100 ml · For external body use · Patch test before use.",
    tag: "New",
  },
  {
    id: "rose-cacao",
    name: "Rose & Cacao Chocolate",
    category: "chocolates",
    price: 890,
    stock: 20,
    detail:
      "Dark chocolate meets fragrant rose in a delicately floral bar made for sharing.",
    spec: "70 g · Contains milk and soy. May contain nuts.",
    tag: "New",
  },
  {
    id: "slow-sunday",
    name: "The Slow Sunday Box",
    category: "gifts",
    price: 2990,
    stock: 12,
    detail:
      "A leisurely pairing of chocolate, body oil and candlelight, nestled inside our signature box.",
    spec: "70 g chocolate, 50 ml oil and 100 g candle · Gift packaging included",
    tag: "",
  },
].map((p) => ({
  ...p,
  image: categories.find((c) => c.id === p.category).image,
  active: true,
}));
export const experiences = [
  {
    id: "studio-clay-date",
    kind: "activity",
    name: "Clay date for two",
    city: "Bengaluru",
    vibe: "Creative",
    duration: "2 hours",
    price: 2400,
    image: "/images/experience-pottery.webp",
    detail: "Pull up two stools at the pottery wheel. Shape matching cups, swap your creations, and leave a little clay on your sleeves.",
  },
  {
    id: "hillside-cabin",
    kind: "property",
    name: "The hillside hideout",
    city: "Coorg",
    vibe: "Slow living",
    duration: "Overnight",
    price: 0,
    image: "/images/experience-cabin.webp",
    detail: "A timber cabin, a misty deck and time for a second coffee. Picture a slow weekend tucked into the hills.",
  },
  {
    id: "twilight-picnic",
    kind: "activity",
    name: "Golden hour picnic",
    city: "Pune",
    vibe: "Outdoors",
    duration: "90 minutes",
    price: 1800,
    image: "/images/experience-picnic.webp",
    detail: "Find a spot on the blanket, split something sweet and watch the light change. A picnic idea for two with room to linger.",
  },
  {
    id: "courtyard-cafe",
    kind: "spot",
    name: "Coffee in the courtyard",
    city: "Jaipur",
    vibe: "Café hopping",
    duration: "An afternoon",
    price: 0,
    image: "/images/experience-cafe.webp",
    detail: "A sunlit courtyard, two iced coffees and a quiet corner. An easy idea for a first date or a catch-up that runs long.",
  },
].map((listing) => ({
  ...listing,
  photos: listing.id === "studio-clay-date"
    ? [listing.image, "/images/experience-pottery-detail.webp"]
    : listing.id === "hillside-cabin"
      ? [listing.image, "/images/experience-cabin-detail.webp"]
      : [listing.image],
  video: listing.id === "studio-clay-date" ? "/images/experience-pottery.mp4" : "",
  reel: "",
  location: "",
  mapUrl: "",
  stock: 0,
  active: true,
  preview: true,
  revision: 0,
}));

export const settings = {
  experienceTitle:"A city made", experienceAccent:"for two.", experienceCover:"/images/knit-couple-date.webp",
  experienceIntro:"Discover intimate dinners, quiet escapes and dates worth sharing across Delhi NCR.",
  connectLive:false,
  reels: ["noir-chocolate", "evening-duet", "velvet-flame", "afterglow-oil", "rose-cacao", "slow-sunday"].map((productId) => ({
    productId,
    video: `/images/reels/${productId}.mp4`,
    poster: `/images/reels/${productId}.webp`,
  })),
  announcement: "Complimentary shipping on orders above ₹1,499",
  shippingThreshold: 1499,
  shippingFee: 79,
  coupon: "CLOSER10",
  discount: 10,
  gardenHeadline: "A little more",
  gardenScript: "romance.",
  gardenTagline: "Gifts to unwrap, dates to remember, and new ways to connect. Everything for two, in one place.",
  gardenImage: "/images/knit-couple-gift.webp",
  heroImage: "/images/edit-1.webp",
  heroVideo: "/images/campaign.mp4",
  heroLink: "/gifting",
  edits: [
    {
      id: "date-night",
      name: "Date Night",
      image: "/images/edit-3.webp",
      items: ["velvet-flame", "noir-chocolate", "evening-duet"],
    },
    {
      id: "anniversary",
      name: "Anniversary Gifts",
      image: "/images/edit-4.webp",
      items: ["evening-duet", "slow-sunday"],
    },
    {
      id: "for-two",
      name: "Chocolate For Two",
      image: "/images/edit-1.webp",
      items: ["rose-cacao", "noir-chocolate"],
    },
    {
      id: "evening-rituals",
      name: "Evening Rituals",
      image: "/images/hero.webp",
      items: ["afterglow-oil", "velvet-flame"],
    },
    {
      id: "gift-boxes",
      name: "Signature Gift Boxes",
      image: "/images/edit-2.webp",
      items: ["evening-duet", "slow-sunday"],
    },
  ],
  eyebrow: "THE INTIMACY EDIT",
  headline: "A little closer.",
  italic: "A little sweeter.",
  subtitle:
    "Intimacy chocolates, thoughtful gifts and sensorial rituals for moments made for two.",
  cta: "Shop the collection",
  categories,
  heroSlides: [
    {
      eyebrow: "THE GIFT EDIT",
      headline: "For your",
      italic: "favourite person.",
      subtitle:
        "Discover signature gift sets, thoughtfully paired for shared celebrations.",
      cta: "Discover gift sets",
      category: "gifts",
      image: "/images/gifts.webp",
    },
    {
      eyebrow: "THE RITUAL EDIT",
      headline: "Make time",
      italic: "for each other.",
      subtitle:
        "Set the mood with warm candlelight and a little time together.",
      cta: "Explore candles",
      category: "candles",
      image: "/images/candles.webp",
    },
  ],
  story:
    "Go Winks is a boutique for the art of being close. Our edit brings together chocolate, candlelight and thoughtful gifts for couples who savour time together.",
  shipping:
    "Orders are packed discreetly. Delivery estimates and tracking become available once your parcel is booked with our delivery partner.",
  returns:
    "For damaged, incorrect or missing items, contact the store with your order reference and photos. Opened food and personal-care products are ineligible for change-of-mind returns.",
  contact:
    "For help with a purchase, send a message through your account. Include your order number so our team can find it.",
};

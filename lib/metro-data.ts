export interface ShowtimeSlot {
  time: string;
  available: boolean;
  price?: number;
}

export interface SuiteAvailability {
  suiteLabel: string;
  seats: number;
  slots: ShowtimeSlot[];
}

export interface Movie {
  slug: string;
  title: string;
  posterUrl: string;
  backdropUrl?: string;
  badge?: string;
  rating: string;
  runtime: string;
  genre: string;
  synopsis: string;
  availability: SuiteAvailability[];
}

export interface PromoCard {
  title: string;
  description: string;
  href: string;
  imageUrl: string;
  imageAlt: string;
}

export interface ExperienceCard {
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
  imageUrl: string;
  imageAlt: string;
}

export interface HowItWorksStep {
  number: string;
  title: string;
  description: string;
}

export interface ReviewItem {
  quote: string;
  author: string;
  platform: string;
  avatarUrl: string;
}

export interface SuiteOption {
  seats: number;
  label: string;
  guestRange: string;
  basePrice: number;
}

export const ABOUT_DROPDOWN_LINKS = [
  { label: "Metro Private Cinema", href: "/#dinner-and-a-movie" },
  { label: "News", href: "/#reviews" },
  { label: "Accessibility", href: "/#visit" },
  { label: "Pricing", href: "/#how-it-works" },
  { label: "FAQ", href: "/#how-it-works" },
  {
    label: "Careers",
    href: "https://culinaryagents.com/entities/918777-Metro-Private-Cinema",
    external: true,
  },
];

export const TOP_NAV_LINKS = [
  { label: "Movies & Experiences", href: "/movies" },
  { label: "Menus", href: "/#dinner-and-a-movie" },
  { label: "Bar", href: "/#experience" },
  { label: "Events", href: "/#how-it-works" },
  { label: "Gift Cards", href: "/#how-it-works" },
];

export const MOBILE_DRAWER_LINKS = [
  { label: "About", href: "/#dinner-and-a-movie" },
  { label: "Metro Private Cinema", href: "/#dinner-and-a-movie", nested: true },
  { label: "News", href: "/#reviews", nested: true },
  { label: "Accessibility", href: "/#visit", nested: true },
  {
    label: "Careers",
    href: "https://culinaryagents.com/entities/918777-Metro-Private-Cinema",
    external: true,
    nested: true,
  },
  { label: "Movies & Experiences", href: "/movies" },
  { label: "Menus", href: "/#dinner-and-a-movie" },
  { label: "Bar", href: "/#experience" },
  { label: "Events", href: "/#how-it-works" },
  { label: "Gift Cards", href: "/#how-it-works" },
  { label: "Pricing", href: "/#how-it-works" },
  { label: "FAQ", href: "/#how-it-works" },
];

export interface StickySectionTheme {
  id: string;
  imageUrl: string;
  stripeColor: string;
}

export const STICKY_SECTION_THEMES: StickySectionTheme[] = [
  {
    id: "now-playing",
    imageUrl: "https://www.datocms-assets.com/85660/1790253439-tycoons-table.jpg?w=634",
    stripeColor: "#d25b7f",
  },
  {
    id: "dinner-and-a-movie",
    imageUrl: "https://www.datocms-assets.com/85660/1791219257-dropping-food-off.jpg?w=883",
    stripeColor: "#cadda2",
  },
  {
    id: "how-it-works",
    imageUrl:
      "https://www.datocms-assets.com/85660/1791219258-metrocinema_interior_suitemedium_horizontal.jpg?w=883",
    stripeColor: "#b39262",
  },
  {
    id: "reviews",
    imageUrl:
      "https://www.datocms-assets.com/85660/1791219257-metro_architecture_lounge_horizontal_willengelmann.jpg?w=883",
    stripeColor: "#b57ca9",
  },
  {
    id: "experience",
    imageUrl: "https://www.datocms-assets.com/85660/1791219257-metro-interior-eli-ritter.jpg?w=883",
    stripeColor: "#5da5bd",
  },
  {
    id: "visit",
    imageUrl:
      "https://www.datocms-assets.com/85660/1791219257-metrocinema_interior_checkin_horizontal_wide.jpg?w=883",
    stripeColor: "#c78a9d",
  },
];

export const FEATURED_FILM: Movie = {
  slug: "dune-part-three",
  title: "Dune: Part Three",
  badge: "Dec 17",
  posterUrl: "https://www.datocms-assets.com/85660/1796067455-hem4xkc0ja8ftsne8f7oukcjv7z.jpg?w=280",
  backdropUrl:
    "https://www.datocms-assets.com/85660/1796671663-ertve1omut3ofo5cwi34cauuuki.jpg?w=700",
  rating: "PG-13",
  runtime: "2h 48m",
  genre: "Sci-Fi · Epic",
  synopsis:
    "The monumental conclusion to Denis Villeneuve's Arrakis saga arrives on opening weekend in your own private suite, paired with The Emperor's Banquet family-style tasting menu.",
  availability: [
    {
      suiteLabel: "4 seats",
      seats: 4,
      slots: [
        { time: "2:00p", available: true, price: 250 },
        { time: "2:15p", available: false, price: 250 },
        { time: "2:30p", available: false, price: 250 },
        { time: "3:00p", available: true, price: 250 },
        { time: "3:30p", available: false, price: 250 },
        { time: "7:00p", available: false, price: 400 },
        { time: "7:30p", available: false, price: 250 },
        { time: "8:15p", available: false, price: 250 },
      ],
    },
    {
      suiteLabel: "8 seats",
      seats: 8,
      slots: [
        { time: "2:00p", available: true, price: 450 },
        { time: "2:15p", available: true, price: 450 },
        { time: "2:30p", available: true, price: 450 },
        { time: "2:45p", available: true, price: 450 },
        { time: "7:00p", available: false, price: 650 },
        { time: "7:15p", available: false, price: 650 },
      ],
    },
    {
      suiteLabel: "12 seats",
      seats: 12,
      slots: [
        { time: "2:30p", available: false, price: 650 },
        { time: "3:00p", available: true, price: 650 },
        { time: "3:45p", available: true, price: 650 },
        { time: "7:45p", available: false, price: 850 },
        { time: "8:30p", available: false, price: 850 },
        { time: "8:45p", available: false, price: 850 },
      ],
    },
  ],
};

export const PROMO_CARDS: PromoCard[] = [
  {
    title: "The Emperor's Banquet",
    description:
      "Inspired by the contrasting worlds of Dune, this family-style dining experience moves from the resourcefulness of the Fremen to the opulence of the Great Houses.",
    href: "/#dinner-and-a-movie",
    imageUrl:
      "https://www.datocms-assets.com/85660/1795017007-emperorsbanquet-secondcourse.jpg?w=500",
    imageAlt: "The Emperor's Banquet Main Course",
  },
  {
    title: "METROBALL 2026",
    description:
      "Your own private cinema. A spectacular New Year's Eve party. One unforgettable midnight.",
    href: "/#how-it-works",
    imageUrl: "https://www.datocms-assets.com/85660/1796087799-audrey-card.jpg?w=500",
    imageAlt: "Audrey",
  },
];

export const NOW_PLAYING_MOVIES: Movie[] = [
  {
    slug: "hunger-games-sunrise-on-the-reaping",
    title: "The Hunger Games: Sunrise on the Reaping",
    posterUrl:
      "https://www.datocms-assets.com/85660/1794330776-hungergamessunrise-poster.jpg?w=280",
    rating: "PG-13",
    runtime: "2h 22m",
    genre: "Action · Sci-Fi",
    synopsis:
      "Revisit Panem twenty-four years before Katniss Everdeen on the morning of the fiftieth Hunger Games reaping.",
    availability: [
      {
        suiteLabel: "4 seats",
        seats: 4,
        slots: [
          { time: "2:00p", available: true, price: 250 },
          { time: "3:00p", available: true, price: 250 },
          { time: "7:00p", available: true, price: 400 },
        ],
      },
      {
        suiteLabel: "8 seats",
        seats: 8,
        slots: [
          { time: "2:15p", available: true, price: 450 },
          { time: "7:15p", available: true, price: 650 },
        ],
      },
    ],
  },
  {
    slug: "elf",
    title: "Elf",
    posterUrl: "https://www.datocms-assets.com/85660/1762070528-elf_1920px.jpg?w=280",
    rating: "PG",
    runtime: "1h 37m",
    genre: "Comedy · Holiday Classic",
    synopsis:
      "Buddy the Elf travels from the North Pole to New York City to meet his biological father and spread holiday cheer in your private room.",
    availability: [
      {
        suiteLabel: "4 seats",
        seats: 4,
        slots: [
          { time: "2:00p", available: true, price: 250 },
          { time: "5:00p", available: true, price: 320 },
          { time: "8:00p", available: true, price: 400 },
        ],
      },
    ],
  },
  {
    slug: "avengers-doomsday",
    title: "Avengers: Doomsday",
    badge: "Dec 17",
    posterUrl:
      "https://www.datocms-assets.com/85660/1795707368-1zqwklwc1zlbbbtiwzmkmwemwnt.jpg?w=280",
    rating: "PG-13",
    runtime: "2h 55m",
    genre: "Action · Adventure",
    synopsis:
      "Earth's mightiest heroes face their greatest multiversal reckoning on opening weekend with private suite dining.",
    availability: [
      {
        suiteLabel: "4 seats",
        seats: 4,
        slots: [
          { time: "2:30p", available: true, price: 250 },
          { time: "7:30p", available: true, price: 400 },
        ],
      },
      {
        suiteLabel: "12 seats",
        seats: 12,
        slots: [
          { time: "3:00p", available: true, price: 650 },
          { time: "8:00p", available: false, price: 850 },
        ],
      },
    ],
  },
  {
    slug: "the-odyssey",
    title: "The Odyssey",
    posterUrl: "https://www.datocms-assets.com/85660/1784656487-the-odyssey-poster.jpg?w=280",
    rating: "R",
    runtime: "2h 40m",
    genre: "Mythic Epic · Drama",
    synopsis:
      "Christopher Nolan brings Homer's ancient voyage to life in razor-sharp private projection and uncompressed surround sound.",
    availability: [
      {
        suiteLabel: "4 seats",
        seats: 4,
        slots: [
          { time: "2:00p", available: true, price: 250 },
          { time: "7:00p", available: true, price: 400 },
        ],
      },
    ],
  },
  {
    slug: "focker-in-law",
    title: "Focker-in-Law",
    posterUrl:
      "https://www.datocms-assets.com/85660/1791990813-gpdzdeehaoayqxh2ra6yayedsss.jpg?w=280",
    rating: "PG-13",
    runtime: "1h 48m",
    genre: "Comedy",
    synopsis:
      "The Byrnes-Focker family reunion spirals into holiday chaos over dinner, cocktails, and brand-new wedding rules.",
    availability: [
      {
        suiteLabel: "4 seats",
        seats: 4,
        slots: [
          { time: "3:00p", available: true, price: 250 },
          { time: "8:15p", available: true, price: 400 },
        ],
      },
    ],
  },
  {
    slug: "violent-night-2",
    title: "Violent Night 2",
    posterUrl:
      "https://www.datocms-assets.com/85660/1791990734-7hpvgitdw9ngw3iy4tfrrugnbun.jpg?w=280",
    rating: "R",
    runtime: "1h 54m",
    genre: "Action · Dark Comedy",
    synopsis:
      "Santa Claus is back off the nice list—bringing high-octane seasonal mayhem to a brand-new festive showdown.",
    availability: [
      {
        suiteLabel: "6 seats",
        seats: 6,
        slots: [
          { time: "4:00p", available: true, price: 350 },
          { time: "9:00p", available: true, price: 500 },
        ],
      },
    ],
  },
  {
    slug: "dune",
    title: "Dune: Part One",
    posterUrl:
      "https://www.datocms-assets.com/85660/1796067309-8hod5bquuv9ddecabiyvixljzz9.jpg?w=280",
    rating: "PG-13",
    runtime: "2h 35m",
    genre: "Sci-Fi · Epic",
    synopsis:
      "Relive Paul Atreides' first arrival on Arrakis ahead of Dune: Part Three in full private cinema splendor.",
    availability: [
      {
        suiteLabel: "4 seats",
        seats: 4,
        slots: [{ time: "2:00p", available: true, price: 250 }],
      },
    ],
  },
  {
    slug: "dune-part-two",
    title: "Dune: Part Two",
    posterUrl:
      "https://www.datocms-assets.com/85660/1796067455-hem4xkc0ja8ftsne8f7oukcjv7z.jpg?w=280",
    rating: "PG-13",
    runtime: "2h 46m",
    genre: "Sci-Fi · Epic",
    synopsis:
      "Paul Atreides unites with Chani and the Fremen on a path of vengeance against the conspirators who destroyed his family.",
    availability: [
      {
        suiteLabel: "8 seats",
        seats: 8,
        slots: [{ time: "3:00p", available: true, price: 450 }],
      },
    ],
  },
];

export const ALL_MOVIES: Movie[] = [FEATURED_FILM, ...NOW_PLAYING_MOVIES];

export const EXPERIENCE_CARDS: ExperienceCard[] = [
  {
    title: "Private Suites",
    description: "Your own screening room for your favorite people",
    ctaLabel: "The Room",
    href: "/#experience",
    imageUrl: "https://metrocinema.com/_app/immutable/assets/feature1.df4sW2_a.jpeg",
    imageAlt:
      "Guests enjoying a private screening in a Metro Private Cinema suite with plush seating and a large projection screen",
  },
  {
    title: "Themed Menus",
    description: "Delicious, family-style meals inspired by the movie",
    ctaLabel: "The Food",
    href: "/#dinner-and-a-movie",
    imageUrl: "https://metrocinema.com/_app/immutable/assets/feature2.BJZZrIZk.jpeg",
    imageAlt:
      "Themed, family-style dish with fresh vegetables served as part of Metro Private Cinema’s in-suite dining experience",
  },
  {
    title: "Movies You’ll Love",
    description: "Blockbusters on opening weekend alongside indies and classics",
    ctaLabel: "The Screen",
    href: "/movies",
    imageUrl: "https://metrocinema.com/_app/immutable/assets/feature3.CeZCj7_Y.jpeg",
    imageAlt:
      "Vintage-style movie projector casting light during a private screening at Metro Private Cinema",
  },
];

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    number: "1",
    title: "Book Your Suite",
    description:
      "Our screening rooms range in size from 4 to 20 seats, perfect for any size party.",
  },
  {
    number: "2",
    title: "Pick Your Movie",
    description:
      "Choose from the latest blockbusters, indie and arthouse films, or fan-favorite classics. Change your mind anytime. You can even use your suite to watch sports, play video games, or host a meeting.",
  },
  {
    number: "3",
    title: "Choose Your Menu",
    description:
      "Our movie-themed feasts are crafted to delight every guest. Served family style in your private suite before the show.",
  },
  {
    number: "4",
    title: "Invite Your Friends",
    description:
      "Send a beautiful and fun invitation to your friends. We’ll collect their dietary restrictions and capture a payment method if you are splitting the bill.",
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    quote:
      "“What a unique, beautiful, and fun experience! Metro Cinema has taken going to the movies to the next level.”",
    author: "Savanna W.",
    platform: "Google Review",
    avatarUrl: "https://www.datocms-assets.com/85660/1788541875-savannah-w.jpg?w=48",
  },
  {
    quote:
      "“Everything about the experience was first-class. The entire venue is a cinephile's delight.”",
    author: "Anthony L.",
    platform: "Yelp Review",
    avatarUrl: "https://www.datocms-assets.com/85660/1788541538-anthony-l.jpg?w=40",
  },
  {
    quote: "“This is the coolest new experience in NYC!”",
    author: "Sharm S.",
    platform: "Yelp Review",
    avatarUrl: "https://www.datocms-assets.com/85660/1788541649-sharm-s.jpg?w=40",
  },
  {
    quote:
      "“My meal was top-tier. Dessert was fun, and the private screening room was amazing.”",
    author: "Anna H.",
    platform: "Google Review",
    avatarUrl: "https://www.datocms-assets.com/85660/1788541875-anna-h.jpg?w=40",
  },
  {
    quote: "“5 stars, can’t miss! Major Bday memories! Love, Love, loved it!”",
    author: "Mika’il S.",
    platform: "Google Review",
    avatarUrl: "https://www.datocms-assets.com/85660/1788541875-mikail-s.jpg?w=40",
  },
];

export const EXPERIENCE_GALLERY_IMAGES: string[] = [
  "https://www.datocms-assets.com/85660/1791219257-metro-interior-eli-ritter.jpg?w=883",
  "https://www.datocms-assets.com/85660/1791219257-metrofunmoviecrowdmj.jpg?w=883",
  "https://www.datocms-assets.com/85660/1791219257-studiosession192_willengelmann.jpg?w=883",
  "https://www.datocms-assets.com/85660/1791219257-eazyeli-lfgn-3663.jpg?w=883",
  "https://www.datocms-assets.com/85660/1791219258-metrocinema_interior_suitemedium_horizontal.jpg?w=883",
  "https://www.datocms-assets.com/85660/1791219258-wcp06165.jpg?w=883",
  "https://www.datocms-assets.com/85660/1791219257-metrocinema_interior_checkin_horizontal_wide.jpg?w=883",
  "https://www.datocms-assets.com/85660/1791219258-one_spoon_of_chocolat_ny_04292026_mc_00255.jpg?w=883",
  "https://www.datocms-assets.com/85660/1791219257-dropping-food-off.jpg?w=883",
  "https://www.datocms-assets.com/85660/1791219257-metro_people_candid_horizontal_03_oliverstamatatos.jpg?w=883",
  "https://www.datocms-assets.com/85660/1791219257-metro_architecture_lounge_horizontal_willengelmann.jpg?w=883",
  "https://www.datocms-assets.com/85660/1791219257-9665_willengelmann.jpg?w=883",
];

export const SUITE_OPTIONS: SuiteOption[] = [
  { seats: 4, label: "4 seats", guestRange: "2-4", basePrice: 250 },
  { seats: 6, label: "6 seats", guestRange: "4-6", basePrice: 350 },
  { seats: 8, label: "8 seats", guestRange: "2-8", basePrice: 450 },
  { seats: 12, label: "12 seats", guestRange: "9-12", basePrice: 650 },
  { seats: 20, label: "20 seats", guestRange: "6-20", basePrice: 950 },
];

export interface DrawerTimeSlot {
  time: string;
  available: boolean;
  price: number;
}

export function getSlotsForSuiteAndDate(seats: number, day: number): DrawerTimeSlot[] {
  if (seats === 4 && day === 17) {
    return [
      { time: "2:00pm", available: true, price: 250 },
      { time: "2:15pm", available: false, price: 250 },
      { time: "2:30pm", available: false, price: 250 },
      { time: "3:00pm", available: true, price: 250 },
      { time: "3:30pm", available: false, price: 250 },
      { time: "7:00pm", available: false, price: 400 },
      { time: "7:30pm", available: false, price: 250 },
      { time: "8:15pm", available: false, price: 250 },
    ];
  }

  const base = SUITE_OPTIONS.find((s) => s.seats === seats)?.basePrice ?? 250;
  const eveningPrice = base + 150;
  return [
    { time: "2:00pm", available: true, price: base },
    { time: "2:30pm", available: day % 2 === 1, price: base },
    { time: "3:15pm", available: true, price: base },
    { time: "6:45pm", available: day !== 18, price: eveningPrice },
    { time: "7:30pm", available: true, price: eveningPrice },
    { time: "8:30pm", available: day % 3 !== 0, price: eveningPrice },
  ];
}

export const FOOTER_COL_1 = [
  { label: "About", href: "/#dinner-and-a-movie" },
  { label: "News", href: "/#reviews" },
  { label: "Accessibility", href: "/#visit" },
  {
    label: "Careers",
    href: "https://culinaryagents.com/entities/918777-Metro-Private-Cinema",
    external: true,
  },
  { label: "House Rules", href: "/#how-it-works" },
  { label: "Contact Us", href: "/#visit" },
  { label: "Newsletter", href: "/#visit" },
];

export const FOOTER_COL_2 = [
  { label: "Movies", href: "/movies" },
  { label: "Menus", href: "/#dinner-and-a-movie" },
  { label: "Bar", href: "/#experience" },
  { label: "Events", href: "/#how-it-works" },
  { label: "Gift Cards", href: "/#how-it-works" },
  { label: "Pricing", href: "/#how-it-works" },
  { label: "FAQ", href: "/#how-it-works" },
];

export const SOCIAL_LINKS = [
  { label: "Navigate to Instagram", href: "https://www.instagram.com/metrocinema", icon: "instagram" },
  { label: "Navigate to Threads", href: "https://www.threads.com/@metrocinema", icon: "threads" },
  { label: "Navigate to Facebook", href: "https://www.facebook.com/metroprivatecinema", icon: "facebook" },
  {
    label: "Navigate to YouTube",
    href: "https://www.youtube.com/channel/UCOYMmWjvJWi8neS8QUrOO6g",
    icon: "youtube",
  },
  { label: "Navigate to Newsletter", href: "/#visit", icon: "mail" },
];

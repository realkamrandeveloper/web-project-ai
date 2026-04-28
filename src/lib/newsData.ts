export type CategorySlug = "politics" | "tech" | "sports" | "world" | "business" | "culture";

export type Category = {
  name: string;
  slug: CategorySlug;
  description: string;
};

export type Article = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  image: string;
  category: CategorySlug;
  author: string;
  authorRole: string;
  createdAt: string;
  readTime: string;
  featured?: boolean;
  trendingScore: number;
  tags: string[];
};

export type Journalist = {
  name: string;
  role: string;
  bio: string;
  image: string;
};

export const categories: Category[] = [
  {
    name: "Politics",
    slug: "politics",
    description: "Policy, civic power, elections, and accountability reporting.",
  },
  {
    name: "Tech",
    slug: "tech",
    description: "The platforms, startups, AI systems, and infrastructure changing daily life.",
  },
  {
    name: "Sports",
    slug: "sports",
    description: "Match analysis, athlete profiles, leagues, and sports business.",
  },
  {
    name: "World",
    slug: "world",
    description: "Global conflict, diplomacy, climate, migration, and culture.",
  },
  {
    name: "Business",
    slug: "business",
    description: "Markets, companies, labor, consumer trends, and economic policy.",
  },
  {
    name: "Culture",
    slug: "culture",
    description: "Film, literature, cities, food, arts, and the ideas shaping society.",
  },
];

export const articles: Article[] = [
  {
    id: "art-001",
    slug: "parliament-budget-session-reforms",
    title: "Budget session opens with a sharper focus on local services and digital governance",
    excerpt:
      "Lawmakers returned to a crowded agenda, with municipal funding, public data standards, and energy subsidies at the center of debate.",
    image:
      "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&w=1600&q=80",
    category: "politics",
    author: "Maha Qureshi",
    authorRole: "Senior Political Correspondent",
    createdAt: "2026-04-27T08:30:00.000Z",
    readTime: "6 min read",
    featured: true,
    trendingScore: 96,
    tags: ["Budget", "Governance", "Policy"],
    content: [
      "The new budget session began with unusually detailed committee briefings on the cost of local services, the digitization of public records, and safeguards for citizen data.",
      "Officials say the package is designed to shorten response times for permits, improve transparency in municipal spending, and give local councils a clearer channel for emergency funding.",
      "Opposition leaders welcomed the focus on delivery but questioned whether ministries have enough technical capacity to execute the reforms before the next fiscal year.",
    ],
  },
  {
    id: "art-002",
    slug: "ai-chip-startups-energy-efficient-race",
    title: "AI chip startups race to cut data-center energy costs without slowing model training",
    excerpt:
      "A new wave of semiconductor companies is betting that inference efficiency will decide the next phase of AI infrastructure spending.",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=80",
    category: "tech",
    author: "Danish Malik",
    authorRole: "Technology Editor",
    createdAt: "2026-04-27T10:15:00.000Z",
    readTime: "5 min read",
    featured: true,
    trendingScore: 92,
    tags: ["AI", "Chips", "Cloud"],
    content: [
      "Chip designers are shifting their pitch from raw benchmark numbers to total cost of ownership as enterprise AI deployments move from pilots into always-on production systems.",
      "Several startups are focusing on memory bandwidth, model compression, and specialized inference pipelines that can reduce power draw during peak traffic.",
      "Cloud providers remain cautious, but procurement teams say energy performance is becoming a first-order metric in long-term infrastructure contracts.",
    ],
  },
  {
    id: "art-003",
    slug: "city-final-tactical-masterclass",
    title: "City win the final after a late tactical switch unlocks the midfield",
    excerpt:
      "A quiet substitution in the 72nd minute changed the shape of the match and delivered a title-clinching goal.",
    image:
      "https://images.unsplash.com/photo-1517927033932-b3d18e61fb3a?auto=format&fit=crop&w=1600&q=80",
    category: "sports",
    author: "Sara Iqbal",
    authorRole: "Sports Analyst",
    createdAt: "2026-04-26T21:20:00.000Z",
    readTime: "4 min read",
    featured: true,
    trendingScore: 88,
    tags: ["Football", "Final", "Analysis"],
    content: [
      "The final looked locked until City moved their deepest midfielder five meters higher and forced the opposition back line into a series of rushed clearances.",
      "The decisive move arrived after a recycled corner, with the winning side overloading the half-space before cutting the ball across the six-yard box.",
      "Coaches on both benches described the match as a study in small adjustments, where the margins were measured in timing rather than possession.",
    ],
  },
  {
    id: "art-004",
    slug: "climate-talks-coastal-cities",
    title: "Coastal cities push for direct climate finance as flood defenses lag behind risk models",
    excerpt:
      "Mayors from vulnerable ports want faster access to adaptation funds and common standards for resilience planning.",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80",
    category: "world",
    author: "Omar Siddiqui",
    authorRole: "Global Affairs Reporter",
    createdAt: "2026-04-26T13:05:00.000Z",
    readTime: "7 min read",
    featured: true,
    trendingScore: 84,
    tags: ["Climate", "Cities", "Diplomacy"],
    content: [
      "A coalition of coastal cities is asking international lenders to create direct financing windows for sea walls, drainage networks, and emergency shelters.",
      "Urban planners argue that current funding cycles move slower than updated risk models, leaving fast-growing neighborhoods exposed to repeated flood damage.",
      "Negotiators say a compromise may involve verified local resilience plans paired with national oversight to reduce duplication and speed approvals.",
    ],
  },
  {
    id: "art-005",
    slug: "market-open-exporters-rupee",
    title: "Exporters rally as currency stability eases pricing pressure in spring contracts",
    excerpt:
      "Textile and software firms reported stronger forward bookings after a calmer month in the currency market.",
    image:
      "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1600&q=80",
    category: "business",
    author: "Nadia Farooq",
    authorRole: "Business Desk Lead",
    createdAt: "2026-04-25T11:00:00.000Z",
    readTime: "5 min read",
    trendingScore: 81,
    tags: ["Markets", "Exports", "Currency"],
    content: [
      "Export-heavy companies gained during morning trade as currency stability helped sales teams lock in prices for spring and early summer orders.",
      "Analysts cautioned that logistics costs remain uneven, but said the reduction in exchange-rate volatility improves planning for smaller suppliers.",
      "Technology services firms also noted a pickup in contract renewals as overseas clients returned to annual procurement cycles.",
    ],
  },
  {
    id: "art-006",
    slug: "independent-cinema-new-wave",
    title: "Independent cinema finds a new audience through city micro-theaters and streaming clubs",
    excerpt:
      "Filmmakers are building smaller, loyal communities instead of waiting for national distribution windows.",
    image:
      "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1600&q=80",
    category: "culture",
    author: "Areeba Khan",
    authorRole: "Culture Critic",
    createdAt: "2026-04-25T15:40:00.000Z",
    readTime: "6 min read",
    trendingScore: 74,
    tags: ["Film", "Cities", "Streaming"],
    content: [
      "A network of small theaters, university halls, and curated streaming clubs is creating a new release path for independent films that once struggled to leave festivals.",
      "Directors say the model allows for longer conversations with audiences and gives local sponsors a clearer reason to support screenings.",
      "The economics remain fragile, but repeat attendance suggests that smaller communities can sustain ambitious work when programming feels personal.",
    ],
  },
  {
    id: "art-007",
    slug: "cybersecurity-public-health-systems",
    title: "Public health systems upgrade cyber drills after ransomware attempts rise",
    excerpt:
      "Hospitals are practicing manual workflows and faster recovery plans as attackers target critical records systems.",
    image:
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1600&q=80",
    category: "tech",
    author: "Danish Malik",
    authorRole: "Technology Editor",
    createdAt: "2026-04-24T09:10:00.000Z",
    readTime: "4 min read",
    trendingScore: 78,
    tags: ["Cybersecurity", "Health", "Infrastructure"],
    content: [
      "Regional hospitals are running tabletop exercises that simulate outages in scheduling, billing, and electronic medical records platforms.",
      "Security teams are prioritizing backup integrity and staff training after several attempted ransomware campaigns targeted third-party service providers.",
      "Administrators say the goal is not only preventing intrusions but also maintaining clinical continuity if a system must be taken offline.",
    ],
  },
  {
    id: "art-008",
    slug: "youth-cricket-academies-data",
    title: "Youth cricket academies adopt data tools once reserved for national teams",
    excerpt:
      "Affordable sensors and video analysis are changing how young players measure fitness, workload, and technique.",
    image:
      "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=1600&q=80",
    category: "sports",
    author: "Sara Iqbal",
    authorRole: "Sports Analyst",
    createdAt: "2026-04-23T16:25:00.000Z",
    readTime: "5 min read",
    trendingScore: 73,
    tags: ["Cricket", "Data", "Training"],
    content: [
      "Local academies are using mobile cameras, wearable trackers, and basic analytics dashboards to give young players feedback once available only to elite squads.",
      "Coaches say the best tools are the ones that simplify decisions: when to rest a fast bowler, how to adjust a batting stance, and where fielding reactions slow down.",
      "Parents remain cautious about over-measurement, but academies argue the data helps prevent injuries when paired with experienced coaching.",
    ],
  },
];

export const journalists: Journalist[] = [
  {
    name: "Maha Qureshi",
    role: "Senior Political Correspondent",
    bio: "Covers parliament, regulatory reform, and public accountability with a focus on policy impact.",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Danish Malik",
    role: "Technology Editor",
    bio: "Reports on AI infrastructure, cybersecurity, startups, and the economics of platform shifts.",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Sara Iqbal",
    role: "Sports Analyst",
    bio: "Explains match strategy, athlete development, and the business of modern sport.",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Omar Siddiqui",
    role: "Global Affairs Reporter",
    bio: "Tracks climate diplomacy, migration, security, and international institutions.",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=80",
  },
];

export const breakingNews = [
  "Election commission announces new transparency portal for district-level results.",
  "Central bank keeps policy rate unchanged and flags lower food inflation.",
  "Storm warnings issued for coastal districts as emergency teams move equipment.",
  "National hockey side names younger squad for the continental championship.",
];
export type MembershipTier = "Gold" | "Silver" | "Platinum";

export type DemoAccount = {
  id: string;
  name: string;
  firstName: string;
  email: string;
  password: string;
  membership: MembershipTier;
  preferredService: string;
  points: number;
  beautyScore: number;
  initials: string;
};

export const DEMO_ACCOUNTS: DemoAccount[] = [
  {
    id: "sarah",
    name: "Sarah Nguyen",
    firstName: "Sarah",
    email: "sarah@seene.ai",
    password: "123456",
    membership: "Gold",
    preferredService: "Hair Coloring",
    points: 8450,
    beautyScore: 84,
    initials: "SN",
  },
  {
    id: "emily",
    name: "Emily Johnson",
    firstName: "Emily",
    email: "emily@seene.ai",
    password: "123456",
    membership: "Silver",
    preferredService: "Blow Dry & Style",
    points: 3200,
    beautyScore: 76,
    initials: "EJ",
  },
  {
    id: "fatima",
    name: "Fatima Al Mansoori",
    firstName: "Fatima",
    email: "fatima@seene.ai",
    password: "123456",
    membership: "Platinum",
    preferredService: "Signature Treatment",
    points: 15800,
    beautyScore: 92,
    initials: "FA",
  },
];

export const USER = {
  name: "Sarah Nguyen",
  firstName: "Sarah",
  age: 32,
  membership: "Gold" as const,
  points: 8450,
  beautyScore: 84,
  preferredStylist: "Anna",
  preferredBranch: "Dubai Marina",
  preferredTime: "Friday Afternoon",
  hairColor: "Cool Brown",
  hairLength: "Medium",
  lastColoring: "45 days ago",
  hairCondition: "Dry Ends",
  damageLevel: "Medium",
  hydration: "Low",
  goals: ["Shine", "Repair", "Color Protection"],
  favoriteServices: ["Coloring", "Hair Treatment"],
  favoriteProducts: ["Shampoo", "Conditioner"],
};

export const BEAUTY_SCORE = {
  overall: 84,
  breakdown: [
    { label: "Hair Health", score: 88, color: "#D4A373" },
    { label: "Hydration", score: 82, color: "#A9763F" },
    { label: "Color Retention", score: 80, color: "#8D6E63" },
    { label: "Maintenance", score: 86, color: "#E6C9A8" },
  ],
};

export const AI_INSIGHT = {
  message: "Your color retention is starting to fade.",
  action: "Book a touch-up within 7 days to restore vibrancy.",
  urgency: "high" as const,
};

export const RECOMMENDED_SERVICE = {
  name: "Root Touch-Up",
  match: 95,
  reason: "45 days since your last coloring session.",
  duration: "90 minutes",
  price: "AED 350",
  stylist: "Anna",
  branch: "Dubai Marina",
};

export const BEAUTY_TIMELINE = [
  {
    id: "1",
    date: "May 1, 2025",
    service: "Hair Coloring",
    stylist: "Anna",
    branch: "Dubai Marina",
    notes: "Added cool brown balayage highlights with toning.",
    results: "Excellent vibrancy, +8 color retention score.",
  },
  {
    id: "2",
    date: "March 10, 2025",
    service: "Repair Treatment",
    stylist: "Anna",
    branch: "Dubai Marina",
    notes: "Deep conditioning and Olaplex protein treatment.",
    results: "Improved elasticity by 30%, ends significantly healthier.",
  },
  {
    id: "3",
    date: "January 20, 2025",
    service: "Color Refresh",
    stylist: "Anna",
    branch: "Dubai Marina",
    notes: "Toning treatment to enhance and restore cool brown tones.",
    results: "Restored vibrancy and shine, +5 hydration score.",
  },
  {
    id: "4",
    date: "November 5, 2024",
    service: "Scalp Treatment",
    stylist: "Anna",
    branch: "Dubai Marina",
    notes: "Hydrating scalp mask and gentle exfoliation.",
    results: "Improved scalp health, reduced dryness.",
  },
];

export const UPCOMING_APPOINTMENTS: {
  id: string;
  service: string;
  date: string;
  time: string;
  stylist: string;
  branch: string;
}[] = [
  {
    id: "apt1",
    service: "Color Refresh",
    date: "June 20",
    time: "3:00 PM",
    stylist: "Anna",
    branch: "Dubai Marina",
  },
];

export const REWARDS_CATALOG = [
  { id: "1", title: "Free Hair Treatment", points: 5000, icon: "droplet" as const, available: true },
  { id: "2", title: "Product Voucher", points: 3000, icon: "shopping-bag" as const, available: true },
  { id: "3", title: "VIP Upgrade", points: 8000, icon: "award" as const, available: true },
  { id: "4", title: "Exclusive Event Access", points: 10000, icon: "star" as const, available: false },
];

export const PROGRESS_DATA = [
  { label: "Hair Health", before: 70, after: 84, unit: "/100" },
  { label: "Hydration", before: 65, after: 82, unit: "/100" },
  { label: "Color Retention", before: 72, after: 89, unit: "/100" },
];

export const AI_RESPONSES: Record<string, string> = {
  "What should I do for my hair this month?":
    "Based on your profile, I recommend a Root Touch-Up and Deep Hydration Treatment this month. Your last coloring was 45 days ago and your hydration score is at 82%, below the optimal threshold. Anna is available Friday afternoons at Dubai Marina — shall I book you in?",
  "Recommend a treatment.":
    "For your hair type — Cool Brown with dry ends — I recommend the Olaplex Bonding Treatment paired with a Scalp Hydration Mask. This addresses your low hydration score and protects your color investment. Estimated time: 75 minutes. Price: AED 280.",
  "How can I improve my beauty score?":
    "Your current score is 84/100. To reach 90+, focus on three things: book your overdue color touch-up (+4 pts), add a weekly at-home hydration mask (+2 pts), and use heat protection before styling (+2 pts). I can book your touch-up right now if you'd like.",
  "Which products should I use?":
    "For Cool Brown hair with dry ends, I recommend: Olaplex No.3 Hair Perfector (weekly), Redken Color Extend Shampoo & Conditioner (daily), and Moroccanoil Treatment Oil for styling. These will noticeably improve your hydration and color retention scores.",
};

export const BOOKING_SLOTS = [
  { id: "1", time: "2:00 PM", available: true, isRecommended: false },
  { id: "2", time: "3:30 PM", available: true, isRecommended: true },
  { id: "3", time: "5:00 PM", available: true, isRecommended: false },
];

export type Message = {
  id: string;
  role: "user" | "assistant";
  text: string;
};

export const INITIAL_AI_MESSAGES: Message[] = [
  {
    id: "0",
    role: "assistant",
    text: "Hello Sarah! I've analysed your beauty profile. Your color retention is at 80% — I recommend a touch-up within 7 days. How can I help you today?",
  },
];

export const INITIAL_BOOKING_MESSAGES: Message[] = [
  {
    id: "b1",
    role: "assistant",
    text: "Hi Sarah! I'm your personal booking assistant. I already know your preferences — Anna, Dubai Marina, Friday afternoons. What would you like to book?",
  },
];

export const BOOKING_RECOMMENDATION = {
  service: "Root Touch-Up",
  confidence: 92,
  reason: "Your color retention has dropped to 65. A Root Touch-Up is recommended within 7 days.",
  expectedOutcome: {
    beautyScoreBefore: 84,
    beautyScoreAfter: 89,
    colorRetentionBefore: 65,
    colorRetentionAfter: 82,
  },
  why: [
    { label: "Last color treatment", value: "45 days ago" },
    { label: "Color Retention score", value: "65 / 100" },
    { label: "Usual revisit cycle", value: "Every 6 weeks" },
    { label: "AI Confidence", value: "92%" },
  ],
};

export const BOOKING_BEAUTY_TWIN_INSIGHTS = [
  "Visits every 6 weeks",
  "Prefers Anna",
  "Usually books Friday afternoons",
  "Color treatment due now",
];

export const BOOKING_OUTCOME = {
  beautyScoreDelta: 5,
  colorRetentionDelta: 17,
};

export const BOOKING_UPSELL = {
  service: "Repair Treatment",
  price: "AED 180",
  metricLabel: "Hair Health",
  metricDelta: 12,
  revenueDelta: "AED 180",
};

export const BOOKING_NEXT_MILESTONE = {
  label: "Recommended revisit",
  value: "In 6 weeks",
  dateLabel: "Expected date",
  dateValue: "August 2",
};

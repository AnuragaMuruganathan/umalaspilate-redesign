export const WHATSAPP_URL = "https://wa.me/6281337035677";
export const DIRECTIONS_URL = "https://maps.app.goo.gl/j4dze5Cw6w6YYSzM8";
export const MAP_URL = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7888.5445711256025!2d115.16237249999999!3d-8.6656345!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd24771e864f379%3A0x1cc856863ad45621!2sUmalas%20Pilates%20Studio!5e0!3m2!1sen!2sid!4v1779671425960!5m2!1sen!2sid";

export const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Classes", href: "#classes" },
  { label: "Schedule", href: "#schedule" },
  { label: "Pricing", href: "#pricing" },
  { label: "T&C", href: "#terms" },
];

export const values = [
  { title: "Small classes", text: "A maximum of seven participants keeps every session personal." },
  { title: "Expert instructors", text: "Certified specialists bring precision and care to your practice." },
  { title: "Flexible formats", text: "Choose group, private, or duo sessions around your goals." },
  { title: "A Bali sanctuary", text: "A calm, welcoming studio in the heart of Kerobokan Kelod." },
];

export const classes = [
  { name: "Active Agers", text: "Thoughtful reformer work for adults 45+, focused on balance, bone density, mobility, and functional strength.", tag: "Max 7 / All levels" },
  { name: "Back Care", text: "Gentle, precise sessions that support spinal mobility, deep stability, and everyday confidence.", tag: "Max 7 / Beginner friendly" },
  { name: "Lymphatic Flow", text: "Slow, controlled sequences and diaphragmatic breathing for gentle, restorative movement.", tag: "Max 7 / Beginner friendly" },
  { name: "Abs + Back + Core", text: "Targeted strength for the abdominals, back, and deep stabilisers, with careful attention to alignment.", tag: "Max 7 / All levels" },
  { name: "Jump", text: "Rhythmic reformer cardio that builds coordination, power, and endurance.", tag: "Max 7 / All levels" },
  { name: "Deep Stretch", text: "Sustained, mindful stretches for hips, hamstrings, shoulders, and spine.", tag: "Recovery / Flexibility" },
];

export type ScheduleSlot = { time: string; name: string; instructor: string };
export const schedule: { day: string; slots: ScheduleSlot[] }[] = [
  { day: "Monday", slots: [
    { time: "07:00–08:00", name: "Advance", instructor: "Hyacintha" },
    { time: "08:00–09:00", name: "Precise Alignment", instructor: "Ray" },
    { time: "09:00–10:00", name: "Slow Burn", instructor: "Ray" },
  ] },
  { day: "Tuesday", slots: [
    { time: "08:00–09:00", name: "Active Agers", instructor: "Ophelia" },
    { time: "09:00–10:00", name: "Back Care", instructor: "Ophelia" },
    { time: "05:00–05:45", name: "Express Hot Burn", instructor: "Hyacintha" },
  ] },
  { day: "Wednesday", slots: [
    { time: "08:00–09:00", name: "Slow Burn", instructor: "Ray" },
    { time: "09:00–10:00", name: "Abs + Back + Core", instructor: "Ray" },
  ] },
  { day: "Thursday", slots: [
    { time: "08:00–09:00", name: "Active Agers", instructor: "Ophelia" },
    { time: "09:00–10:00", name: "Back Care", instructor: "Ophelia" },
    { time: "05:00–05:45", name: "Express Hot Burn", instructor: "Hyacintha" },
  ] },
  { day: "Friday", slots: [
    { time: "07:00–08:00", name: "Advance", instructor: "Hyacintha" },
    { time: "08:00–09:00", name: "Abs + Back + Core", instructor: "Ophelia" },
    { time: "09:00–10:00", name: "Jump", instructor: "Ophelia" },
  ] },
  { day: "Saturday", slots: [
    { time: "08:00–09:00", name: "Abs + Back + Core", instructor: "Ophelia" },
    { time: "09:00–10:00", name: "Burn", instructor: "Ophelia" },
  ] },
];

export const singlePrices = [
  { name: "Group class", price: "IDR 339K", detail: "Single visit / Max 7 participants" },
  { name: "Private 1-on-1", price: "IDR 950K", detail: "Specialist / IDR 734K with a general instructor" },
  { name: "Duo private", price: "IDR 1.500K", detail: "Specialist / IDR 1.100K with a general instructor" },
];

export type Package = { name: string; price: string; unit: string; validity: string; featured?: boolean };
export const packageGroups: Record<string, Package[]> = {
  Group: [
    { name: "5 sessions", price: "IDR 1.6M", unit: "Group classes", validity: "Valid 50 days / Shareable" },
    { name: "10 sessions", price: "IDR 2.6M", unit: "Group classes + 1 free", validity: "Valid 60 days / Shareable" },
    { name: "20 sessions", price: "IDR 4.5M", unit: "Group classes + 3 free", validity: "Valid 90 days / Shareable", featured: true },
    { name: "Unlimited", price: "IDR 3.6M", unit: "All group classes", validity: "Valid 30 days / Individual" },
  ],
  "Private specialist": [
    { name: "5 sessions", price: "IDR 4.5M", unit: "Private 1:1", validity: "Valid 50 days / Shareable" },
    { name: "10 sessions", price: "IDR 8.5M", unit: "Private 1:1", validity: "Valid 60 days / Shareable" },
    { name: "20 sessions", price: "IDR 16M", unit: "Private 1:1", validity: "Valid 90 days / Shareable", featured: true },
  ],
  "Private general": [
    { name: "5 sessions", price: "IDR 3.3M", unit: "Private 1:1", validity: "Valid 50 days / Shareable" },
    { name: "10 sessions", price: "IDR 6.2M", unit: "Private 1:1", validity: "Valid 60 days / Shareable" },
    { name: "20 sessions", price: "IDR 11.3M", unit: "Private 1:1", validity: "Valid 90 days / Shareable", featured: true },
  ],
  "Duo specialist": [
    { name: "5 sessions", price: "IDR 6.8M", unit: "Private duo", validity: "Valid 50 days / Shareable" },
    { name: "10 sessions", price: "IDR 12.4M", unit: "Private duo", validity: "Valid 60 days / Shareable" },
    { name: "20 sessions", price: "IDR 22.6M", unit: "Private duo", validity: "Valid 90 days / Shareable", featured: true },
  ],
  "Duo general": [
    { name: "5 sessions", price: "IDR 5.1M", unit: "Private duo", validity: "Valid 50 days / Shareable" },
    { name: "10 sessions", price: "IDR 9M", unit: "Private duo", validity: "Valid 60 days / Shareable", featured: true },
    { name: "20 sessions", price: "IDR 15.8M", unit: "Private duo", validity: "Valid 90 days / Shareable" },
  ],
  Hybrid: [
    { name: "2 private + 8 group", price: "IDR 2.8M", unit: "With a general instructor", validity: "Valid 30 days / Individual", featured: true },
    { name: "4 private + 16 group", price: "IDR 4.8M", unit: "With a general instructor", validity: "Valid 70 days / Individual" },
  ],
};

export const instructors = [
  {
    name: "Hyacintha", role: "Specialist instructor", image: "hyacintha", width: 850, height: 567,
    intro: "Precision, creativity, and advanced Pilates methodology for every session.",
    credentials: ["Fully certified STOTT PILATES® instructor", "Special populations, scoliosis, and post-rehabilitation", "Athletic conditioning and advanced movement fusion", "Craniosacral Therapy, Levels 1 & 2"],
  },
  {
    name: "Ray", role: "Specialist instructor", image: "ray", width: 850, height: 1037,
    intro: "A therapeutic approach grounded in movement science and mindful practice.",
    credentials: ["Polestar Pilates Comprehensive Studio graduate", "Teacher Trainer and Mentor", "GYROTONIC® Level 1 and TRX SMSTC Master Trainer", "Actively teaching since 2010"],
  },
  {
    name: "Ophelia", role: "General instructor", image: "ophelia", width: 850, height: 1037,
    intro: "Warm, welcoming classes with a focus on strong foundations for all levels.",
    credentials: ["STOTT PILATES® Level 1 Matwork and Reformer", "Cadillac, Chair, and Barrel trained", "Linkd Scoliosis and STOTT Pre/Post-Natal", "More than 1,000 hours of teaching experience"],
  },
];

export const testimonials = [
  { quote: "The studio is new, clean, and such a calming space. Ray is super gentle, patient, and attentive. I felt completely at ease and safe in his hands.", name: "Angeline Chang", detail: "Private duo client" },
  { quote: "I’m grateful to have found a studio that focuses on proper form and long-term body awareness instead of just trends. Umalas teaches with care and precision.", name: "Ongga Pratama", detail: "Private and group class client" },
  { quote: "Chinta did an amazing job explaining each movement and was very knowledgeable about Pilates techniques. I’m looking forward to my next class.", name: "Safira", detail: "Private session client" },
  { quote: "After going twice a week for a month, my back is no longer sore. My core strength and flexibility improved much quicker than I expected.", name: "Mark Terhoeve", detail: "Private session client" },
];

export const terms = [
  { title: "Booking policy", items: ["Bookings are confirmed by payment or WhatsApp confirmation.", "Group classes are limited to 7 participants."] },
  { title: "Cancellation policy", items: ["Cancel at least 12 hours before your class.", "Late cancellations and no-shows are charged in full."] },
  { title: "Payment terms", items: ["Pay when booking or upon arrival.", "IDR and USD accepted by cash or bank transfer."] },
  { title: "Health and safety", items: ["Tell your instructor about medical conditions before class.", "Please arrive 5–10 minutes early."] },
  { title: "Studio etiquette", items: ["Remove shoes before entering the studio.", "Keep mobile phones silent during class."] },
  { title: "Contact", items: ["WhatsApp: 0813-3703-5677", "Jl. Dukuh Indah, Kerobokan Kelod, Bali 80361"] },
];

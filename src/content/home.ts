export const hero = {
  badge: "Traditional Beauty On Demand",
  title: "Apni Celebration, apne ghar, 45 minutes mein. सजो.",
  description:
    "India's first on-demand platform for saree draping, mehendi, and occasion styling. Verified artists at your door, for every occasion, in under 45 minutes.",
  views: "150k+",
  proof: "More than 90% of our viewers want this platform to launch.",
  avatars: ["avatar-1.webp", "avatar-2.webp", "avatar-3.webp", "avatar-4.webp"],
} as const;

export const stats = [
  { from: 487, to: 500, suffix: "K+", label: "View on Socials" },
  { from: 7, to: 20, suffix: "+", label: "Cities" },
  { from: 77, to: 90, suffix: "%", label: "Sign-up" },
] as const;

export const services = [
  {
    title: "Mehendi Artist",
    description:
      "Book a verified mehendi artist at your home for weddings, festivals, Eid, Teej, and every occasion that deserves beautiful hands.",
    screen: "mehendi-app.webp",
    photo: "mehendi-artist.webp",
  },
  {
    title: "Draping Artist",
    description:
      "From Nauvari to Bengali to Bridal — book a certified saree draping specialist who arrives at your door fully prepared for your occasion.",
    screen: "draping-app.webp",
    photo: "draping-artist.webp",
  },
  {
    title: "Make-up Artist",
    description:
      "Professional bridal and occasion makeup at home. Sajoo's verified makeup artists bring studio-quality service to your dressing room.",
    screen: "makeup-app.webp",
    photo: "makeup-artist.webp",
  },
] as const;

export type ExperienceItem = {
  title: string;
  description: string;
  image: string;
  mobileImage?: string;
  /**
   * How the screenshot sits in its card: `bleed` runs to the bottom edge, `fill` sits
   * directly under the copy, `inset` keeps a gap, `wide` spans both columns side by side.
   */
  layout: "bleed" | "fill" | "inset" | "wide";
};

export const experiences: ExperienceItem[] = [
  {
    title: "Saree Draping at Your Doorstep",
    description:
      "From weddings to festive evenings, book verified saree draping artists who arrive at your home fully prepared for your occasion.",
    image: "experience-draping.webp",
    mobileImage: "experience-draping-mobile.webp",
    layout: "bleed",
  },
  {
    title: "Discover Trusted Beauty Professionals",
    description:
      "Browse verified mehendi artists, saree drapers, and makeup artists across your city all curated for quality, hygiene, professionalism, and experience.",
    image: "experience-professionals.webp",
    layout: "fill",
  },
  {
    title: "Real-Time Booking & Scheduling",
    description:
      "Choose your preferred date, time, and location in minutes. Sajoo makes occasion planning seamless with a smooth booking experience designed for modern Indian households.",
    image: "experience-scheduling.webp",
    layout: "wide",
  },
  {
    title: "Dedicated Customer Support",
    description:
      "Need help selecting an artist or planning your booking? Sajoo’s support experience is built to guide customers before, during, and after every appointment.",
    image: "experience-support.webp",
    layout: "inset",
  },
  {
    title: "Designed for Artists to Grow",
    description:
      "Sajoo empowers talented saree draping artists, mehendi artists, and makeup professionals with visibility, verified profiles, and premium customer bookings.",
    image: "experience-artists.webp",
    layout: "inset",
  },
];

export const plans = [
  {
    audience: "Customer",
    title: "Book On Demand",
    description:
      "Perfect for weddings, festive events, family functions, shoots, and last-minute occasions. Book verified saree draping, mehendi, and makeup artists directly to your home.",
    features: [
      "Verified Beauty Artists",
      "At-Home Service Experience",
      "Easy Instant Booking",
      "Occasion-Based Styling Support",
    ],
    featured: false,
  },
  {
    audience: "Professional",
    title: "Grow With Sajoo",
    description:
      "Built for talented saree draping artists, mehendi artists, and makeup professionals ready to receive premium bookings and grow their personal brand.",
    features: [
      "Verified Provider Profile",
      "Premium Customer Leads",
      "Flexible Work Schedule",
      "Sajoo Training & Support",
    ],
    featured: true,
  },
] as const;

export const faqs = [
  {
    question: "What is Sajoo?",
    answer:
      "Sajoo is India’s premium on-demand platform for saree draping, mehendi, and makeup services at home. We connect customers with verified artists for weddings, festive occasions, parties, shoots, and special moments all bookable in minutes.",
  },
  {
    question: "How does Sajoo work?",
    answer:
      "Simply download the app, choose your city, and select the services you need. Once Sajoo launches in your area, you’ll be able to book verified artists directly through the app for at-home appointments and occasion-based styling.",
  },
  {
    question: "Are the artists verified and trained?",
    answer:
      "Yes. Every Sajoo provider goes through identity verification, portfolio review, and onboarding standards before going live on the platform. Selected artists also complete quality and service training to ensure a premium customer experience.",
  },
  {
    question: "Can I join Sajoo as a service provider?",
    answer:
      "Absolutely. Saree draping artists, mehendi artists, and makeup artists can apply to join Sajoo as providers. Sajoo helps artists grow their visibility, receive bookings, and manage clients while Sajoo handles the platform, discovery, and customer experience ecosystem.",
  },
  {
    question: "Which cities will Sajoo launch in first?",
    answer:
      "Sajoo is starting with major Indian cities including Mumbai, Delhi, Bangalore, Hyderabad, Pune, Chennai, and Ahmedabad, with more cities launching soon based on customer demand.",
  },
] as const;

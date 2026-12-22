export type ArticleBlock =
  | { type: "heading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] };

export type Article = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  image: string;
  blocks: ArticleBlock[];
};

const heading = (text: string): ArticleBlock => ({ type: "heading", text });
const paragraph = (text: string): ArticleBlock => ({ type: "paragraph", text });
const list = (...items: string[]): ArticleBlock => ({ type: "list", items });

/** Newest first. Previous/next links follow this order. */
export const articles: Article[] = [
  {
    slug: "building-beauty-culture-opportunity-together",
    title: "Our Founders",
    date: "2024-12-07",
    excerpt:
      "Sajoo was created with one vision — to make premium beauty and styling services accessible, trusted, and effortless across India. Built by women entrepreneurs passionate about culture, beauty, and empowerment, Sajoo connects talented artists with customers seeking luxury at-home experiences. From saree draping and makeup to mehendi and bridal styling, Sajoo celebrates artistry while helping independent professionals grow their careers with dignity and visibility.",
    image: "story-founders.webp",
    blocks: [
      heading("Building Beauty, Culture & Opportunity Together"),
      paragraph("Sajoo was founded with a simple belief — talented beauty artists deserve a trusted platform where their skills are valued, celebrated, and rewarded fairly. What started as a vision to simplify beauty bookings has evolved into a premium platform connecting customers with verified professionals across India."),
      paragraph("The founders recognized a growing gap in the beauty-service industry: customers struggled to find reliable artists, while talented professionals lacked visibility, trust, and consistent opportunities. Sajoo was created to solve both challenges through thoughtful technology and luxury service experiences."),
      paragraph("Today, Sajoo supports a growing network of makeup artists, mehendi artists, saree drapers, hairstylists, and bridal experts who bring elegance and confidence to every occasion."),
      heading("What Drives Sajoo"),
      list("Building trust-first beauty experiences", "Supporting independent women entrepreneurs", "Bringing luxury salon experiences home", "Creating verified, safe, and seamless bookings", "Celebrating Indian traditions with modern convenience"),
      heading("Why Customers Love Sajoo"),
      list("Verified and reviewed professionals", "Easy scheduling and instant confirmations", "Premium at-home experiences", "Transparent pricing", "Personalized customer support"),
      heading("The Road Ahead"),
      paragraph("Sajoo aims to become India’s leading beauty-service platform by empowering creators, preserving artistry, and delivering exceptional customer experiences powered by technology."),
    ],
  },
  {
    slug: "redefining-beauty-services-for-modern-india",
    title: "Sajoo's Vision",
    date: "2024-11-30",
    excerpt:
      "Sajoo aims to become India’s most trusted beauty-service platform by combining technology, elegance, and verified professionals into one seamless experience. We believe every celebration deserves skilled artists and stress-free bookings.",
    image: "story-vision.webp",
    blocks: [
      heading("Redefining Beauty Services for Modern India"),
      paragraph("Sajoo envisions a future where booking premium beauty and styling services is as effortless as ordering food or booking a cab. We are building a platform where technology simplifies discovery while preserving the personal connection between artists and customers."),
      paragraph("Our goal is to create India’s most trusted beauty ecosystem one that supports professionals, celebrates creativity, and delivers unforgettable service experiences."),
      heading("Our Vision Includes"),
      list("Expanding verified artists across major Indian cities", "Making luxury beauty services more accessible", "Digitizing artist portfolios and bookings", "Creating safer and more transparent experiences", "Helping independent artists build sustainable careers"),
      heading("The Future We’re Building"),
      paragraph("Imagine discovering top-rated artists nearby, booking instantly, tracking appointments live, and receiving personalized beauty experiences — all through one elegant platform. That future is Sajoo."),
    ],
  },
  {
    slug: "empowering-artists.-elevating-experiences.",
    title: "Sajoo's Mission",
    date: "2024-11-02",
    excerpt:
      "Our mission is to help talented beauty professionals receive better opportunities while giving customers a premium, safe, and convenient booking experience. Sajoo bridges tradition and technology through curated beauty services.",
    image: "story-mission.webp",
    blocks: [
      heading("Empowering Artists. Elevating Experiences."),
      paragraph("Our mission is to empower talented beauty professionals with better visibility, reliable bookings, and tools that help them grow independently. At the same time, we aim to provide customers with premium, stress-free beauty services they can trust."),
      paragraph("Sajoo combines luxury hospitality with modern technology to deliver curated beauty experiences for weddings, festivals, parties, and everyday occasions."),
      heading("How Sajoo Supports Artists"),
      list("Verified provider profiles", "Professional portfolio showcasing", "Easy booking management", "Secure payments", "Customer review system", "Growth opportunities across cities"),
      heading("How Sajoo Supports Customers"),
      list("Trusted professionals", "Curated premium services", "Seamless booking experience", "Responsive customer support", "Safe and transparent transactions"),
      heading("Our Promise"),
      paragraph("Every booking on Sajoo is designed to feel premium, personal, and dependable"),
    ],
  },
  {
    slug: "rooted-in-trust-elegance-community",
    title: "Sajoo's Values",
    date: "2024-10-23",
    excerpt:
      "At Sajoo, our values shape every interaction — from artist onboarding to customer support. We believe in authenticity, respect for culture, and creating opportunities that uplift beauty professionals across India.",
    image: "story-values.webp",
    // The source article has no body copy yet.
    blocks: [],
  },
  {
    slug: "join-the-team-behind-sajoo",
    title: "Work with Us",
    date: "2024-10-11",
    excerpt:
      "We’re building a modern beauty-tech platform for India’s growing creator economy. If you’re passionate about design, beauty, technology, operations, or community building, Sajoo is the place to create meaningful impact.",
    image: "story-careers.webp",
    blocks: [
      heading("Join the Team Behind Sajoo"),
      paragraph("Sajoo is building the future of beauty-tech in India combining luxury experiences, creator empowerment, and elegant technology into one platform. We are always looking for passionate individuals who want to create meaningful experiences for customers and artists alike."),
      heading("Why Work at Sajoo"),
      list("Fast-growing startup environment", "Creative and collaborative culture", "Opportunity to shape a premium consumer brand", "Real impact in the beauty and creator economy", "Flexible and innovation-driven mindset"),
      heading("Open Areas"),
      list("Product & UI/UX Design", "Marketing & Brand Strategy", "Operations & Customer Experience", "Community & Artist Partnerships", "Mobile App Development", "Social Media & Content Creation"),
      heading("Who We’re Looking For"),
      paragraph("People who care deeply about design, hospitality, culture, technology, and empowering creators. Whether you're an experienced professional or an ambitious builder, Sajoo offers an opportunity to create something meaningful."),
      heading("Build With Us"),
      paragraph("Together, we’re creating a platform that celebrates artistry, supports entrepreneurship, and transforms how India experiences beauty services."),
    ],
  },
];

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export const formatDate = (date: string) => dateFormat.format(new Date(date));

export const articleHref = (article: Article) => `/our-story/${article.slug}`;

export function getArticle(slug: string) {
  const index = articles.findIndex((article) => article.slug === slug);
  if (index === -1) return null;

  return {
    article: articles[index],
    previous: articles[index - 1],
    next: articles[index + 1],
  };
}

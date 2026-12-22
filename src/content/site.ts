export const site = {
  name: "Sajoo",
  title: "Sajoo.in",
  description:
    "Sajoo is India’s first on-demand saree draping and mehendi booking platform. Discover verified at-home beauty artists for weddings, parties, festivals, and special occasions fast, trusted, and hassle-free.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
} as const;

export const images = (name: string) => `/sites/sajoo/images/${name}`;

export const navLinks = [
  { label: "What's Sajoo", href: "/#main-features" },
  { label: "How it works", href: "/#pricing" },
  { label: "FAQ", href: "/#faq" },
  { label: "Our Story", href: "/our-story" },
  { label: "For Artists", href: "/download#artists" },
] as const;

export const footerLinks = {
  pages: [
    { label: "Home", href: "/" },
    { label: "Blog", href: "/our-story" },
    { label: "Download", href: "/download" },
  ],
  other: [
    { label: "Terms and Conditions", href: "/legal-pages/terms-and-conditions" },
    { label: "Privacy Policy", href: "/legal-pages/privacy-policy" },
  ],
} as const;

export const socialLinks = [
  {
    label: "Facebook",
    icon: "facebook",
    href: "https://www.facebook.com/profile.php?id=61572139601699",
  },
  {
    label: "Instagram",
    icon: "instagram",
    href: "https://www.instagram.com/sajoo.in?igsh=M2t1Z2lscnFmemJu",
  },
  {
    label: "LinkedIn",
    icon: "linkedin",
    href: "https://www.linkedin.com/company/innokeyltd",
  },
] as const;

export const storeLinks = {
  customer: {
    // TODO: the iOS customer app has no public listing yet; the source site links to "#".
    appStore: null,
    playStore: "https://play.google.com/store/apps/details?id=in.sajoo.app",
  },
  artist: {
    appStore: "https://apps.apple.com/in/app/sajoo-artist/id6834722162",
    playStore: "https://play.google.com/store/apps/details?id=in.sajoo.artist",
  },
} as const;

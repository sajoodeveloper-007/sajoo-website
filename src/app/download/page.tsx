import type { Metadata } from "next";
import { Cormorant_Garamond, Cormorant_SC, DM_Sans } from "next/font/google";
import Image from "next/image";
import { storeLinks } from "@/content/site";
import { cn } from "@/lib/utils";
import styles from "./download.module.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400"],
  style: "italic",
  variable: "--font-cormorant",
});
const cormorantSc = Cormorant_SC({
  subsets: ["latin"],
  weight: "600",
  variable: "--font-cormorant-sc",
});
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans" });

const description =
  "Two apps, one tradition — book a verified artist at your door, or bring your craft to thousands of clients across India.";

export const metadata: Metadata = { title: "Download", description };

const apps = [
  {
    id: "customers",
    name: "Sajoo",
    audience: "For customers",
    title: "Book a draper, mehndi artist & more",
    description:
      "Find verified artists near you for saree draping, mehndi, bridal makeup and hairstyling — at home, on your schedule.",
    links: storeLinks.customer,
    className: styles.customer,
  },
  {
    id: "artists",
    name: "Sajoo Artist",
    audience: "For artists",
    title: "Bring your craft to more clients",
    description:
      "Build your portfolio, list your services, manage bookings and track earnings — everything you need as a Sajoo professional.",
    links: storeLinks.artist,
    className: styles.artist,
  },
] as const;

type StoreBadgeProps = {
  href: string | null;
  image: string;
  label: string;
};

function StoreBadge({ href, image, label }: StoreBadgeProps) {
  const badge = (
    <Image
      src={`/sites/sajoo/images/${image}`}
      alt={href ? label : `${label} (coming soon)`}
      width={168}
      height={56}
      className="h-14 w-[168px] object-contain"
    />
  );

  if (!href) return badge;

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={styles.badge}>
      {badge}
    </a>
  );
}

export default function DownloadPage() {
  return (
    <div
      className={cn(
        styles.page,
        cormorant.variable,
        cormorantSc.variable,
        dmSans.variable,
      )}
    >
      <div className={styles.panel}>
        <div className={styles.inner}>
          <header className={cn(styles.intro, styles.rise)}>
            <span aria-hidden="true" className={styles.mark}>
              S
            </span>
            <p className={styles.eyebrow}>सजो · Traditional Beauty, On Demand</p>
            <h1 className={styles.title}>Download Sajoo</h1>
            <p className={styles.lead}>{description}</p>
          </header>

          <ul className={styles.apps}>
            {apps.map((app) => (
              <li
                key={app.id}
                id={app.id}
                className={cn(styles.app, styles.rise, app.className)}
              >
                <p className={styles.audience}>{app.audience}</p>
                <h2 className={styles.appTitle}>{app.title}</h2>
                <p className={styles.appDescription}>{app.description}</p>
                <div className={styles.badges}>
                  <StoreBadge
                    href={app.links.appStore}
                    image="badge-appstore.png"
                    label={`Download ${app.name} on the App Store`}
                  />
                  <StoreBadge
                    href={app.links.playStore}
                    image="badge-playstore.png"
                    label={`Get ${app.name} on Google Play`}
                  />
                </div>
              </li>
            ))}
          </ul>

          <p className={cn(styles.signoff, styles.rise)}>
            Sajoo<span>·</span>सजो<span>·</span>Traditional Beauty, On Demand
          </p>
        </div>
      </div>
    </div>
  );
}

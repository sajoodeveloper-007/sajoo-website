import { Icon } from "@/components/ui/icons";
import { footerLinks, site, socialLinks } from "@/content/site";
import { NavLink } from "./nav-link";

type FooterLinksProps = {
  title: string;
  links: readonly { label: string; href: string }[];
};

function FooterLinks({ title, links }: FooterLinksProps) {
  return (
    <nav aria-label={title}>
      <h2 className="text-[14px] leading-[1.6] font-semibold text-teal desktop:text-[16px]">{title}</h2>
      <ul>
        {links.map((link) => (
          <li key={link.label} className="type-lead">
            <NavLink href={link.href}>{link.label}</NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function SiteFooter() {
  return (
    <footer className="mx-auto max-w-[1440px] px-4 pt-[54px] pb-10 tablet:px-8 tablet:pt-[136px] tablet:pb-8 desktop:px-10 desktop:pt-[54px] desktop:pb-10">
      <div className="rounded-[32px] bg-honey px-4 pt-10 pb-6 text-ink tablet:px-10">
        <p className="type-card-title text-indigo">{site.name}</p>
        <div className="type-lead mt-6 space-y-5 tablet:max-w-[400px]">
          <p>
            Luxury at-home beauty services for modern celebrations.
            <br />
            Book verified
          </p>
          <p>
            mehendi artists, saree draping experts, and makeup professionals with a
            seamless premium experience.
          </p>
        </div>

        <ul className="mt-6 flex gap-4">
          {socialLinks.map((social) => (
            <li key={social.label}>
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Sajoo on ${social.label}`}
                className="block text-teal transition-opacity hover:opacity-70"
              >
                <Icon name={social.icon} className="size-6" />
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-10 space-y-8 border-t border-black/5 pt-0.5">
          <FooterLinks title="Pages" links={footerLinks.pages} />
          <FooterLinks title="Other Pages" links={footerLinks.other} />
        </div>

        <div className="type-body mt-7 space-y-7">
          <p className="text-teal">2026 Sajoo, All right reserved</p>
          <p>
            Powered by:
            <br />
            <a
              href="https://www.inookey.co.uk"
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal hover:underline"
            >
              Inookey Ai Technology Private Limited
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

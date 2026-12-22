import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import { experiences, type ExperienceItem } from "@/content/home";
import { images } from "@/content/site";
import { cn } from "@/lib/utils";

const cardLayout: Record<ExperienceItem["layout"], string> = {
  bleed: "h-[450px] gap-5 tablet:h-[476px] desktop:h-[560px] desktop:gap-10",
  fill: "h-[450px] tablet:h-[476px] tablet:gap-5 tablet:pb-5 desktop:h-[560px] desktop:gap-0 desktop:pb-6",
  inset:
    "h-[416px] tablet:h-[465px] tablet:gap-5 tablet:pb-5 desktop:h-[560px] desktop:gap-4 desktop:pb-6",
  wide: "h-[450px] tablet:col-span-2 tablet:h-[368px] tablet:flex-row tablet:gap-10 tablet:p-6 tablet:text-left",
};

function ExperienceCard({ title, description, image, mobileImage, layout }: ExperienceItem) {
  const alt = `${title} in the Sajoo app`;
  const isWide = layout === "wide";

  return (
    <li
      className={cn(
        "flex flex-col overflow-hidden rounded-2xl bg-cream px-3 pt-4 text-center tablet:px-4 tablet:pt-5 desktop:px-6 desktop:pt-6",
        cardLayout[layout],
      )}
    >
      <div className={cn(isWide && "tablet:flex tablet:flex-1 tablet:flex-col tablet:justify-center")}>
        <div className={cn(isWide && "tablet:mx-auto tablet:max-w-[480px]")}>
          <h3 className={cn("type-card-title text-ink-strong", isWide && "tablet:max-w-[340px]")}>
            {title}
          </h3>
          <p className="type-lead mx-auto mt-3 max-w-[480px] text-black">{description}</p>
        </div>
      </div>
      <div className="relative min-h-0 flex-1">
        <Image
          src={images(image)}
          alt={alt}
          fill
          sizes="(min-width: 1200px) 640px, (min-width: 810px) 400px, 100vw"
          className={cn("object-contain", mobileImage && "max-tablet:hidden")}
        />
        {mobileImage && (
          <Image
            src={images(mobileImage)}
            alt={alt}
            fill
            sizes="100vw"
            className="object-contain tablet:hidden"
          />
        )}
      </div>
    </li>
  );
}

export function Experience() {
  return (
    <Reveal id="feel-the-experience" className="section-shell desktop:pt-[162px]">
      <h2 className="type-heading text-center text-teal">
        Experience Sajoo, beautifully at home
      </h2>
      <ul className="mt-6 grid gap-5 tablet:mt-10 tablet:grid-cols-2 tablet:gap-6 desktop:mt-[45px]">
        {experiences.map((item) => (
          <ExperienceCard key={item.title} {...item} />
        ))}
      </ul>
    </Reveal>
  );
}

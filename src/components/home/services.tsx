import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import { services } from "@/content/home";
import { images } from "@/content/site";
import { cn } from "@/lib/utils";

export function Services() {
  return (
    <Reveal id="main-features" className="section-shell pt-[53px] tablet:pt-0 desktop:pt-[85px]">
      <header className="flex flex-col items-center gap-10 text-center text-teal">
        <h2 className="type-heading">What&apos;s Sajoo</h2>
        <p className="type-subheading max-w-[280px] tablet:max-w-[400px] desktop:max-w-[560px]">
          Sajoo is India&apos;s first on-demand platform to book verified saree drapers, Make-up
          and Mehendi artists at your home, in minutes, for any occasion.
        </p>
      </header>

      <div className="mt-6 grid gap-5 tablet:mt-10 tablet:gap-8 desktop:mt-7 desktop:gap-6">
        {services.map((service, index) => {
          const isPhotoFirst = index % 2 === 1;

          return (
            <article
              key={service.title}
              className={cn(
                "grid gap-5 tablet:h-[380px] desktop:h-[480px] desktop:gap-0",
                isPhotoFirst
                  ? "tablet:grid-cols-[1fr_350px] desktop:grid-cols-[7fr_5fr]"
                  : "tablet:grid-cols-[350px_1fr] desktop:grid-cols-[5fr_7fr]",
              )}
            >
              <div
                className={cn(
                  "flex h-[380px] flex-col rounded-2xl bg-cream px-3 pt-4 text-center tablet:h-full tablet:pt-5 desktop:px-6 desktop:pt-6",
                  index === 0 && "max-tablet:h-[387px] max-tablet:p-6",
                  isPhotoFirst && "tablet:order-last",
                )}
              >
                <h3 className="type-card-title text-ink-strong">{service.title}</h3>
                <p className="type-lead mx-auto mt-3 max-w-[480px] text-black">
                  {service.description}
                </p>
                <div className={cn("relative mt-5 min-h-0 flex-1", index === 0 ? "desktop:mt-0" : "desktop:mt-10")}>
                  <Image
                    src={images(service.screen)}
                    alt={`${service.title} booking screens in the Sajoo app`}
                    fill
                    sizes="(min-width: 1200px) 520px, (min-width: 810px) 310px, 100vw"
                    className="object-contain"
                  />
                </div>
              </div>
              <div
                className={cn(
                  "relative h-[250px] tablet:h-full",
                  isPhotoFirst && "max-tablet:h-[286px]",
                  index === services.length - 1 && "max-tablet:order-first",
                )}
              >
                <Image
                  src={images(service.photo)}
                  alt={`${service.title} at work in a customer's home`}
                  fill
                  sizes="(min-width: 1200px) 794px, (min-width: 810px) 490px, 100vw"
                  className="rounded-2xl object-contain"
                />
              </div>
            </article>
          );
        })}
      </div>
    </Reveal>
  );
}

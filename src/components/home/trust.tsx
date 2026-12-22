import Image from "next/image";
import { CountUp } from "@/components/ui/count-up";
import { Reveal } from "@/components/ui/reveal";
import { stats } from "@/content/home";
import { images } from "@/content/site";

export function Trust() {
  return (
    <Reveal id="trusted-by" className="section-shell">
      <h2 className="type-heading text-center text-teal">
        Every artist, verified. Every booking, protected.
      </h2>
      <div className="relative mt-20 h-[280px] overflow-hidden rounded-xl tablet:mt-[100px] tablet:h-[516px] tablet:rounded-3xl desktop:mt-[67px] desktop:h-[816px]">
        <Image
          src={images("trust-diyas.webp")}
          alt="Festive diyas and marigolds arranged for an at-home celebration"
          fill
          sizes="(min-width: 1440px) 1360px, 100vw"
          className="object-cover"
        />
        <dl className="absolute inset-x-0 bottom-0 flex justify-between bg-linear-to-b from-[#342f80]/0 to-black p-3 text-center text-white tablet:justify-center tablet:gap-[140px] tablet:px-10 tablet:pt-3 tablet:pb-6 desktop:gap-[200px] desktop:pb-6">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex w-[100px] flex-col-reverse items-center tablet:w-[120px] desktop:w-auto"
            >
              <dt className="text-[14px] leading-[1.8] whitespace-nowrap desktop:text-[18px]">
                {stat.label}
              </dt>
              <dd className="type-alt-glyphs text-[32px] leading-[1.1] font-semibold tracking-[-1px] whitespace-nowrap tablet:text-[50px] tablet:tracking-[-3px] desktop:text-[64px] desktop:tracking-[-5px]">
                <CountUp from={stat.from} to={stat.to} />
                <span className="font-bold tracking-[-0.04em]">{stat.suffix}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Reveal>
  );
}

import Image from "next/image";
import { hero } from "@/content/home";
import { images } from "@/content/site";

export function Hero() {
  return (
    <section className="section-shell relative grid gap-8 pt-[100px] tablet:gap-10 tablet:pt-[120px] desktop:h-[900px] desktop:grid-cols-[484px_740px] desktop:justify-between">
      <div
        aria-hidden="true"
        className="absolute top-40 left-1/2 -z-10 h-[420px] w-4/5 -translate-x-1/2 rounded-[50%] bg-[#f2eacb] opacity-15 blur-[100px]"
      />

      <div className="animate-enter flex flex-col items-start desktop:pt-20">
        <p className="type-badge flex items-center gap-1 rounded-3xl py-1 pr-2 pl-1 text-teal inset-ring-[1.5px] inset-ring-violet">
          <span className="rounded-3xl bg-teal px-2.5 py-0.5 text-white inset-ring-[1.5px] inset-ring-violet">New!</span>
          {hero.badge}
        </p>
        <h1 className="type-display mt-3 text-teal">{hero.title}</h1>
        <p className="type-body mt-2 tablet:mt-3 desktop:mt-3.5 desktop:max-w-[420px]">{hero.description}</p>

        <div className="mt-14 flex items-center gap-4 tablet:mt-[110px] desktop:mt-14">
          <ul className="flex -space-x-1.5 tablet:-space-x-2" aria-label="Sajoo community">
            {hero.avatars.map((avatar) => (
              <li key={avatar}>
                <Image
                  src={images(avatar)}
                  alt=""
                  width={50}
                  height={50}
                  className="size-10 rounded-full border-[3px] border-ring object-cover tablet:size-[50px]"
                />
              </li>
            ))}
          </ul>
          <span aria-hidden="true" className="h-14 w-0.5 bg-[#172b05]/10" />
          <p>
            <span className="type-label block text-teal">{hero.views}</span>
            <span className="type-body">Views</span>
          </p>
        </div>
        <p className="type-body mt-3 max-w-[400px] tablet:mt-1 desktop:mt-2 tablet:max-w-[320px] desktop:max-w-[400px]">{hero.proof}</p>
      </div>

      <div className="animate-enter [--enter-from:-100px]">
        <Image
          src={images("hero-app-screens.webp")}
          alt="Sajoo customer app showing saree draping, mehendi and makeup bookings"
          width={1004}
          height={1017}
          sizes="(min-width: 1200px) 740px, 100vw"
          preload
          className="h-[340px] w-full rounded-3xl object-contain tablet:h-[782px] desktop:h-[740px]"
        />
      </div>
    </section>
  );
}

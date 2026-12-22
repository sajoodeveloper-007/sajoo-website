import { Experience } from "@/components/home/experience";
import { Faq } from "@/components/home/faq";
import { Hero } from "@/components/home/hero";
import { HowItWorks } from "@/components/home/how-it-works";
import { Services } from "@/components/home/services";
import { Trust } from "@/components/home/trust";

export default function HomePage() {
  return (
    <div className="flex flex-col gap-20 pb-20 tablet:gap-[100px] tablet:pb-[100px] desktop:gap-0 desktop:pb-[117px]">
      <Hero />
      <Trust />
      <Services />
      <Experience />
      <HowItWorks />
      <Faq />
    </div>
  );
}

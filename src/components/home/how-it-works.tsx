import Image from "next/image";
import { ButtonLink } from "@/components/ui/button-link";
import { Icon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";
import { plans } from "@/content/home";
import { images } from "@/content/site";
import { cn } from "@/lib/utils";

type Plan = (typeof plans)[number];

const onboarding = [
  {
    title: "Get your Account Ready for Customer",
    alt: "Customer onboarding screens in the Sajoo app",
    className: "tablet:mt-[67px] tablet:aspect-[657/341] desktop:aspect-[1066/612] desktop:max-w-[1066px]",
  },
  {
    title: "Get your Account Ready for Professionals",
    alt: "Professional onboarding screens in the Sajoo app",
    className: "tablet:mt-10 tablet:aspect-[656/346] desktop:aspect-[1020/574] desktop:max-w-[1020px]",
  },
] as const;

function PlanCard({ audience, title, description, features, featured }: Plan) {
  return (
    <li
      className={cn(
        "flex w-full flex-col items-start rounded-lg p-5 inset-ring inset-ring-teal tablet:w-[345px] tablet:p-10 desktop:w-[416px]",
        featured ? "bg-teal text-white" : "bg-white",
      )}
    >
      <p className={cn("type-label", !featured && "text-teal")}>{audience}</p>
      <h3 className={cn("type-subheading mt-[15px] pl-2.5", !featured && "text-teal")}>
        {title}
      </h3>
      <p className="type-body mt-[15px]">{description}</p>
      <ul className={cn("mt-6 space-y-3", !featured && "text-teal")}>
        {features.map((feature) => (
          <li key={feature} className="type-body flex h-6 items-center gap-2.5">
            <Icon
              name="checkCircle"
              className="size-6 shrink-0"
            />
            {feature}
          </li>
        ))}
      </ul>
      <ButtonLink
        href="/download"
        variant={featured ? "inverse" : "filled"}
        className="mt-6 max-tablet:h-11"
      >
        Get Started
      </ButtonLink>
    </li>
  );
}

export function HowItWorks() {
  return (
    <Reveal id="pricing" className="section-shell py-6 max-tablet:px-8 tablet:py-10 desktop:py-16">
      <header className="flex flex-col items-center gap-5 text-center tablet:gap-4">
        <h2 className="type-heading text-teal">How it Works</h2>
        <p className="type-lead max-w-[560px]">
          From download to your artist at the door — the whole process takes under 5 minutes. No
          calls, no WhatsApp, no waiting.
        </p>
      </header>

      <div className="mt-[52px] grid px-4 tablet:mt-20 tablet:px-[101px] desktop:mt-12 desktop:gap-16 desktop:px-0">
        {onboarding.map((step) => (
          <div key={step.title} className="flex flex-col items-center">
            <h3 className="type-heading max-w-[560px] text-center text-teal">{step.title}</h3>
            <Image
              src={images("onboarding-screens.webp")}
              alt={step.alt}
              width={1365}
              height={768}
              sizes="(min-width: 1200px) 1066px, 90vw"
              className={cn("mt-6 w-full object-cover desktop:mt-12", step.className)}
            />
          </div>
        ))}
      </div>

      <ul className="mt-[51px] flex flex-col justify-center gap-5 tablet:mt-20 tablet:flex-row tablet:items-center tablet:gap-8 desktop:mt-12 desktop:items-stretch">
        {plans.map((plan) => (
          <PlanCard key={plan.audience} {...plan} />
        ))}
      </ul>
    </Reveal>
  );
}

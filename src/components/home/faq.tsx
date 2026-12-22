import { AccordionItem } from "@/components/ui/accordion";
import { Reveal } from "@/components/ui/reveal";
import { faqs } from "@/content/home";

export function Faq() {
  return (
    <Reveal id="faq" className="mx-auto w-full max-w-[1080px] px-4 tablet:px-11 desktop:px-10">
      <h2 className="type-heading mx-auto max-w-[560px] text-center text-teal">
        Frequently Asked Questions
      </h2>
      <div className="mt-6 grid gap-4 tablet:mt-10 tablet:gap-5 desktop:mt-16 desktop:gap-6">
        {faqs.map((faq) => (
          <AccordionItem key={faq.question} title={faq.question}>
            {faq.answer}
          </AccordionItem>
        ))}
      </div>
    </Reveal>
  );
}

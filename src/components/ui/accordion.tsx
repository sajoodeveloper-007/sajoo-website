"use client";

import { useId, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type AccordionItemProps = {
  title: string;
  children: ReactNode;
};

export function AccordionItem({ title, children }: AccordionItemProps) {
  const panelId = useId();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="rounded-xl bg-sand px-5">
      <h3>
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => setIsOpen((open) => !open)}
          className="type-label flex min-h-20 w-full items-center justify-between gap-4 text-left text-teal"
        >
          {title}
          <span
            aria-hidden="true"
            className={cn(
              "relative size-8 shrink-0 rounded-full bg-white transition-transform duration-400",
              "before:absolute before:inset-0 before:m-auto before:h-0.5 before:w-4 before:bg-current",
              "after:absolute after:inset-0 after:m-auto after:h-4 after:w-0.5 after:bg-current",
              isOpen && "rotate-45",
            )}
          />
        </button>
      </h3>
      <div
        id={panelId}
        inert={!isOpen}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-400 ease-out",
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="overflow-hidden">
          <p className="type-body pr-5 pb-5">{children}</p>
        </div>
      </div>
    </div>
  );
}

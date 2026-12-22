import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { Icon } from "./icons";

type ButtonLinkProps = ComponentProps<typeof Link> & {
  variant?: "filled" | "inverse";
};

export function ButtonLink({
  variant = "filled",
  className,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={cn(
        "type-label inline-flex h-12 w-fit shrink-0 items-center gap-1 rounded-xl px-4 whitespace-nowrap transition-opacity hover:opacity-90",
        variant === "filled" ? "bg-teal text-white" : "bg-white text-teal",
        className,
      )}
      {...props}
    >
      {children}
      <Icon name="arrowRight" className="size-6" />
    </Link>
  );
}

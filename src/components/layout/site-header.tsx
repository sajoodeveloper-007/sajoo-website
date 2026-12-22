"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ButtonLink } from "@/components/ui/button-link";
import { Icon } from "@/components/ui/icons";
import { images, navLinks } from "@/content/site";
import { cn } from "@/lib/utils";

const SCROLL_THRESHOLD = 64;

export function SiteHeader() {
  const headerRef = useRef<HTMLElement>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = () => setIsMenuOpen(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > SCROLL_THRESHOLD);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) closeMenu();
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [isMenuOpen]);

  return (
    <header
      ref={headerRef}
      className="animate-enter fixed inset-x-0 top-0 z-50 h-[66px] rounded-xl bg-white tablet:h-20 [--enter-from:-100px]"
    >
      <div
        className={cn(
          "relative mx-auto flex h-[66px] items-center justify-between rounded-3xl px-4 transition-[max-width,padding,background-color,box-shadow] duration-500 ease-out tablet:mt-[3px] tablet:h-[74px] tablet:px-5 desktop:px-10",
          isScrolled
            ? "max-w-[calc(100%-40px)] bg-white shadow-nav tablet:max-w-[calc(100%-88px)] desktop:max-w-[1100px] desktop:px-6"
            : "max-w-full bg-mist desktop:max-w-[1440px] desktop:px-10",
        )}
      >
        <Link href="/" aria-label="Sajoo home" onClick={closeMenu}>
          <Image
            src={images("logo.webp")}
            alt="Sajoo"
            width={1672}
            height={941}
            sizes="210px"
            preload
            className="h-[37px] w-[105px] object-cover"
          />
        </Link>

        <nav
          aria-label="Main"
          className="absolute left-[calc(50%-43px)] hidden -translate-x-1/2 gap-12 desktop:flex"
        >
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="type-label whitespace-nowrap text-teal transition-opacity hover:opacity-70"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 min-[375px]:gap-6">
          <ButtonLink href="/download" className={cn(isScrolled && "max-tablet:hidden")}>
            Download Now
          </ButtonLink>
          <button
            type="button"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            onClick={() => setIsMenuOpen((open) => !open)}
            className="text-teal desktop:hidden"
          >
            <Icon name={isMenuOpen ? "close" : "menu"} className="size-8" />
          </button>
        </div>

        <nav
          id="mobile-menu"
          aria-label="Mobile"
          inert={!isMenuOpen}
          className={cn(
            "absolute top-[72px] right-4 flex w-80 max-w-[calc(100%-32px)] flex-col gap-5 rounded-xl bg-white p-6 shadow-menu transition-[opacity,translate,visibility] duration-300 tablet:top-20 tablet:right-5 desktop:hidden",
            isMenuOpen ? "visible opacity-100" : "invisible -translate-y-2 opacity-0",
          )}
        >
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={closeMenu}
              className="type-label flex h-10 items-center justify-center text-teal"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

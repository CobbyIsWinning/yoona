"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { YoonaLogo } from "./brand";
import { Icon } from "./icons";
import { mainNavigation } from "./navigation";
import { pageWidth } from "./styles";

function NavItems({
  pathname,
  onNavigate,
}: {
  pathname?: string;
  onNavigate: () => void;
}) {
  return mainNavigation.map(({ label, href }) => {
    const active = pathname === href || pathname?.startsWith(`${href}/`);
    return (
      <Link
        key={href}
        href={href}
        onClick={onNavigate}
        aria-current={active ? "page" : undefined}
        className={`py-2 text-[13px] whitespace-nowrap transition-colors hover:text-selection laptop:text-xs tablet:text-base ${active ? "text-selection-ink underline decoration-selection decoration-2 underline-offset-8" : "text-[#555b50]"}`}
      >
        {label}
      </Link>
    );
  });
}

function ActiveNavItems({ onNavigate }: { onNavigate: () => void }) {
  const pathname = usePathname();
  return <NavItems pathname={pathname} onNavigate={onNavigate} />;
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeMenu = () => setOpen(false);
  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);
  return (
    <>
      <a
        href="#main"
        className="skip-link fixed top-2.5 left-2.5 z-100 -translate-y-24 rounded-lg bg-accent p-3 text-sm focus:translate-y-0"
      >
        Skip to content
      </a>
      <header className="header sticky top-0 z-40 border-b border-line bg-[#ffffffed] backdrop-blur-[20px]">
        <div
          className={`${pageWidth} header-inner flex h-22 items-center justify-between gap-8 laptop:h-19.5 laptop:gap-5 tablet:h-18 phone:h-17.5 phone:gap-3`}
        >
          <Link
            href="/"
            aria-label="Yoona home"
            onClick={closeMenu}
            className="wordmark block shrink-0"
          >
            <YoonaLogo
              preload
              className="w-44 laptop:w-38 phone:w-[clamp(100px,28vw,156px)]"
            />
          </Link>
          <nav
            id="main-navigation"
            aria-label="Main navigation"
            data-lenis-prevent
            className={`main-nav flex items-center gap-6 laptop:gap-4 tablet:absolute tablet:inset-x-0 tablet:top-full tablet:hidden tablet:max-h-[calc(100svh-72px)] tablet:overflow-y-auto tablet:border-b tablet:border-line tablet:bg-white tablet:px-6 tablet:py-5 tablet:shadow-[0_8px_16px_#252a1a08] tablet:[&.is-open]:flex tablet:[&.is-open]:flex-col tablet:[&.is-open]:items-start tablet:[&.is-open]:gap-3 ${open ? "is-open" : ""}`}
          >
            <Suspense fallback={<NavItems onNavigate={closeMenu} />}>
              <ActiveNavItems onNavigate={closeMenu} />
            </Suspense>
            <a
              href="https://design.yoona.ai/"
              target="_blank"
              rel="noreferrer"
              className="hidden py-2 text-base text-[#555b50] hover:underline tablet:block"
            >
              Log in
            </a>
          </nav>
          <div className="flex shrink-0 items-center gap-6 laptop:gap-4 phone:gap-3">
            <a
              href="https://design.yoona.ai/"
              target="_blank"
              rel="noreferrer"
              className="text-[13px] hover:text-selection tablet:hidden"
            >
              Log in
            </a>
            <a
              href="https://www.yoona.ai/demo"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center justify-center rounded-[5px] bg-foreground px-5 text-[13px] whitespace-nowrap text-white transition-colors hover:bg-[#414141] tablet:min-h-10 tablet:px-4 phone:px-3 phone:text-xs"
            >
              Request demo
            </a>
            <button
              ref={toggleRef}
              type="button"
              className="hidden size-10 place-items-center rounded-lg bg-transparent tablet:grid"
              aria-label={open ? "Close navigation" : "Open navigation"}
              aria-expanded={open}
              aria-controls="main-navigation"
              onClick={() => setOpen(!open)}
            >
              <Icon name={open ? "close" : "menu"} className="size-6" />
            </button>
          </div>
        </div>
      </header>
    </>
  );
}

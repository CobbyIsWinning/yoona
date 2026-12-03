import Link from "next/link";
import { YoonaLogo } from "../components/brand";
import { pageWidth } from "../components/styles";

export default function PressLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="press-shell bg-[#f7f7f7] text-[#242424] [--color-accent:#dedede] [--color-sage:#777] selection:bg-[#d8d8d8]">
      <a
        href="#main"
        className="fixed top-3 left-3 z-100 -translate-y-24 rounded bg-[#242424] p-3 text-white focus:translate-y-0"
      >
        Skip to content
      </a>
      <header className="relative z-30 border-b border-black/10 bg-[#f7f7f7]">
        <div
          className={`${pageWidth} flex min-h-25 items-center justify-between gap-6 tablet:min-h-22 phone:min-h-20 phone:gap-4`}
        >
          <Link href="/" aria-label="Yoona home" className="shrink-0">
            <YoonaLogo preload className="w-38 phone:w-29" />
          </Link>
          <nav
            aria-label="Press navigation"
            className="flex items-center gap-8 text-sm laptop:gap-6 phone:gap-4"
          >
            <Link href="/#platform" className="hover:underline tablet:hidden">
              The platform
            </Link>
            <Link href="/about" className="hover:underline tablet:hidden">
              Our story
            </Link>
            <Link
              href="/press"
              aria-current="page"
              className="underline decoration-[#777] underline-offset-8"
            >
              Journal & press
            </Link>
            <a
              href="mailto:support@yoona.ai"
              className="rounded-full border border-[#242424] px-5 py-3 transition-colors hover:bg-[#242424] hover:text-white phone:hidden"
            >
              Get in touch
            </a>
          </nav>
        </div>
      </header>
      {children}
      <footer className="border-t border-[#ddd] bg-[#ededed]">
        <div
          className={`${pageWidth} flex items-start justify-between gap-8 py-14 phone:flex-col phone:py-10`}
        >
          <div>
            <Link href="/" aria-label="Yoona home">
              <YoonaLogo className="w-36" />
            </Link>
            <p className="mt-5 text-sm leading-6 text-[#666]">
              Human creativity. Connected intelligence.
            </p>
          </div>
          <div className="flex gap-16 text-sm leading-8 phone:w-full phone:justify-between phone:gap-5">
            <div className="flex flex-col">
              <Link href="/press#journal" className="hover:underline">
                The journal
              </Link>
              <Link href="/press#founder" className="hover:underline">
                Our founder
              </Link>
              <Link href="/press#media" className="hover:underline">
                Media enquiries
              </Link>
            </div>
            <div className="flex flex-col">
              <a
                href="https://www.linkedin.com/company/yoona-agents"
                target="_blank"
                rel="noreferrer"
                className="hover:underline"
              >
                LinkedIn
              </a>
              <a
                href="https://www.yoona.ai/impressum"
                target="_blank"
                rel="noreferrer"
                className="hover:underline"
              >
                Impressum
              </a>
              <a
                href="https://www.yoona.ai/terms"
                target="_blank"
                rel="noreferrer"
                className="hover:underline"
              >
                Terms & conditions
              </a>
            </div>
          </div>
        </div>
        <div
          className={`${pageWidth} flex justify-between gap-4 border-t border-[#d4d4d4] py-6 text-xs text-[#666] phone:flex-col`}
        >
          <span>© 2026 yoona.ai</span>
          <span>Made in Berlin. Thinking beyond.</span>
        </div>
      </footer>
    </div>
  );
}

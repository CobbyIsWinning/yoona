import Link from "next/link";
import { pageWidth } from "./styles";

const footerGroups = [
  {
    title: "Explore",
    links: [
      { label: "The platform", href: "/platform" },
      { label: "Popular agents", href: "/platform#agents" },
      { label: "For your team", href: "/teams" },
      { label: "Our story", href: "/about" },
      { label: "Leadership & team", href: "/about#leadership" },
    ],
  },
  {
    title: "Get connected",
    links: [
      { label: "Book a demo", href: "https://www.yoona.ai/demo" },
      { label: "Log in", href: "https://design.yoona.ai/" },
      { label: "Get in touch", href: "mailto:support@yoona.ai" },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/company/yoona-agents",
      },
    ],
  },
  {
    title: "Keep exploring",
    links: [
      { label: "Resources", href: "/resources" },
      { label: "Whitepaper", href: "https://www.yoona.ai/whitepaper" },
      { label: "Journal & press", href: "/press" },
      { label: "Yoonaverse", href: "/press#yoonaverse" },
      { label: "Newsletter", href: "/press#newsletter" },
      { label: "Media enquiries", href: "/press#media" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="footer mt-auto bg-footer pt-18 text-[#ecefe3] phone:pt-12">
      <div
        data-motion="stagger"
        className={`${pageWidth} flex justify-between gap-16 pb-16 tablet:flex-col tablet:gap-10 phone:pb-10`}
      >
        <div className="max-w-75">
          <Link
            href="/"
            aria-label="Yoona home"
            className="inline-block text-4xl leading-none font-semibold tracking-[-2.5px] text-[#f4f4f4] [text-shadow:1.5px_1.5px_0_#8b6fff]"
          >
            yoona
          </Link>
          <p className="mt-6 text-lg leading-7 text-[#e2e5da]">
            Not just any agent.
            <br />
            Your next advantage.
          </p>
          <a
            href="mailto:support@yoona.ai"
            className="mt-5 inline-block text-sm text-[#b8c0aa] underline decoration-[#626a55] underline-offset-5 hover:text-selection-line"
          >
            support@yoona.ai
          </a>
          <div className="mt-6">
            <Link
              href="/pricing"
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#baa2e2] bg-[#daccf2] px-6 py-3 text-sm text-[#33283f] transition-colors hover:bg-[#e6dcf8]"
            >
              Pricing
            </Link>
          </div>
        </div>
        <nav
          aria-label="Footer navigation"
          className="grid grid-cols-3 gap-x-16 gap-y-10 laptop:gap-x-10 tablet:w-full tablet:gap-x-8 phone:grid-cols-2 phone:gap-x-6"
        >
          {footerGroups.map((group) => (
            <div key={group.title}>
              <h2 className="mb-6 text-xs font-normal tracking-[0.12em] text-[#9ea98e] uppercase">
                {group.title}
              </h2>
              <ul className="space-y-3.5">
                {group.links.map(({ label, href }) => (
                  <li key={label}>
                    {href.startsWith("/") ? (
                      <Link
                        href={href}
                        className="text-sm leading-6 text-[#d0d6c6] transition-colors hover:text-selection-line"
                      >
                        {label}
                      </Link>
                    ) : (
                      <a
                        href={href}
                        target={
                          href.startsWith("https:") ? "_blank" : undefined
                        }
                        rel={
                          href.startsWith("https:") ? "noreferrer" : undefined
                        }
                        className="text-sm leading-6 text-[#d0d6c6] transition-colors hover:text-selection-line"
                      >
                        {label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div
        className={`${pageWidth} flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-[#454b3c] py-6 text-xs leading-5 text-[#a3ad94] phone:flex-col phone:items-start`}
      >
        <p>© 2026 yoona.ai. Made for what’s next.</p>
        <div className="flex flex-wrap gap-x-6 gap-y-3">
          <a
            href="https://www.yoona.ai/impressum"
            target="_blank"
            rel="noreferrer"
            className="hover:text-selection-line"
          >
            Impressum
          </a>
          <a
            href="https://www.yoona.ai/terms"
            target="_blank"
            rel="noreferrer"
            className="hover:text-selection-line"
          >
            Terms & conditions
          </a>
          <span>Berlin, with possibility.</span>
        </div>
      </div>
      <div
        data-motion="reveal"
        className={`${pageWidth} pt-6 pb-8 phone:pt-4 phone:pb-5`}
      >
        <Link href="/" aria-label="Yoona home" className="@container block">
          <span className="block text-center text-[clamp(64px,12cqw,160px)] leading-none font-semibold tracking-[-0.085em] text-[#f4f4f4] [text-shadow:3px_3px_0_#8b6fff]">
            Yoona Ai
          </span>
        </Link>
      </div>
    </footer>
  );
}

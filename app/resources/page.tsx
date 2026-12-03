import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageIntro } from "../components/page-sections";
import { pageWidth } from "../components/styles";

export const metadata: Metadata = {
  title: "Resources — yoona",
  description:
    "Explore Yoona’s journal, press coverage, AI readiness whitepaper, Yoonaverse stories and newsletter.",
};
const resources = [
  {
    title: "The journal & press.",
    label: "IDEAS & PERSPECTIVES",
    description:
      "Meet the people and ideas moving fashion forward through coverage, interviews and founder stories.",
    image: "/images/editorial-street.jpg",
    alt: "Fashion street-style inspiration",
    href: "/press",
    action: "Explore the journal",
  },
  {
    title: "Who builds the brand when AI joins the team?",
    label: "THE WHITEPAPER",
    description:
      "Explore what AI readiness means for fashion, apparel and footwear, in Yoona’s published whitepaper.",
    image: "/images/editorial-details.jpg",
    alt: "Fashion editorial details",
    href: "https://www.yoona.ai/whitepaper",
    action: "Read the whitepaper",
  },
  {
    title: "A closer look at Yoonaverse.",
    label: "FASHION & TECHNOLOGY",
    description:
      "Explore Yoona’s event series connecting fashion, technology and circularity through physical and virtual experiences.",
    image: "/images/press/yoonaverse.jpg",
    alt: "Yoonaverse 4 archival event artwork",
    href: "/press#yoonaverse",
    action: "Discover Yoonaverse",
  },
];
export default function ResourcesPage() {
  return (
    <main id="main">
      <PageIntro
        label="Resources"
        title={
          <>
            A fresh perspective.
            <br />
            For <em>what’s next.</em>
          </>
        }
        description="Ideas to explore, stories to read and conversations to be part of. Start wherever your curiosity takes you."
      />
      <section
        className={`${pageWidth} py-20 tablet:py-14 phone:py-12`}
        aria-label="Explore Yoona resources"
      >
        <div
          data-motion="stagger"
          className="grid grid-cols-3 gap-8 tablet:grid-cols-2 phone:grid-cols-1"
        >
          {resources.map((item) => (
            <article key={item.href} className="flex min-w-0 flex-col">
              <div
                data-scroll-image
                className="relative aspect-[1.4] overflow-hidden rounded-3xl bg-surface"
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 600px) 100vw, (max-width: 800px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>
              <p className="mt-6 text-xs tracking-[0.13em] text-[#788060]">
                {item.label}
              </p>
              <h2 className="mt-3 text-[29px] leading-[1.18] tracking-[-1px]">
                {item.title}
              </h2>
              <p className="mt-4 flex-1 text-base leading-7 text-copy">
                {item.description}
              </p>
              <div className="mt-6">
                {item.href.startsWith("/") ? (
                  <Link
                    href={item.href}
                    className="inline-block border-b border-[#a3ac94] pb-1 text-sm hover:text-selection"
                  >
                    {item.action}
                  </Link>
                ) : (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block border-b border-[#a3ac94] pb-1 text-sm hover:text-selection"
                  >
                    {item.action}
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
      <section
        className="border-t border-[#d6dfc2] bg-[#edf2e2]"
        aria-labelledby="resources-newsletter-heading"
      >
        <div
          data-motion="stagger"
          className={`${pageWidth} flex items-end justify-between gap-10 py-18 tablet:py-14 phone:flex-col phone:items-start phone:py-12`}
        >
          <div>
            <p className="mb-5 text-xs tracking-[0.16em] text-[#65754c]">
              KEEP EXPLORING
            </p>
            <h2
              id="resources-newsletter-heading"
              className="text-[clamp(36px,4vw,56px)] leading-[1.12] tracking-[-2px]"
            >
              Stay curious.
              <br />
              <em className="text-[#637645]">Stay tuned.</em>
            </h2>
            <p className="mt-5 max-w-110 text-base leading-7 text-copy">
              Get news and updates from Yoona at the intersection of fashion and
              technology.
            </p>
          </div>
          <Link
            href="/press#newsletter"
            className="rounded-full bg-foreground px-7 py-4 text-sm text-white transition-colors hover:bg-[#414141]"
          >
            Sign up for the newsletter
          </Link>
        </div>
      </section>
    </main>
  );
}

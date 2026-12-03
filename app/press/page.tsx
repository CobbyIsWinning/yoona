import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { pageWidth } from "../components/styles";
import { FloatingStories, Journal } from "./journal";

export const metadata: Metadata = {
  title: "Journal & Press — yoona",
  description:
    "Ideas, conversations, and the people moving fashion forward. Explore Yoona’s press coverage, founder stories and Yoonaverse.",
};

export default function PressPage() {
  return (
    <main id="main">
      <FloatingStories />
      <div className="border-b border-[#dfdfdf] bg-white/50">
        <div
          className={`${pageWidth} flex min-h-30 items-center justify-between gap-8 py-7 tablet:flex-wrap tablet:justify-center tablet:gap-x-10 tablet:gap-y-5 phone:gap-x-6 phone:py-7`}
        >
          <p className="text-xs tracking-[0.14em] text-[#828282] tablet:w-full tablet:text-center">
            PART OF THE CONVERSATION
          </p>
          <span className="font-serif text-[25px] tracking-[-1px] text-[#555] phone:text-[20px]">
            Der Tagesspiegel
          </span>
          <span className="text-[26px] font-bold tracking-[-1.4px] text-[#666] phone:text-[23px]">
            techstars<span className="font-normal">_</span>
          </span>
          <span className="text-[23px] font-medium tracking-[-1.1px] text-[#707070] phone:text-[21px]">
            Google
          </span>
          <span className="text-[21px] font-bold tracking-[-0.9px] text-[#555] phone:text-[19px]">
            TECHBOOK
          </span>
          <span className="font-serif text-[22px] italic text-[#777] phone:text-[20px]">
            Fashionstreet
          </span>
        </div>
      </div>
      <Journal />
      <section
        id="founder"
        aria-labelledby="founder-heading"
        className="scroll-mt-8 overflow-hidden bg-[#272727] text-white"
      >
        <div
          className={`${pageWidth} grid grid-cols-[0.9fr_1.1fr] items-center gap-20 py-20 laptop:gap-12 tablet:gap-8 tablet:py-14 phone:grid-cols-1 phone:gap-9 phone:py-12`}
        >
          <div className="relative aspect-[0.94] overflow-hidden rounded-[3px] bg-[#e4e4e4]">
            <Image
              src="/images/team/anna-franziska-michel.png"
              alt="Anna Franziska Michel, Yoona CEO and co-founder"
              fill
              sizes="(max-width: 600px) 100vw, 42vw"
              className="object-cover object-top grayscale"
            />
            <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/70 to-transparent p-6 pt-16">
              <p className="text-base">Anna Franziska Michel</p>
              <p className="mt-1 text-xs text-[#ddd]">
                CEO & Co-Founder, yoona.ai
              </p>
            </div>
          </div>
          <div className="max-w-135">
            <p className="mb-6 text-xs tracking-[0.18em] text-[#b8b8b8]">
              BEHIND THE VISION
            </p>
            <h2
              id="founder-heading"
              className="text-[clamp(36px,3.8vw,56px)] leading-[1.12] font-normal tracking-[-2px]"
            >
              It started with
              <br />a different <em className="text-[#bcbcbc]">question.</em>
            </h2>
            <p className="mt-7 text-lg leading-8 text-[#e2e2e2]">
              What if technology could give designers more space to create?
            </p>
            <p className="mt-5 text-base leading-7 text-[#bcbcbc]">
              Anna Franziska Michel’s experience in fashion led her to explore
              software and AI research at HTW Berlin. Today, as Yoona’s CEO and
              co-founder, she brings a designer’s perspective to the
              relationship between creativity, technology and sustainability.
            </p>
            <Link
              href="/press/from-fashion-designer-to-tech-founder"
              className="mt-8 inline-flex rounded-full border border-[#777] px-6 py-3.5 text-sm transition-colors hover:bg-white hover:text-[#242424]"
            >
              Meet the founder
            </Link>
          </div>
        </div>
      </section>
      <section
        id="media"
        aria-labelledby="media-heading"
        className={`${pageWidth} scroll-mt-8 py-24 tablet:py-18 phone:py-14`}
      >
        <div className="flex items-end justify-between gap-10 phone:flex-col phone:items-start phone:gap-7">
          <div className="max-w-160">
            <p className="mb-5 text-xs tracking-[0.18em] text-[#777]">
              LET’S KEEP THE CONVERSATION GOING
            </p>
            <h2
              id="media-heading"
              className="text-[clamp(35px,4vw,56px)] leading-[1.12] font-normal tracking-[-2px]"
            >
              A story in mind?
              <br />
              <em>Let’s talk.</em>
            </h2>
            <p className="mt-5 max-w-115 text-base leading-7 text-[#686868]">
              For interviews, press enquiries, or a closer look at what we’re
              building, we’d love to hear from you.
            </p>
          </div>
          <div className="flex shrink-0 flex-col items-start gap-5">
            <a
              href="mailto:support@yoona.ai"
              className="rounded-full bg-[#242424] px-7 py-4 text-sm text-white transition-colors hover:bg-[#555]"
            >
              support@yoona.ai
            </a>
            <a
              href="/press/yoona-founder-story.pdf"
              download
              className="border-b border-[#aaa] pb-1 text-sm text-[#666] hover:text-black"
            >
              Download the founder’s story (PDF)
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

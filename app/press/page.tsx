import type { Metadata } from "next";
import Image from "next/image";
import { ArticleLink } from "./article-link";
import { articles } from "./articles";
import { pageWidth } from "../components/styles";
import { FloatingStories, Journal } from "./journal";
import { Newsletter } from "./newsletter";

export const metadata: Metadata = {
  title: "Journal & Press — yoona",
  description:
    "Ideas, conversations, and the people moving fashion forward. Explore Yoona’s press coverage, founder stories and Yoonaverse.",
};

export default function PressPage() {
  const founderStory = articles.find(
    (article) => article.slug === "from-fashion-designer-to-tech-founder",
  )!;
  const yoonaverseStory = articles.find(
    (article) => article.slug === "fashion-meets-a-new-reality",
  )!;
  return (
    <main id="main">
      <FloatingStories />
      <div className="border-b border-[#dfdfdf] bg-white/50">
        <div
          className={`${pageWidth} flex min-h-30 items-center justify-between gap-8 py-7 laptop:flex-wrap laptop:justify-center laptop:gap-x-10 laptop:gap-y-5 phone:gap-x-6 phone:py-7`}
        >
          <p className="text-xs tracking-[0.14em] text-[#828282] laptop:w-full laptop:text-center">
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
          data-motion="stagger"
          className={`${pageWidth} grid grid-cols-[0.9fr_1.1fr] items-center gap-20 py-20 laptop:gap-12 tablet:gap-8 tablet:py-14 phone:grid-cols-1 phone:gap-9 phone:py-12`}
        >
          <div
            data-scroll-image
            className="relative aspect-[0.94] overflow-hidden rounded-3xl bg-[#e4e4e4]"
          >
            <Image
              src="/images/team/anna-franziska-michel.png"
              alt="Anna Franziska Michel, Yoona CEO and co-founder"
              fill
              sizes="(max-width: 600px) 100vw, 42vw"
              className="object-cover object-top"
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
              <br />a different <em className="text-accent">question.</em>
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
            <ArticleLink
              article={founderStory}
              className="mt-8 inline-flex rounded-full border border-[#777] px-6 py-3.5 text-sm transition-colors hover:bg-white hover:text-[#242424]"
            >
              Meet the founder
            </ArticleLink>
          </div>
        </div>
      </section>
      <section
        id="yoonaverse"
        aria-labelledby="yoonaverse-heading"
        className="scroll-mt-8 border-b border-[#e2dcef] bg-[#eeebf7]"
      >
        <div
          data-motion="stagger"
          className={`${pageWidth} grid grid-cols-2 items-center gap-16 py-22 laptop:gap-10 tablet:gap-8 phone:grid-cols-1 phone:py-14`}
        >
          <div>
            <p className="mb-5 text-xs tracking-[0.18em] text-[#766098]">
              MEET YOONAVERSE
            </p>
            <h2
              id="yoonaverse-heading"
              className="text-[clamp(36px,3.8vw,56px)] leading-[1.12] font-normal tracking-[-2px]"
            >
              Where fashion meets
              <br />
              <em className="text-[#796298]">its next reality.</em>
            </h2>
            <p className="mt-6 text-base leading-7 text-[#5f566d]">
              Yoonaverse is Yoona’s event series bringing fashion brands,
              designers and technology experts together to explore the future of
              the industry.
            </p>
            <p className="mt-4 text-base leading-7 text-[#5f566d]">
              Through talks, workshops, networking and physical and virtual
              experiences around Berlin Fashion Week, it connects ideas about
              AI, digital fashion and circularity.
            </p>
            <ul
              className="mt-6 flex flex-wrap gap-2 text-xs text-[#6c5689]"
              aria-label="Yoonaverse topics"
            >
              {["Fashion & AI", "Digital experiences", "Circular thinking"].map(
                (topic) => (
                  <li
                    key={topic}
                    className="rounded-full border border-[#cfc2df] px-3 py-2"
                  >
                    {topic}
                  </li>
                ),
              )}
            </ul>
            <ArticleLink
              article={yoonaverseStory}
              className="mt-8 inline-flex rounded-full bg-[#453653] px-6 py-3.5 text-sm text-white transition-colors hover:bg-[#645072]"
            >
              Explore the Yoonaverse story
            </ArticleLink>
          </div>
          <figure>
            <div
              data-scroll-image
              className="relative aspect-[1.65] overflow-hidden rounded-3xl bg-[#15112f]"
            >
              <Image
                src="/images/press/yoonaverse.jpg"
                alt="Yoonaverse 4 artwork connecting digital fashion and Berlin Fashion Week"
                fill
                sizes="(max-width: 600px) 100vw, 46vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 text-xs leading-5 text-[#796a89]">
              From the archive: Yoonaverse 4 · Berlin Fashion Week, July 2023
            </figcaption>
          </figure>
        </div>
      </section>
      <section
        id="media"
        aria-labelledby="media-heading"
        className={`${pageWidth} scroll-mt-8 py-24 tablet:py-18 phone:py-14`}
      >
        <div
          data-motion="stagger"
          className="flex items-end justify-between gap-10 phone:flex-col phone:items-start phone:gap-7"
        >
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
      <Newsletter />
    </main>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import { ArticleLink } from "../press/article-link";
import { articles } from "../press/articles";
import { LeadershipTeam } from "../components/team";
import { PageCallToAction, PageIntro } from "../components/page-sections";
import { pageWidth } from "../components/styles";

export const metadata: Metadata = {
  title: "Our story — yoona",
  description:
    "Meet the people behind Yoona, connecting fashion expertise and technology to help brands take their next step.",
};
export default function AboutPage() {
  const founderStory = articles.find(
    (article) => article.slug === "from-fashion-designer-to-tech-founder",
  )!;
  return (
    <main id="main">
      <PageIntro
        label="Our story"
        title={
          <>
            Fashion people.
            <br />
            Technology minds.
            <br />
            <em>One shared future.</em>
          </>
        }
        description="We believe fashion’s future should be more creative, more connected and more considered. That’s why we’re building Yoona."
      />
      <section
        className={`${pageWidth} grid grid-cols-2 items-center gap-18 py-20 laptop:gap-12 tablet:gap-8 tablet:py-14 phone:grid-cols-1 phone:py-12`}
        aria-labelledby="story-heading"
      >
        <figure data-motion="reveal">
          <div
            data-scroll-image
            className="relative aspect-[0.95] overflow-hidden rounded-3xl bg-[#e5e3ef]"
          >
            <Image
              src="/images/team/anna-franziska-michel.png"
              alt="Anna Franziska Michel, CEO and co-founder of Yoona"
              fill
              sizes="(max-width: 600px) 100vw, 46vw"
              className="object-cover object-top"
            />
          </div>
          <figcaption className="mt-3 text-xs leading-5 text-[#74766d]">
            Anna Franziska Michel · CEO & Co-Founder
          </figcaption>
        </figure>
        <div data-motion="reveal">
          <p className="mb-5 text-xs tracking-[0.16em] text-[#788060]">
            BUILT FROM A DIFFERENT PERSPECTIVE
          </p>
          <h2
            id="story-heading"
            className="text-[clamp(34px,3.6vw,50px)] leading-[1.12] tracking-[-1.8px]"
          >
            More space for
            <br />
            <em>human creativity.</em>
          </h2>
          <p className="mt-6 text-base leading-8 text-copy">
            Anna Franziska Michel’s experience in fashion led her to explore
            software and AI research at HTW Berlin. That designer’s perspective
            continues to shape the relationship between creativity, technology
            and sustainability at Yoona.
          </p>
          <p className="mt-5 text-base leading-8 text-copy">
            Led by co-founders Anna Franziska Michel and Volker Issbruecker, our
            team brings fashion and technology together to help brands turn the
            knowledge they already have into their next move.
          </p>
          <ArticleLink
            article={founderStory}
            className="mt-7 inline-flex rounded-full border border-[#a5ae94] px-6 py-3.5 text-sm transition-colors hover:border-selection-line hover:bg-selection-soft hover:text-selection-ink"
          >
            Read the founder’s story
          </ArticleLink>
        </div>
      </section>
      <LeadershipTeam />
      <PageCallToAction
        title={
          <>
            A shared ambition.
            <br />
            <em>A new possibility.</em>
          </>
        }
      />
    </main>
  );
}

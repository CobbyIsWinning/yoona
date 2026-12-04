"use client";

import Image from "next/image";
import { useState } from "react";
import { articles, getArticleLink, type JournalArticle } from "./articles";
import { ArticleLink } from "./article-link";
import { pageWidth } from "../components/styles";

const categories = [
  "All stories",
  "In the press",
  "Founder stories",
  "Yoonaverse",
] as const;
const floatingArticles = [
  articles[2],
  articles[3],
  articles[0],
  articles[4],
  articles[5],
  articles[1],
];

export function FloatingStories() {
  const [paused, setPaused] = useState(false);

  return (
    <section
      className="press-hero relative isolate overflow-hidden border-b border-[#e1e1e1]"
      aria-labelledby="press-heading"
      data-paused={paused}
    >
      <div
        className="press-hero-grid pointer-events-none absolute inset-0 -z-10 opacity-60"
        aria-hidden="true"
      />
      <div className="press-floating-gallery" aria-label="Featured stories">
        {floatingArticles.map((article, index) => (
          <div
            key={article.slug}
            className={`press-float press-float-${index + 1}`}
          >
            <ArticleLink
              article={article}
              className="group block overflow-hidden rounded-3xl border border-black/10 bg-white p-2 pb-3 shadow-[0_12px_30px_#0000000c] transition-shadow hover:shadow-[0_18px_40px_#00000020] focus-visible:shadow-[0_18px_40px_#00000020]"
            >
              <div className="relative aspect-[1.65] overflow-hidden rounded-2xl bg-[#e6e6e6]">
                <Image
                  src={article.image}
                  alt={article.imageAlt}
                  style={{ objectPosition: article.imagePosition }}
                  fill
                  sizes="(max-width: 600px) 42vw, 260px"
                  preload={index < 4}
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="px-1 pt-3">
                <p className="mb-1 text-[11px] tracking-wide text-[#727272]">
                  {article.publication}
                </p>
                <p className="text-[14px] leading-[1.35] tracking-[-0.3px]">
                  {article.title}
                </p>
              </div>
            </ArticleLink>
          </div>
        ))}
      </div>
      <div className="press-hero-copy relative z-10 mx-auto flex max-w-190 flex-col items-center px-6 text-center">
        <p className="mb-7 text-xs tracking-[0.2em] text-[#737373] phone:mb-5">
          THE YOONA JOURNAL
        </p>
        <h1
          id="press-heading"
          className="text-[clamp(64px,6.1vw,94px)] font-normal leading-[1.04] tracking-[-5px] tablet:text-[70px] tablet:tracking-[-3.5px] phone:text-[clamp(42px,10.8vw,64px)] phone:tracking-[-2.2px]"
        >
          The next chapter
          <br />
          of <em className="text-[#72864c]">fashion.</em>
        </h1>
        <p className="mt-7 max-w-90 text-base leading-7 text-[#666] phone:mt-5">
          Ideas, conversations, and the people
          <br className="phone:hidden" /> moving fashion forward.
        </p>
        <a
          href="#journal"
          className="mt-7 inline-flex min-h-12 items-center justify-center rounded-full bg-[#242424] px-7 text-sm text-white transition-colors hover:bg-[#505050] phone:mt-6"
        >
          Explore the journal
        </a>
      </div>
      <div
        className={`${pageWidth} press-hero-bottom absolute inset-x-0 bottom-6 flex items-end justify-between text-xs text-[#727272] phone:bottom-4`}
      >
        <span className="tracking-[0.08em] phone:hidden">
          A NEW PERSPECTIVE, EVERY STORY.
        </span>
        <button
          type="button"
          className="flex min-h-10 items-center gap-2 rounded-full border border-[#d5d5d5] bg-white/80 px-3 text-xs hover:bg-white motion-reduce:hidden"
          onClick={() => setPaused(!paused)}
          aria-pressed={paused}
        >
          <span aria-hidden="true" className="text-sm">
            {paused ? "▷" : "Ⅱ"}
          </span>
          {paused ? "Resume motion" : "Pause motion"}
        </button>
      </div>
    </section>
  );
}

export function StoryCard({ article }: { article: JournalArticle }) {
  return (
    <article className="group min-w-0">
      <ArticleLink
        article={article}
        className="block"
        aria-label={`Read ${article.title}`}
      >
        <div
          data-scroll-image
          className="relative aspect-[1.48] overflow-hidden rounded-3xl bg-[#e3e3e3]"
        >
          <Image
            src={article.image}
            alt={article.imageAlt}
            style={{ objectPosition: article.imagePosition }}
            fill
            sizes="(max-width: 600px) 100vw, (max-width: 800px) 50vw, 33vw"
            className={`${article.imageFit === "contain" ? "object-contain bg-white" : "object-cover"} transition-transform duration-700 group-hover:scale-105`}
          />
          <span className="absolute top-4 left-4 rounded-full bg-white/95 px-3 py-1.5 text-xs text-[#393939]">
            {article.category}
          </span>
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#767676]">
          <span className="text-[#444]">{article.publication}</span>
          <span aria-hidden="true">·</span>
          <span>{article.date}</span>
        </div>
        <h3 className="mt-3 max-w-95 text-[27px] leading-[1.2] font-normal tracking-[-1px] group-hover:underline decoration-1 underline-offset-4 phone:text-[26px]">
          {article.title}
        </h3>
      </ArticleLink>
      <p className="mt-3 text-base leading-7 text-[#686868]">
        {article.excerpt}
      </p>
      <ArticleLink
        article={article}
        className="mt-5 inline-block border-b border-[#aaa] pb-1 text-sm transition-colors hover:border-black hover:text-black"
      >
        {getArticleLink(article).label}
      </ArticleLink>
    </article>
  );
}

export function Journal() {
  const [category, setCategory] =
    useState<(typeof categories)[number]>("All stories");
  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(12);
  const matches = articles.filter(
    (article) =>
      (category === "All stories" || article.category === category) &&
      `${article.title} ${article.excerpt} ${article.publication} ${article.category}`
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  const visible = matches.slice(0, limit);

  return (
    <section
      id="journal"
      aria-labelledby="journal-heading"
      className={`${pageWidth} scroll-mt-8 pt-24 pb-26 tablet:pt-18 phone:pt-14 phone:pb-16`}
    >
      <div
        data-motion="reveal"
        className="mb-12 flex items-end justify-between gap-10 tablet:gap-6 phone:mb-8 phone:flex-col phone:items-start phone:gap-4"
      >
        <div>
          <p className="mb-4 text-xs tracking-[0.18em] text-[#777]">
            PERSPECTIVES & POSSIBILITIES
          </p>
          <h2
            id="journal-heading"
            className="text-[clamp(36px,4vw,58px)] leading-[1.1] font-normal tracking-[-2.5px] phone:tracking-[-1.5px]"
          >
            Beyond the <em>headlines.</em>
          </h2>
        </div>
        <p className="max-w-80 text-base leading-7 text-[#686868]">
          A closer look at the ideas, people and moments shaping our world.
        </p>
      </div>
      <div className="mb-10 flex flex-wrap items-center justify-between gap-5 border-y border-[#dedede] py-5 phone:mb-8">
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter stories by category"
        >
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={category === item}
              onClick={() => {
                setCategory(item);
                setLimit(12);
              }}
              className={`rounded-full border px-4 py-2.5 text-sm transition-colors phone:px-3 phone:text-[13px] ${category === item ? "border-selection bg-selection text-white" : "border-[#d6d6d6] bg-transparent text-[#606060] hover:border-selection-line hover:bg-selection-soft hover:text-selection-ink"}`}
            >
              {item}
            </button>
          ))}
        </div>
        <label className="flex max-w-full items-center gap-2 border-b border-[#bcbcbc] py-2 text-[#777] phone:w-full">
          <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <circle cx="10.8" cy="10.8" r="6.8" />
            <path d="m16 16 4.5 4.5" />
          </svg>
          <span className="sr-only">Search stories</span>
          <input
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setLimit(12);
            }}
            placeholder="Find a story"
            className="w-40 max-w-full bg-transparent text-sm text-[#242424] placeholder:text-[#777] focus:outline-none phone:flex-1"
          />
        </label>
      </div>
      <p className="sr-only" role="status">
        {matches.length} {matches.length === 1 ? "story" : "stories"} found.
        Showing {visible.length}.
      </p>
      <div
        id="journal-stories"
        data-motion="stagger"
        className="grid grid-cols-3 gap-x-7 gap-y-14 tablet:grid-cols-2 phone:grid-cols-1 phone:gap-y-11"
      >
        {visible.map((article) => (
          <StoryCard key={article.slug} article={article} />
        ))}
      </div>
      {visible.length < matches.length && (
        <div className="mt-12 text-center">
          <button
            type="button"
            aria-controls="journal-stories"
            onClick={() => setLimit((current) => current + 12)}
            className="rounded-full border border-selection bg-selection px-7 py-3.5 text-sm text-white transition-colors hover:bg-selection-ink"
          >
            Show more stories
          </button>
        </div>
      )}
      {visible.length === 0 && (
        <div className="py-16 text-center">
          <h3 className="text-2xl tracking-tight">No stories found.</h3>
          <p className="mt-3 text-base text-[#666]">
            Try another word or explore all stories.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory("All stories");
              setQuery("");
              setLimit(12);
            }}
            className="mt-6 rounded-full border border-[#aaa] px-5 py-3 text-sm hover:bg-[#e9e9e9]"
          >
            Reset filters
          </button>
        </div>
      )}
      <div className="mt-12 flex items-center justify-between gap-4 border-t border-[#ddd] pt-5 text-xs text-[#777]">
        <span>
          Showing {visible.length} of {matches.length}{" "}
          {matches.length === 1 ? "story" : "stories"}
        </span>
        <span>Good ideas have a way of travelling.</span>
      </div>
    </section>
  );
}

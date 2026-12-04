import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { pageWidth } from "../../components/styles";
import { articles, isYoonaArticle } from "../articles";
import { ArticleLink } from "../article-link";

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  return article
    ? {
        title: `${article.title} — yoona journal`,
        description: article.excerpt,
      }
    : { title: "Story not found — yoona" };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) notFound();
  const nativeArticle = isYoonaArticle(article);
  const related = articles.filter((item) => item.slug !== slug).slice(0, 2);

  return (
    <main
      id="main"
      className={`${pageWidth} pt-12 pb-24 phone:pt-8 phone:pb-14`}
    >
      <Link
        href="/press#journal"
        className="border-b border-[#aaa] pb-1 text-sm text-[#666] hover:text-black"
      >
        Back to the journal
      </Link>
      <article className="mx-auto mt-14 max-w-240 phone:mt-10">
        <header data-motion="reveal" className="mx-auto max-w-190 text-center">
          <p className="text-xs tracking-[0.16em] text-[#777]">
            {article.category.toUpperCase()}
          </p>
          <h1 className="mt-6 text-[clamp(38px,5vw,68px)] leading-[1.09] font-normal tracking-[-2.5px] phone:tracking-[-1.6px]">
            {article.title}
          </h1>
          <p className="mt-6 text-sm text-[#777]">
            {article.publication} <span className="mx-2">·</span> {article.date}
          </p>
          {article.author && (
            <p className="mt-3 text-sm text-[#777]">
              Written by {article.author}
            </p>
          )}
        </header>
        <figure data-motion="reveal" className="mt-12">
          <div
            data-scroll-image
            className="relative aspect-[1.8] overflow-hidden rounded-3xl bg-[#ddd] phone:aspect-[1.3]"
          >
            <Image
              src={article.image}
              alt={article.imageAlt}
              style={{ objectPosition: article.imagePosition }}
              fill
              preload
              sizes="(max-width: 1000px) 100vw, 960px"
              className={
                article.imageFit === "contain"
                  ? "object-contain bg-white"
                  : "object-cover"
              }
            />
          </div>
          <figcaption className="mt-3 text-xs text-[#777]">
            Image: {article.imageCredit}
          </figcaption>
        </figure>
        <div className="mx-auto mt-12 max-w-170">
          {!nativeArticle && (
            <p className="mb-7 border-b border-[#ddd] pb-5 text-xs leading-5 text-[#777]">
              {article.excerptSource === "publisher"
                ? `Selected excerpt · ${article.publication}`
                : "Excerpt from Yoona’s published press archive"}
            </p>
          )}
          <div
            data-article-body
            data-motion="stagger"
            className="space-y-6 text-lg leading-[1.9] text-[#4d4d4d]"
          >
            {article.paragraphs.map((paragraph, index) =>
              article.quotedParagraphs?.includes(index) ? (
                <blockquote
                  key={index}
                  className="border-l-2 border-selection pl-6 italic phone:pl-4"
                >
                  <p>{paragraph}</p>
                </blockquote>
              ) : (
                <p key={index}>{paragraph}</p>
              ),
            )}
          </div>
          {!nativeArticle && (
            <div className="mt-10 border-t border-[#ddd] pt-7">
              {article.sourceStatus === "unavailable" ? (
                <p className="text-sm leading-6 text-[#777]">
                  The original article is currently unavailable at its published
                  address.
                </p>
              ) : (
                <a
                  href={article.source}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex rounded-full border border-selection bg-selection px-6 py-3.5 text-sm text-white transition-colors hover:bg-selection-ink"
                >
                  Read the full article at {article.publication}
                </a>
              )}
            </div>
          )}
        </div>
      </article>
      <section
        aria-labelledby="related-heading"
        className="mt-24 border-t border-[#d5d5d5] pt-10 phone:mt-16"
      >
        <h2 id="related-heading" className="text-3xl tracking-[-1px]">
          Keep exploring.
        </h2>
        <div
          data-motion="stagger"
          className="mt-7 grid grid-cols-2 gap-8 phone:grid-cols-1"
        >
          {related.map((item) => (
            <ArticleLink
              key={item.slug}
              article={item}
              className="group flex items-center gap-6 rounded-2xl border border-[#ddd] p-4 phone:gap-4"
            >
              <div className="relative aspect-square w-28 shrink-0 overflow-hidden rounded-xl phone:w-22">
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  style={{ objectPosition: item.imagePosition }}
                  fill
                  sizes="112px"
                  className={
                    item.imageFit === "contain"
                      ? "object-contain bg-white"
                      : "object-cover"
                  }
                />
              </div>
              <div>
                <p className="mb-2 text-xs text-[#777]">{item.publication}</p>
                <h3 className="text-xl leading-snug tracking-[-0.5px] group-hover:underline">
                  {item.title}
                </h3>
              </div>
            </ArticleLink>
          ))}
        </div>
      </section>
    </main>
  );
}

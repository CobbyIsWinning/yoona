import Link from "next/link";
import type { ReactNode } from "react";
import { getArticleLink, type JournalArticle } from "./articles";

export function ArticleLink({
  article,
  children,
  ...props
}: {
  article: JournalArticle;
  children: ReactNode;
  className?: string;
  "aria-label"?: string;
}) {
  const { href, external } = getArticleLink(article);

  return external ? (
    <a href={href} target="_blank" rel="noreferrer" {...props}>
      {children}
    </a>
  ) : (
    <Link href={href} {...props}>
      {children}
    </Link>
  );
}

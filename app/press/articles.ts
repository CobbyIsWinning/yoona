import { archiveArticles } from "./archive-articles";

export type JournalCategory = "In the press" | "Founder stories" | "Yoonaverse";

export type JournalArticle = {
  slug: string;
  title: string;
  category: JournalCategory;
  publication: string;
  date: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  imageFit?: "cover" | "contain";
  contentKind?: "article";
  author?: string;
  sourceStatus?: "unavailable";
  excerptSource?: "publisher" | "archive";
  excerpt: string;
  paragraphs: string[];
  quotedParagraphs?: number[];
  source: string;
  imageCredit: string;
};

// Headlines and teasers use the published Yoona press archive wording.
// Source dates describe the original coverage, rather than a new publication.
const featuredArticles: JournalArticle[] = [
  {
    slug: "a-new-chapter-for-women-founders",
    title: "Our accelerator program for women founders - 28 startups",
    category: "In the press",
    publication: "Google for Startups",
    date: "March 7, 2024",
    image: "/images/press/google.jpg",
    imageAlt:
      "Women founders sharing ideas during a Google for Startups gathering",
    excerpt:
      "We’re welcoming two new cohorts of our Google for Startups Accelerator: Women Founders program in North America and Europe.",
    paragraphs: [
      "yoona.ai (Berlin, Germany) combines data science and generative AI to help sellers create products, improve efficiency and reduce costs.",
    ],
    source:
      "https://blog.google/company-news/outreach-and-initiatives/entrepreneurs/women-founders-2024-north-america-europe/",
    imageCredit: "Google / The Keyword",
    excerptSource: "publisher",
    quotedParagraphs: [0],
  },
  {
    slug: "generative-ai-beyond-the-hype",
    title: "Generative AI and E-commerce: by Maëlle Gavet",
    category: "In the press",
    publication: "Techstars",
    date: "October 10, 2023",
    image: "/images/press/techstars.jpg",
    imageAlt:
      "Techstars illustration accompanying its perspective on generative AI and e-commerce",
    excerpt:
      "GenAI is also helping retailers and designers slash waste and be more productive. yoona.ai, uses the tech to automate the product design process … shipment and material waste.",
    paragraphs: [
      "yoona.ai, uses the tech to automate the product design process itself, drastically cutting time-to-market for fashion companies,",
    ],
    source:
      "https://www.techstars.com/blog/insights-and-trends/generative-ai-and-e-commerce-op-ed-by-maelle-gavet",
    imageCredit: "Techstars",
    excerptSource: "publisher",
    quotedParagraphs: [0],
  },
  {
    slug: "from-fashion-designer-to-tech-founder",
    title: "It is still not normal to start a business as a woman",
    category: "Founder stories",
    publication: "TECHBOOK",
    date: "July 23, 2023",
    image: "/images/press/techbook.jpg",
    imageAlt:
      "Anna Franziska Michel, Yoona CEO and co-founder, featured in TECHBOOK",
    excerpt:
      "Artificial intelligence, design, sustainability, production, technology – Anna Franziska Michel brings these things together with yoona.ai …",
    paragraphs: [
      "Design, Nachhaltigkeit, Produktion, Technik – mit ihrem Unternehmen Yoona AI bringt Anna Franziska Michel diese Dinge zusammen.",
    ],
    source:
      "https://www.techbook.de/mobile-lifestyle/yoona-interview-anna-franziska-michel",
    imageCredit: "TECHBOOK / Yoona",
    excerptSource: "publisher",
    quotedParagraphs: [0],
  },
  {
    slug: "fashion-meets-a-new-reality",
    title: "Yoonaverse 4 – Ein disruptives Event",
    category: "Yoonaverse",
    publication: "Fashionstreet Berlin",
    date: "July 7, 2023",
    image: "/images/press/yoonaverse.jpg",
    imageAlt:
      "Yoonaverse 4 artwork for its physical and virtual Berlin Fashion Week event",
    excerpt:
      "Yoonaverse, die Brücke zwischen Mode und Technologie findet zur Berlin Modewoche zum vierten Mal statt…",
    paragraphs: [
      "Yoonaverse, die Brücke zwischen Mode und Technologie findet zur Berlin Modewoche zum vierten Mal statt.",
    ],
    source:
      "https://www.fashionstreet-berlin.de/yoonaverse-4-ein-disruptives-event-der-berliner-modewoche/301760/",
    imageCredit: "Yoonaverse / PR via Fashionstreet Berlin",
    excerptSource: "publisher",
    quotedParagraphs: [0],
  },
  {
    slug: "berlin-is-where-ideas-take-shape",
    title: "Founding the future in Berlin: Artificial Intelligence",
    category: "In the press",
    publication: "Der Tagesspiegel",
    date: "From the archive",
    image: "/images/press/berlin.jpg",
    imagePosition: "50% 12%",
    imageAlt:
      "Anna Franziska Michel’s portrait featured in Tagesspiegel’s Berlin AI coverage",
    excerpt:
      "yoona.ai . The startup is developing a B2B platform that uses AI in fashion design, thereby contributing to the sustainable use of ...",
    paragraphs: [
      "Das Startup entwickelt eine B2B-Plattform, die KI im Modedesign einsetzt und damit zu einem nachhaltigen Umgang mit Zeit und Materialien im Designprozess beiträgt.",
    ],
    source: "https://cmk.tagesspiegel.de/cms/articles/16315/mtssource/16314",
    imageCredit: "Yoona / Tagesspiegel partner feature",
    excerptSource: "publisher",
    quotedParagraphs: [0],
  },
  {
    slug: "more-room-for-the-creative-part",
    title: "Digitized design process response to fashion trends",
    category: "In the press",
    publication: "Innovation Origins",
    date: "July 20, 2022",
    image: "/images/press/design.jpg",
    imageAlt:
      "Fashion design imagery accompanying Innovation Origins’ profile of Yoona",
    excerpt:
      "START-UPS - Berlin-based start-up Yoona.ai has developed AI modules for digital product development to shorten…",
    paragraphs: [
      "Now Yoona.ai, her software-as-a-service solution, is running partially automated and has already been tested in large German fashion companies.",
    ],
    source:
      "https://ioplus.nl/archive/en/digitized-design-process-accelerates-response-to-fashion-trends/",
    imageCredit: "Pixabay / Mary Black, via Innovation Origins",
    excerptSource: "publisher",
    quotedParagraphs: [0],
  },
];

export const articles: JournalArticle[] = [
  ...featuredArticles,
  ...archiveArticles,
];

export function isYoonaArticle(article: JournalArticle) {
  const hostname = new URL(article.source).hostname;
  return hostname === "yoona.ai" || hostname.endsWith(".yoona.ai");
}

export function getArticleLink(article: JournalArticle) {
  return {
    href: `/press/${article.slug}`,
    external: false,
    label: isYoonaArticle(article)
      ? "Read article"
      : article.sourceStatus === "unavailable"
        ? "Read archive excerpt"
        : "Read excerpt",
  };
}

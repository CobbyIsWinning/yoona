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
  summaryKind?: "archive";
  sourceStatus?: "unavailable";
  excerpt: string;
  paragraphs: string[];
  source: string;
  imageCredit: string;
};

// Original editorial summaries of the coverage linked from yoona.ai/press.
// Source dates describe the original coverage, rather than a new publication.
const featuredArticles: JournalArticle[] = [
  {
    slug: "a-new-chapter-for-women-founders",
    title: "A new chapter for women building what’s next.",
    category: "In the press",
    publication: "Google for Startups",
    date: "March 7, 2024",
    image: "/images/press/google.jpg",
    imageAlt:
      "Women founders sharing ideas during a Google for Startups gathering",
    excerpt:
      "Yoona joins Google’s 2024 Women Founders accelerator cohort in Europe and Israel.",
    paragraphs: [
      "In March 2024, Google announced 28 companies joining its Women Founders accelerator programs across North America, Europe and Israel. Yoona was included in the European and Israeli cohort, representing Berlin alongside companies applying AI to a broad range of industries.",
      "The equity-free program offers technical support and mentorship to women-led businesses. Google’s announcement describes Yoona’s work as combining data science and generative AI to support product creation, improve efficiency and reduce costs.",
      "The announcement places fashion technology in a wider conversation about who gets to build the next generation of AI companies, and the support founders need to take their ideas further.",
    ],
    source:
      "https://blog.google/company-news/outreach-and-initiatives/entrepreneurs/women-founders-2024-north-america-europe/",
    imageCredit: "Google / The Keyword",
  },
  {
    slug: "generative-ai-beyond-the-hype",
    title: "Beyond the hype. Into the design process.",
    category: "In the press",
    publication: "Techstars",
    date: "October 10, 2023",
    image: "/images/press/techstars.jpg",
    imageAlt:
      "Techstars illustration accompanying its perspective on generative AI and e-commerce",
    excerpt:
      "Maëlle Gavet explores the practical role of generative AI in retail, with Yoona among the examples.",
    paragraphs: [
      "Where does generative AI make a practical difference in retail? In her October 2023 perspective for Techstars, Maëlle Gavet looks beyond investment excitement to the everyday processes technology can improve.",
      "Her article features Yoona as an example of AI applied to product design. It describes the opportunity to shorten development cycles while reducing the sampling, shipping and material waste associated with physical product development.",
      "The broader perspective covers customer experience, personalization and business efficiency. For fashion teams, the design example makes that discussion tangible: the value of AI can begin well before a product reaches an online store.",
    ],
    source:
      "https://www.techstars.com/blog/insights-and-trends/generative-ai-and-e-commerce-op-ed-by-maelle-gavet",
    imageCredit: "Techstars",
  },
  {
    slug: "from-fashion-designer-to-tech-founder",
    title: "A designer’s instinct. A founder’s ambition.",
    category: "Founder stories",
    publication: "TECHBOOK",
    date: "July 23, 2023",
    image: "/images/press/techbook.jpg",
    imageAlt:
      "Anna Franziska Michel, Yoona CEO and co-founder, featured in TECHBOOK",
    excerpt:
      "Anna Franziska Michel on creativity, technology and finding a different way to work.",
    paragraphs: [
      "Anna Franziska Michel’s route into technology started with the experience of designing fashion. In her TECHBOOK interview, she describes wanting more room for creativity and a more sustainable approach to developing products.",
      "That search took her into software and research at HTW Berlin, exploring how artificial intelligence could support creative processes. Her perspective connects design knowledge with the practical realities of production.",
      "The interview also explores her experience as a woman founding a technology company, the importance of community, and her hope that entrepreneurship will feel like a natural possibility for more women and girls.",
    ],
    source:
      "https://www.techbook.de/mobile-lifestyle/yoona-interview-anna-franziska-michel",
    imageCredit: "TECHBOOK / Yoona",
  },
  {
    slug: "fashion-meets-a-new-reality",
    title: "Where fashion meets a new reality.",
    category: "Yoonaverse",
    publication: "Fashionstreet Berlin",
    date: "July 7, 2023",
    image: "/images/press/yoonaverse.jpg",
    imageAlt:
      "Yoonaverse 4 artwork for its physical and virtual Berlin Fashion Week event",
    excerpt:
      "Inside Yoonaverse 4: a meeting point for fashion, technology and a shared future.",
    paragraphs: [
      "During Berlin Fashion Week in July 2023, Yoonaverse brought fashion professionals and technology specialists together in person and online. Fashionstreet Berlin’s preview documented the fourth edition’s program of conversations, workshops and emerging technology.",
      "The physical conference took place at Station Berlin on July 11, alongside a virtual experience running during Fashion Week. Topics included artificial intelligence, sustainability and digital fashion, with opportunities for participants to exchange ideas across disciplines.",
      "The format was recognized in Berlin’s Innovative Formate 2023 competition. It reflects the event’s central idea: fashion’s next steps can be explored together, across physical and digital spaces.",
    ],
    source:
      "https://www.fashionstreet-berlin.de/yoonaverse-4-ein-disruptives-event-der-berliner-modewoche/301760/",
    imageCredit: "Yoonaverse / PR via Fashionstreet Berlin",
  },
  {
    slug: "berlin-is-where-ideas-take-shape",
    title: "Berlin is where ideas take shape.",
    category: "In the press",
    publication: "Der Tagesspiegel",
    date: "From the archive",
    image: "/images/press/berlin.jpg",
    imagePosition: "50% 12%",
    imageAlt:
      "Anna Franziska Michel’s portrait featured in Tagesspiegel’s Berlin AI coverage",
    excerpt:
      "Research, design and a city’s startup community come together in Yoona’s founding story.",
    paragraphs: [
      "A Tagesspiegel partner feature on Berlin’s AI ecosystem highlights the connections that help research become a business. Yoona appears as an example of a company linking design expertise with computer science.",
      "The feature traces the company’s foundations to collaboration at HTW Berlin and identifies Yoona as a graduate of the K.I.E.Z. accelerator. It describes a B2B platform applying AI to fashion design with the aim of using time and materials more sustainably.",
      "For Anna Franziska Michel, the ambition described in the feature extends beyond clothing to other areas of product design. Berlin’s research institutions and entrepreneurial networks provide the setting for that vision.",
    ],
    source: "https://cmk.tagesspiegel.de/cms/articles/16315/mtssource/16314",
    imageCredit: "Yoona / Tagesspiegel partner feature",
  },
  {
    slug: "more-room-for-the-creative-part",
    title: "More room for the creative part.",
    category: "In the press",
    publication: "Innovation Origins",
    date: "July 20, 2022",
    image: "/images/press/design.jpg",
    imageAlt:
      "Fashion design imagery accompanying Innovation Origins’ profile of Yoona",
    excerpt:
      "How a designer’s experience led to a different approach to digital product development.",
    paragraphs: [
      "In its 2022 profile, Innovation Origins explores the question that helped inspire Yoona: how can product development keep up with fashion without consuming so much time and material? Anna Franziska Michel’s own design experience provided the starting point.",
      "The interview describes research into neural networks at HTW Berlin and an approach using company data, mood boards and technical drawings to support digital design. It also examines how digital models could reduce reliance on physical samples.",
      "Alongside the technology, Michel discusses building a team that understands both engineering and design. The profile offers a view of the company’s early ambitions and the collaboration needed to bring them to life.",
    ],
    source:
      "https://ioplus.nl/archive/en/digitized-design-process-accelerates-response-to-fashion-trends/",
    imageCredit: "Pixabay / Mary Black, via Innovation Origins",
  },
];

export const articles: JournalArticle[] = [
  ...featuredArticles,
  ...archiveArticles,
];

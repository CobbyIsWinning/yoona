import type { Metadata } from "next";
import { Audience } from "../components/landing";
import { PageCallToAction, PageIntro } from "../components/page-sections";
import { pageWidth, sectionHeading, sectionTitle } from "../components/styles";

export const metadata: Metadata = {
  title: "For your team — yoona",
  description:
    "Discover how Yoona supports design, merchandising and brand teams with connected creative processes and product knowledge.",
};
const connections = [
  {
    title: "Bring your perspective.",
    description:
      "Start with the knowledge your team already has: ideas, products, creative direction and business context.",
  },
  {
    title: "Work from shared context.",
    description:
      "Connect creative exploration with the information behind product and assortment decisions.",
  },
  {
    title: "Move the work forward.",
    description:
      "Carry the thinking behind a product into the next conversation, decision and handoff.",
  },
];
export default function TeamsPage() {
  return (
    <main id="main">
      <PageIntro
        label="For your team"
        title={
          <>
            Different perspectives.
            <br />
            One shared <em>possibility.</em>
          </>
        }
        description="Give creative, product and brand teams the context to move forward together, with room for each team’s expertise."
      />
      <section
        className={`${pageWidth} py-20 tablet:py-14 phone:py-12`}
        aria-labelledby="teams-heading"
      >
        <div data-motion="reveal" className={`${sectionHeading} mb-10`}>
          <div>
            <p className="mb-4 text-xs tracking-[0.16em] text-[#788060]">
              YOUR EXPERTISE, AMPLIFIED
            </p>
            <h2 id="teams-heading" className={sectionTitle}>
              For the people
              <br />
              behind <em>the possibilities.</em>
            </h2>
          </div>
          <p className="max-w-90 text-base leading-7 text-copy">
            Choose your team to explore the perspective that matters to your
            work.
          </p>
        </div>
        <Audience />
      </section>
      <section
        className="border-y border-line bg-surface"
        aria-labelledby="connected-teams-heading"
      >
        <div className={`${pageWidth} py-18 tablet:py-14 phone:py-12`}>
          <h2
            id="connected-teams-heading"
            className="mb-10 text-[clamp(32px,3.5vw,46px)] leading-tight tracking-[-1.5px]"
          >
            One conversation.
            <br />
            <em>More ways forward.</em>
          </h2>
          <div
            data-motion="stagger"
            className="grid grid-cols-3 gap-8 phone:grid-cols-1"
          >
            {connections.map((item) => (
              <article
                key={item.title}
                className="rounded-3xl border border-line bg-white p-7"
              >
                <h3 className="text-2xl leading-tight tracking-[-0.7px]">
                  {item.title}
                </h3>
                <p className="mt-4 text-base leading-7 text-copy">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <PageCallToAction />
    </main>
  );
}

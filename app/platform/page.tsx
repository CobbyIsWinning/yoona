import type { Metadata } from "next";
import { PopularAgents, Workflow } from "../components/landing";
import { PageCallToAction, PageIntro } from "../components/page-sections";
import { pageWidth, sectionHeading, sectionTitle } from "../components/styles";

export const metadata: Metadata = {
  title: "The platform — yoona",
  description:
    "Explore how Yoona connects product knowledge, business data and creative workflows, with AI agents for research, sales confidence and product refinement.",
};

export default function PlatformPage() {
  return (
    <main id="main">
      <PageIntro
        label="The platform"
        title={
          <>
            From first idea.
            <br />
            To your next <em>advantage.</em>
          </>
        }
        description="Your product knowledge, business data and creative processes, connected through one intelligence layer."
      >
        <ul
          className="flex flex-wrap gap-3 text-sm text-[#627044]"
          aria-label="Platform workflow"
        >
          <li className="rounded-full border border-[#d6dfc3] px-4 py-2">
            Build with context
          </li>
          <li className="rounded-full border border-[#d6dfc3] px-4 py-2">
            Decide with confidence
          </li>
          <li className="rounded-full border border-[#d6dfc3] px-4 py-2">
            Handoff with clarity
          </li>
        </ul>
      </PageIntro>
      <section
        className={`${pageWidth} py-20 tablet:py-14 phone:py-12`}
        aria-labelledby="workflow-heading"
      >
        <div data-motion="reveal" className={`${sectionHeading} mb-10`}>
          <div>
            <p className="mb-4 text-xs tracking-[0.16em] text-[#788060]">
              A MORE CONNECTED WORKFLOW
            </p>
            <h2 id="workflow-heading" className={sectionTitle}>
              From what if.
              <br />
              To <em>what’s next.</em>
            </h2>
          </div>
          <p className="max-w-90 text-base leading-7 text-copy">
            Explore the Build, Decide and Handoff previews to see how creativity
            and decision-making can connect.
          </p>
        </div>
        <Workflow />
        <PopularAgents />
      </section>
      <PageCallToAction />
    </main>
  );
}

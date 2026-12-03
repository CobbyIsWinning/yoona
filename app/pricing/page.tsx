import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "../components/icons";
import { pageWidth } from "../components/styles";
import { pricingWorkflow } from "./plans";
import { PricingCards } from "./pricing-cards";

export const metadata: Metadata = {
  title: "Pricing — yoona",
  description:
    "Explore Yoona’s Basic, Basic+, Premium and Enterprise plans for creative workflows, design tools and connected teams.",
};

export default function PricingPage() {
  return (
    <main id="main" className="bg-[#f7f7f8]">
      <section
        className={`${pageWidth} pt-20 pb-22 tablet:pt-14 tablet:pb-16 phone:pt-12 phone:pb-12`}
        aria-labelledby="pricing-heading"
      >
        <div className="mx-auto max-w-170 text-center">
          <p className="mb-5 text-xs tracking-[0.18em] text-[#81738f]">
            MAKE ROOM FOR WHAT’S NEXT
          </p>
          <h1
            id="pricing-heading"
            className="text-[clamp(42px,4.8vw,68px)] leading-[1.1] font-normal tracking-[-2.6px] phone:tracking-[-1.8px]"
          >
            Pricing <em>plans.</em>
          </h1>
          <p className="mt-5 text-base leading-7 text-copy">
            Choose the right plan for your creative workflow.
          </p>
        </div>
        <PricingCards />
        <p className="mt-7 text-center text-xs leading-6 text-[#777a72]">
          Prices in EUR. Yearly amounts are annual totals.{" "}
          <a
            href="https://www.yoona.ai/pricing"
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-4 hover:text-[#242424]"
          >
            View the published plan details.
          </a>
        </p>
      </section>
      <section
        className="border-t border-line bg-white"
        aria-labelledby="pricing-workflow-heading"
      >
        <div className={`${pageWidth} py-20 tablet:py-14 phone:py-12`}>
          <h2
            id="pricing-workflow-heading"
            className="text-[clamp(32px,3.4vw,46px)] leading-[1.15] font-normal tracking-[-1.5px]"
          >
            How it <em>works.</em>
          </h2>
          <div
            data-motion="stagger"
            className="mt-10 grid grid-cols-3 gap-5 tablet:grid-cols-2 phone:grid-cols-1"
          >
            {pricingWorkflow.map((item) => (
              <div
                key={item.title}
                className="rounded-3xl border border-[#e7e1ee] bg-[#faf8fc] p-7"
              >
                <Icon name="check" className="mb-5 size-5 text-selection" />
                <h3 className="text-lg font-medium tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-3 text-base leading-7 text-copy">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section
        className="border-t border-[#e2dce9] bg-[#eeeaf5]"
        aria-labelledby="pricing-help-heading"
      >
        <div
          data-motion="stagger"
          className={`${pageWidth} flex items-center justify-between gap-10 py-16 tablet:py-12 phone:flex-col phone:items-start`}
        >
          <div>
            <p className="mb-4 text-xs tracking-[0.15em] text-[#80708e]">
              LET’S FIND YOUR FIT
            </p>
            <h2
              id="pricing-help-heading"
              className="text-[clamp(32px,3.4vw,46px)] leading-[1.15] font-normal tracking-[-1.5px]"
            >
              Not sure where <em>to start?</em>
            </h2>
            <p className="mt-4 max-w-125 text-base leading-7 text-[#6a6074]">
              See how Yoona can support your design and collection development.
              Schedule a demo with the team.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href="https://www.yoona.ai/get-a-demo-yoona"
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-[#43344f] px-6 py-3.5 text-sm text-white transition-colors hover:bg-[#645072]"
            >
              Request a demo
            </a>
            <Link
              href="/platform"
              className="text-sm text-[#655174] underline underline-offset-5 hover:text-[#242424]"
            >
              Explore the platform
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

"use client";

import { useState } from "react";
import { Icon } from "../components/icons";
import { pricingPlans } from "./plans";

type Billing = "monthly" | "yearly";

export function PricingCards() {
  const [billing, setBilling] = useState<Billing>("monthly");
  return (
    <>
      <p
        id="billing-label"
        className="mt-8 text-center text-sm font-medium text-selection-ink"
      >
        Choose your billing cycle
      </p>
      <div
        role="group"
        aria-labelledby="billing-label"
        aria-describedby="billing-status"
        className="mx-auto mt-3 grid w-full max-w-96 grid-cols-2 gap-2 rounded-[22px] border border-selection-line bg-selection-soft p-2"
      >
        {(["monthly", "yearly"] as const).map((period) => (
          <button
            type="button"
            key={period}
            aria-pressed={billing === period}
            aria-label={
              period === "monthly"
                ? "Monthly billing"
                : "Yearly billing — Save 10%+"
            }
            onClick={() => setBilling(period)}
            className={`flex min-h-20 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-2xl border px-4 py-3 transition-[background-color,border-color,box-shadow,transform] active:scale-[0.98] motion-reduce:transition-none phone:px-3 ${billing === period ? "border-selection bg-selection text-white shadow-[0_3px_8px_#7952b330] hover:bg-selection-ink" : "border-selection bg-[#ded0f1] text-selection-ink shadow-sm hover:bg-[#cfb9e8] hover:shadow-md"}`}
          >
            <span className="flex items-center gap-2 text-base font-medium">
              <span
                aria-hidden="true"
                className={`grid size-4 place-items-center rounded-full border-2 ${billing === period ? "border-white" : "border-selection"}`}
              >
                {billing === period && (
                  <span className="size-1.5 rounded-full bg-white" />
                )}
              </span>
              {period === "monthly" ? "Monthly" : "Yearly"}
            </span>
            <span
              className={`rounded-full px-2 py-0.5 text-xs font-medium ${period === "yearly" ? (billing === "yearly" ? "bg-white/20 text-white" : "bg-selection-soft text-selection-ink") : ""}`}
            >
              {period === "monthly" ? "Pay each month" : "Save 10%+"}
            </span>
          </button>
        ))}
      </div>
      <p
        id="billing-status"
        role="status"
        className="mt-4 text-center text-sm text-muted"
      >
        {billing === "monthly"
          ? "Billed monthly. Generation allowances renew monthly."
          : "Billed yearly. Generation allowances renew monthly."}
      </p>
      <div
        data-motion="stagger"
        className="mt-8 grid grid-cols-4 items-stretch gap-5 laptop:grid-cols-2 laptop:gap-6 phone:mt-10 phone:grid-cols-1 phone:gap-7"
      >
        {pricingPlans.map((plan) => (
          <article
            key={plan.id}
            aria-labelledby={`${plan.id}-heading`}
            className={`flex min-w-0 flex-col rounded-[32px] border bg-white shadow-[0_8px_24px_#24242406] ${plan.featured ? "border-[#d7c6f4]" : "border-[#e8e8e8]"}`}
          >
            <div className="rounded-[30px] bg-white p-3 pb-4 shadow-[0_8px_18px_#2424240a]">
              <div className="mb-2 flex items-center gap-2 px-2 py-1.5">
                <span
                  aria-hidden="true"
                  className="grid size-5 shrink-0 place-items-center rounded-sm bg-[#1f2937] text-[10px] leading-none font-bold text-white"
                >
                  Y
                </span>
                <span className="text-xs leading-none font-medium text-[#1f2937]">
                  yoona.ai
                </span>
              </div>
              <div
                className={`flex min-h-46 flex-col items-start justify-between gap-10 rounded-[23px] p-5 ${plan.featured ? "bg-linear-to-br from-[#e7ddf8] via-[#dce0f4] to-[#d7eaf0]" : "bg-[#f0f0f1]"}`}
              >
                <h2
                  id={`${plan.id}-heading`}
                  className="rounded-full bg-white/80 px-3 py-1.5 text-xs font-medium tracking-wide uppercase"
                >
                  {plan.name}
                </h2>
                <div>
                  <p className="flex flex-wrap items-baseline gap-x-1.5 gap-y-1">
                    <span className="text-[44px] leading-none font-medium tracking-[-2px] laptop:text-[50px] phone:text-[46px]">
                      {plan.price ? `€${plan.price[billing]}` : "Custom"}
                    </span>
                    {plan.price && (
                      <span className="text-sm text-[#4f4f4f]">
                        / {billing === "monthly" ? "month" : "year"}
                      </span>
                    )}
                  </p>
                  {billing === "yearly" && plan.price && (
                    <p className="mt-3 text-sm leading-5 text-selection-ink">
                      Save €
                      {(
                        (Math.round(Number(plan.price.monthly) * 100) * 12 -
                          Math.round(Number(plan.price.yearly) * 100)) /
                        100
                      ).toFixed(2)}{" "}
                      per year vs monthly
                    </p>
                  )}
                </div>
              </div>
              <p className="flex min-h-42 laptop:min-h-28 items-center px-2.5 py-5 text-base leading-6 text-[#555b50]">
                {plan.description}
              </p>
              <a
                href={plan.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`${plan.action} — ${plan.name}`}
                className="flex min-h-12 items-center justify-center rounded-full bg-[#242424] px-4 py-3 text-sm text-white shadow-[inset_0_2px_3px_#ffffff20,0_3px_6px_#00000012] transition-colors hover:bg-selection"
              >
                {plan.action}
              </a>
              <p className="mt-3 min-h-5 text-center text-xs leading-5 text-muted">
                {plan.terms}
              </p>
            </div>
            <div className="px-6 pt-7 pb-9">
              <ul className="space-y-4">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm leading-6 text-[#50544b]"
                  >
                    <Icon
                      name="check"
                      className={`mt-1 size-4 ${plan.featured ? "text-[#9476c4]" : "text-[#a5ada0]"}`}
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              {plan.credits && (
                <p className="mt-6 border-t border-line pt-5 text-sm leading-6 text-muted">
                  {plan.credits}
                </p>
              )}
            </div>
          </article>
        ))}
      </div>
    </>
  );
}

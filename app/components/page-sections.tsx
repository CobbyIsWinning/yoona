import type { ReactNode } from "react";
import Link from "next/link";
import { pageWidth } from "./styles";

export function PageIntro({
  label,
  title,
  description,
  children,
}: {
  label: string;
  title: ReactNode;
  description: string;
  children?: ReactNode;
}) {
  return (
    <section
      className={`${pageWidth} border-b border-line pt-20 pb-16 tablet:pt-14 tablet:pb-12 phone:pt-11 phone:pb-10`}
    >
      <p className="mb-6 text-xs tracking-[0.18em] text-[#788060] uppercase">
        {label}
      </p>
      <div className="flex items-end justify-between gap-14 tablet:flex-col tablet:items-start tablet:gap-6">
        <h1 className="max-w-220 text-[clamp(44px,5.6vw,82px)] leading-[1.07] font-normal tracking-[-3.5px] phone:tracking-[-2px]">
          {title}
        </h1>
        <p className="max-w-95 text-base leading-8 text-copy tablet:max-w-150">
          {description}
        </p>
      </div>
      {children && <div className="mt-8">{children}</div>}
    </section>
  );
}

export function PageCallToAction({
  title = (
    <>
      Your next chapter
      <br />
      starts <em>here.</em>
    </>
  ),
}: {
  title?: ReactNode;
}) {
  return (
    <section className="border-t border-line bg-[#f0f3e8]">
      <div
        data-motion="stagger"
        className={`${pageWidth} flex items-end justify-between gap-10 py-18 tablet:py-14 phone:flex-col phone:items-start phone:py-12`}
      >
        <div>
          <p className="mb-5 text-xs tracking-[0.16em] text-[#6e7c51]">
            LET’S MAKE YOUR NEXT MOVE
          </p>
          <h2 className="text-[clamp(36px,4vw,56px)] leading-[1.12] font-normal tracking-[-2px]">
            {title}
          </h2>
          <p className="mt-5 max-w-115 text-base leading-7 text-copy">
            Explore what connected intelligence can do for your brand.
          </p>
        </div>
        <div className="flex shrink-0 flex-col items-start gap-5">
          <a
            href="https://www.yoona.ai/demo"
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-foreground px-7 py-4 text-sm text-white transition-colors hover:bg-[#414141]"
          >
            Request a demo
          </a>
          <a
            href="mailto:support@yoona.ai"
            className="text-sm text-copy underline underline-offset-5"
          >
            support@yoona.ai
          </a>
          <Link href="/press" className="text-sm text-copy hover:underline">
            Get to know Yoona in the journal
          </Link>
        </div>
      </div>
    </section>
  );
}

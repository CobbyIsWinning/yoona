"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";
import { pageWidth } from "../components/styles";

type HubSpotForm = HTMLFormElement | { 0?: HTMLFormElement };

type HubSpotWindow = Window & {
  hbspt?: {
    forms: {
      create: (options: {
        region: string;
        portalId: string;
        formId: string;
        target: string;
        onFormReady: (form: HubSpotForm) => void;
      }) => void;
    };
  };
};

const originalSignup =
  "https://www.yoona.ai/press#page-section-60225d38d33b484d97df749b";

export function Newsletter() {
  const initialized = useRef(false);
  const [status, setStatus] = useState<"loading" | "ready" | "unavailable">(
    "loading",
  );

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setStatus((current) => (current === "loading" ? "unavailable" : current));
    }, 20000);
    return () => window.clearTimeout(timer);
  }, []);

  function initializeForm() {
    if (initialized.current) return;
    const hubspot = (window as HubSpotWindow).hbspt;
    if (!hubspot) {
      setStatus("unavailable");
      return;
    }
    initialized.current = true;
    try {
      // Reuse the public form embedded at the bottom of yoona.ai/press.
      // HubSpot keeps the existing fields, consent, validation and confirmation.
      hubspot.forms.create({
        region: "eu1",
        portalId: "144128748",
        formId: "b3c565ea-8de2-42b4-a9d3-f3e7cadddbae",
        target: "#yoona-newsletter-form",
        onFormReady: (form) => {
          const element = "ownerDocument" in form ? form : form[0];
          element
            ?.querySelectorAll<HTMLElement>(
              'input:not([type="checkbox"]):not([type="radio"]):not([type="hidden"]), textarea, select, button',
            )
            .forEach((field) => {
              field.style.borderRadius = "12px";
            });
          setStatus("ready");
        },
      });
    } catch {
      initialized.current = false;
      setStatus("unavailable");
    }
  }

  return (
    <section
      id="newsletter"
      aria-labelledby="newsletter-heading"
      className="scroll-mt-8 border-t border-[#d6dfc2] bg-[#edf2e2]"
    >
      <div
        className={`${pageWidth} grid grid-cols-2 items-start gap-20 py-22 laptop:gap-12 tablet:gap-8 phone:grid-cols-1 phone:gap-8 phone:py-14`}
      >
        <div data-motion="reveal" className="max-w-125">
          <p className="mb-5 text-xs tracking-[0.18em] text-[#5b6b40]">
            A LITTLE INSPIRATION, DELIVERED
          </p>
          <h2
            id="newsletter-heading"
            className="text-[clamp(38px,4vw,58px)] leading-[1.1] font-normal tracking-[-2px]"
          >
            Stay curious.
            <br />
            <em className="text-[#637645]">Stay tuned.</em>
          </h2>
          <p className="mt-6 max-w-95 text-base leading-7 text-[#58604d]">
            Sign up for the Yoona newsletter for news and updates from the
            intersection of fashion and technology.
          </p>
        </div>
        <div className="min-w-0 rounded-3xl border border-[#dce3d0] bg-white p-8 phone:p-5">
          <h3 className="mb-5 text-xl tracking-[-0.5px]">
            Join the conversation.
          </h3>
          <div aria-busy={status === "loading"}>
            {status === "loading" && (
              <p role="status" className="mb-5 text-sm text-[#687058]">
                Loading signup form…
              </p>
            )}
            <div
              id="yoona-newsletter-form"
              className="min-h-28 [&_iframe]:max-w-full [&_iframe.hs-form-iframe]:rounded-xl"
            />
            {status === "unavailable" && (
              <p
                role="status"
                className="mt-4 text-sm leading-6 text-[#58604d]"
              >
                The signup form couldn’t load here. You can still subscribe on
                Yoona’s website.
              </p>
            )}
          </div>
          <a
            href={originalSignup}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-block text-xs leading-5 text-[#687058] underline underline-offset-4 hover:text-[#242424]"
          >
            Open the original signup form
          </a>
          <noscript>
            <p className="mt-4 text-sm">
              Please use the original signup form to subscribe.
            </p>
          </noscript>
        </div>
      </div>
      <Script
        id="yoona-newsletter-embed"
        src="https://js-eu1.hsforms.net/forms/embed/v2.js"
        strategy="lazyOnload"
        onReady={initializeForm}
        onError={() => setStatus("unavailable")}
      />
    </section>
  );
}

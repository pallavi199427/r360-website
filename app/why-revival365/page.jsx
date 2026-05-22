import Link from "next/link";
import { FamilySupportScene, FeatureIcon, IntelligenceGraphic } from "@/components/marketing-visuals";
import { PageHero } from "@/components/page-hero";
import { SectionShell } from "@/components/section-shell";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { differentiators, intelligenceLoops } from "@/content/site-content";

export const metadata = {
  title: "Why Revival365",
  description:
    "Learn how Revival365 connects CGM, food logs, wearable signals, medication context, adherence, and weekly review into one diabetes support loop."
};

export default function WhyRevival365Page() {
  return (
    <div className="page-shell">
      <SiteHeader />
      <main className="pt-8">
        <PageHero
          aside={<IntelligenceGraphic />}
          description="Revival365 connects food logs, CGM, wearable signals, medication context, adherence, and weekly review into one operating model patients can actually use."
          eyebrow="Why Revival365"
          primaryCta={{ href: "/contact", label: "Find My Plan" }}
          secondaryCta={{ href: "/plans", label: "Compare Plans" }}
          stats={[
            { value: "Closed-loop", label: "system logic" },
            { value: "Food + CGM", label: "linked insight" },
            { value: "Weekly review", label: "plan tuning" }
          ]}
          title="A metabolic intelligence platform, not just another diabetes tracker."
          variant="editorial"
        />

        <SectionShell
          eyebrow="Difference"
          id="difference"
          title="What makes the system structurally different"
          description="The product is designed to interpret patterns, explain them, and turn them into next actions."
        >
          <div className="grid gap-4">
            {differentiators.map((item) => (
              <div className="glass-panel hover-lift grid gap-4 rounded-[28px] p-6 md:grid-cols-2" key={item.other}>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
                    Typical alternative
                  </p>
                  <p className="mt-2 text-base leading-7 text-[var(--text)]">{item.other}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--emerald)]">
                    Revival365
                  </p>
                  <p className="mt-2 text-base leading-7 text-[var(--navy)]">{item.revival}</p>
                </div>
              </div>
            ))}
          </div>
        </SectionShell>

        <SectionShell
          eyebrow="System logic"
          id="logic"
          title="How the platform thinks"
          description="Revival365 behaves like a closed loop between data, interpretation, and intervention."
        >
          <div className="grid gap-6 lg:grid-cols-[0.78fr_1.22fr]">
            <div className="rounded-[32px] bg-[var(--navy)] p-8 text-white shadow-[0_24px_60px_rgba(17,28,68,0.16)]">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8db8ff]">
                System perspective
              </p>
              <h2 className="mt-4 text-4xl font-semibold leading-tight">
                The product is designed to interpret, not simply display.
              </h2>
              <p className="mt-4 text-base leading-8 text-slate-300">
                Revival365 behaves like a metabolic operating layer between what the user
                logs, what the body signals, and what the next intervention should be.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {intelligenceLoops.map((item) => (
                <div className="hover-lift rounded-[26px] border border-[var(--border)] bg-white p-5" key={item.title}>
                  <FeatureIcon name={item.icon} tone="blue" />
                  <p className="mt-4 text-lg font-semibold text-[var(--navy)]">{item.title}</p>
                  <p className="mt-2 text-sm leading-7 text-[var(--muted)]">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </SectionShell>

        <section className="px-4 py-8 md:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <FamilySupportScene />
          </div>
        </section>

        <section className="px-4 py-8 md:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl rounded-[36px] bg-[var(--navy)] px-6 py-10 text-white shadow-[0_28px_70px_rgba(17,28,68,0.18)] md:px-10">
            <h2 className="text-3xl font-semibold">See which support level fits best.</h2>
            <p className="mt-3 max-w-2xl text-base leading-8 text-slate-300">
              The logic is consistent across the platform. The depth of guidance changes by plan.
            </p>
            <Link
              className="btn btn-light mt-6"
              href="/contact"
            >
              Find My Plan
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

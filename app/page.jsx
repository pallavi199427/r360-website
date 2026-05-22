import Link from "next/link";
import { HeroLifestyleScene, IntelligenceGraphic, FeatureIcon } from "@/components/marketing-visuals";
import { PageHero } from "@/components/page-hero";
import { SectionShell } from "@/components/section-shell";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { StoreButtons } from "@/components/store-buttons";

const homePillars = [
  {
    icon: "pulse",
    title: "See your glucose clearly",
    text: "Real-time CGM patterns, spike visibility, and food-response insight."
  },
  {
    icon: "band",
    title: "Understand the full context",
    text: "Sleep, stress, movement, and recovery signals connected to glucose behavior."
  },
  {
    icon: "plan",
    title: "Get a plan that adapts",
    text: "Daily actions, food guidance, and weekly optimization based on real response."
  }
];

const homeSteps = [
  "Find your plan fit",
  "Share your data and history",
  "Get matched to the right plan"
];

const trustSignals = [
  {
    title: "Doctor-guided review",
    text: "Plans can include scheduled doctor consultations, lab review, medication context, and coach support."
  },
  {
    title: "Assessment before enrollment",
    text: "Users answer practical health and lifestyle questions before choosing a program level."
  },
  {
    title: "Built for safety",
    text: "Revival365 supports diabetes management and metabolic health improvement; it does not replace medical advice."
  },
  {
    title: "Connected data context",
    text: "CGM, biosensor, food, activity, sleep, stress, labs, and adherence are reviewed together."
  }
];

export const metadata = {
  title: "Doctor-Guided Diabetes Reversal Support",
  description:
    "Find a doctor-guided diabetes reversal support plan using CGM visibility, biosensor insights, food-response analysis, labs, and coaching."
};

export default function HomePage() {
  return (
    <div className="page-shell">
      <SiteHeader />
      <main className="pt-8">
        <PageHero
          aside={<HeroLifestyleScene />}
          description="Revival365 helps people understand glucose spikes, connect lifestyle signals, and follow a clinician-guided plan for metabolic health improvement."
          eyebrow="Doctor-guided diabetes reversal support"
          primaryCta={{ href: "/contact", label: "Find My Plan" }}
          secondaryCta={{ href: "/how-it-works", label: "See How It Works" }}
          stats={[
            { value: "CGM", label: "glucose visibility" },
            { value: "Assessment-first", label: "enrollment" },
            { value: "Doctor + coach", label: "guided review" }
          ]}
          title="Real-time metabolic intelligence for diabetes reversal support"
          variant="editorial"
        />

        <section className="px-4 pb-4 md:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-4 lg:grid-cols-[0.78fr_1.22fr]">
            <div className="rounded-[32px] bg-[var(--navy)] p-6 text-white shadow-[0_22px_60px_rgba(17,28,68,0.14)] md:p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#8db8ff]">
                Trust and safety
              </p>
              <h2 className="mt-3 text-3xl font-semibold leading-tight">
                A health program needs more than dashboards.
              </h2>
              <p className="mt-4 text-sm leading-7 text-slate-300">
                Revival365 is positioned around assessment, clinical context, and
                guided plan matching so users are not left interpreting glucose data alone.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {trustSignals.map((item) => (
                <div className="glass-panel rounded-[28px] p-6" key={item.title}>
                  <p className="text-lg font-semibold text-[var(--navy)]">{item.title}</p>
                  <p className="mt-2 text-sm leading-7 text-[var(--muted)]">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 pb-4 md:px-6 lg:px-8">
          <div className="section-wash editorial-grid mx-auto max-w-7xl rounded-[32px] px-6 py-6 md:px-8">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--blue)]">
              How you start
            </p>
            <div className="mt-4 grid gap-3 md:grid-cols-3">
              {homeSteps.map((step, index) => (
                <div className="rounded-[22px] bg-white px-4 py-4 shadow-[0_12px_30px_rgba(17,28,68,0.05)]" key={step}>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
                    {`0${index + 1}`}
                  </p>
                  <p className="mt-2 text-base font-semibold text-[var(--navy)]">{step}</p>
                </div>
              ))}
            </div>
            <div className="mt-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <p className="max-w-2xl text-sm leading-7 text-[var(--muted)]">
                Start with the plan finder, understand the workflow, or compare program
                levels. Enrollment still begins with evaluation and plan matching.
              </p>
              <StoreButtons />
            </div>
          </div>
        </section>

        <SectionShell
          description="A shorter overview of the system, with deeper product logic moved into dedicated pages."
          eyebrow="Why it matters"
          id="overview"
          title="One connected system instead of disconnected readings."
        >
          <div className="grid gap-5 md:grid-cols-3">
            {homePillars.map((item) => (
              <div className="hover-lift fade-up rounded-[28px] border border-[var(--border)] bg-white p-6" key={item.title}>
                <FeatureIcon name={item.icon} tone="blue" />
                <p className="mt-4 text-lg font-semibold text-[var(--navy)]">{item.title}</p>
                <p className="mt-2 text-sm leading-7 text-[var(--muted)]">{item.text}</p>
              </div>
            ))}
          </div>
        </SectionShell>

        <SectionShell
          description="The platform closes the loop between what the user logs, what the body does, and what the next plan adjustment should be."
          eyebrow="Platform preview"
          id="platform-preview"
          title="Signals become actions, not just charts."
        >
          <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
            <IntelligenceGraphic />
            <div className="rounded-[32px] bg-[var(--navy)] p-10 text-white shadow-[0_28px_70px_rgba(17,28,68,0.18)]">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#8db8ff]">
                What makes Revival365 different
              </p>
              <h2 className="mt-4 text-4xl font-semibold leading-tight">
                Food logs, glucose, recovery, and weekly review all in one operating loop.
              </h2>
              <p className="mt-5 text-base leading-8 text-slate-300">
                Revival365 is not a simple tracking app and not a one-time diet plan.
                It interprets metabolic patterns, explains what likely caused them, and
                turns them into next actions that patients can follow.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Link
                  className="btn btn-light"
                  href="/why-revival365"
                >
                  Explore Why Revival365
                </Link>
                <Link
                  className="btn btn-on-dark"
                  href="/contact"
                >
                  Find My Plan
                </Link>
              </div>
            </div>
          </div>
        </SectionShell>

        <section className="px-4 py-8 md:px-6 lg:px-8">
          <div className="section-wash mx-auto max-w-7xl rounded-[36px] px-6 py-10 md:px-10 md:py-12">
            <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--blue)]">
                  Next step
                </p>
                <h2 className="mt-3 max-w-3xl text-4xl font-semibold leading-tight text-[var(--navy)] md:text-5xl">
                  Start with the plan finder, then enter the right program with clarity.
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-8 text-[var(--muted)]">
                  Answer a few practical questions, review the ranked plan match, then
                  request a callback if you want guided follow-up.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
                <Link
                  className="btn btn-primary"
                  href="/contact"
                >
                  Find My Plan
                </Link>
                <Link
                  className="btn btn-secondary"
                  href="/plans"
                >
                  Review Plans
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

import Link from "next/link";
import { AssessmentGraphic, FeatureIcon } from "@/components/marketing-visuals";
import { PageHero } from "@/components/page-hero";
import { SectionShell } from "@/components/section-shell";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { journeySteps } from "@/content/site-content";

export const metadata = {
  title: "How Diabetes Support Works",
  description:
    "See how Revival365 turns assessment, CGM visibility, food logs, biosensor signals, and weekly review into a guided metabolic health program."
};

export default function HowItWorksPage() {
  return (
    <div className="page-shell">
      <SiteHeader />
      <main className="pt-8">
        <PageHero
          aside={<AssessmentGraphic />}
          description="Revival365 starts by understanding the person, not by forcing a plan. The system then connects glucose, food, body signals, and routines into one practical program."
          eyebrow="How It Works"
          primaryCta={{ href: "/contact", label: "Find My Plan" }}
          secondaryCta={{ href: "/plans", label: "Compare Plans" }}
          stats={[
            { value: "5", label: "care steps" },
            { value: "Daily", label: "guidance loop" },
            { value: "Weekly", label: "optimization cadence" }
          ]}
          title="Assessment first. Daily guidance next. Weekly optimization always."
          variant="spotlight"
        />

        <SectionShell
          eyebrow="Journey"
          id="steps"
          title="The full Revival365 care flow"
          description="Each step is designed to convert raw data into a practical remission-focused routine."
        >
          <div className="grid gap-5 lg:grid-cols-5">
            {journeySteps.map((item) => (
              <div className="glass-panel hover-lift rounded-[28px] p-6" key={item.step}>
                <FeatureIcon name={item.icon} tone="blue" />
                <p className="mt-4 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--blue)]">
                  Step {item.step}
                </p>
                <h3 className="mt-2 text-lg font-semibold text-[var(--navy)]">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-[var(--muted)]">{item.text}</p>
              </div>
            ))}
          </div>
        </SectionShell>

        <SectionShell
          eyebrow="Daily loop"
          id="loop"
          title="What happens after onboarding"
          description="The program is built around a repeatable daily and weekly loop, not a one-time recommendation."
        >
          <div className="grid gap-5 md:grid-cols-3">
            {[
              ["Food and routine tracking", "plate", "Meals, activity, hydration, sleep, and medication context feed the program."],
              ["Live metabolic response", "pulse", "CGM and wearable signals show how the body reacts to the day’s choices."],
              ["Weekly review and adjustment", "ring", "The plan is tuned based on adherence, spikes, fasting trends, and recovery signals."]
            ].map(([title, icon, text]) => (
              <div className="hover-lift rounded-[28px] border border-[var(--border)] bg-white p-6" key={title}>
                <FeatureIcon name={icon} tone="emerald" />
                <h3 className="mt-4 text-lg font-semibold text-[var(--navy)]">{title}</h3>
                <p className="mt-2 text-sm leading-7 text-[var(--muted)]">{text}</p>
              </div>
            ))}
          </div>
        </SectionShell>
      </main>
      <SiteFooter />
    </div>
  );
}

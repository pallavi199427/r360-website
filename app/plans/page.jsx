import { FeatureIcon } from "@/components/marketing-visuals";
import { PageHero } from "@/components/page-hero";
import { SectionShell } from "@/components/section-shell";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { PlanCard } from "@/components/ui/plan-card";
import { faqItems, planCards } from "@/content/site-content";

export const metadata = {
  title: "Diabetes Support Plans and Pricing",
  description:
    "Compare Revival365 Essential, Advanced, and Premium Reversal plans with CGM visibility, labs, doctor consultations, and coaching support."
};

export default function PlansPage() {
  return (
    <div className="page-shell">
      <SiteHeader />
      <main className="pt-8">
        <PageHero
          aside={
            <div className="section-wash w-full rounded-[32px] p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--blue)]">
                How plan matching works
              </p>
              <div className="mt-5 grid gap-4">
                {[
                  ["Assessment review", "search"],
                  ["Signal depth needed", "pulse"],
                  ["Guidance intensity", "ring"]
                ].map(([label, icon]) => (
                  <div className="flex items-center gap-3 rounded-[22px] bg-white p-4 shadow-[0_12px_30px_rgba(17,28,68,0.05)]" key={label}>
                    <FeatureIcon name={icon} tone="blue" />
                    <p className="text-base font-semibold text-[var(--navy)]">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          }
          description="Revival365 recommends the right plan after reviewing goals, health context, and available data. The plans are designed for different levels of monitoring and guidance."
          eyebrow="Plans"
          primaryCta={{ href: "/contact", label: "Find My Plan" }}
          secondaryCta={{ href: "/how-it-works", label: "See Workflow" }}
          stats={[
            { value: "3", label: "program levels" },
            { value: "Assessment-first", label: "plan matching" },
            { value: "Flexible", label: "guidance depth" }
          ]}
          title="Choose a 3-month plan built around CGM windows, labs, and guided support."
          variant="centered"
        />

        <SectionShell
          className="!py-6"
          eyebrow="Program levels"
          id="levels"
          title="Three ways to enter the Revival365 system"
          description="Each plan includes the app, one reusable biosensor band, selected CGM coverage, doctor consultations, and lab review. What changes is the depth of tracking and support."
        >
          <div className="grid gap-4 lg:grid-cols-3">
            {planCards.map((plan, index) => (
              <PlanCard featured={index === 2} key={plan.name} plan={plan} />
            ))}
          </div>
        </SectionShell>

        <SectionShell
          eyebrow="FAQ"
          id="faq"
          title="Common plan questions"
          description="The public site should answer the basic commercial questions without forcing users through a long homepage."
        >
          <div className="grid gap-4">
            {faqItems.map((item) => (
              <div className="glass-panel hover-lift rounded-[28px] p-6" key={item.q}>
                <h3 className="text-lg font-semibold text-[var(--navy)]">{item.q}</h3>
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{item.a}</p>
              </div>
            ))}
          </div>
        </SectionShell>
      </main>
      <SiteFooter />
    </div>
  );
}

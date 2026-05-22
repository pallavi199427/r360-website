import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { StoreButtons } from "@/components/store-buttons";

const summaryItems = [
  "Answer a short plan-fit quiz",
  "Compare Essential, Advanced, and Premium Reversal recommendations",
  "See why each plan is ranked for your situation",
  "Request a callback only if you want follow-up"
];

export const metadata = {
  title: "Find My Diabetes Support Plan",
  description:
    "Use the Revival365 plan finder to compare diabetes reversal support plans and request guided follow-up."
};

export default function ContactPage() {
  return (
    <div className="page-shell">
      <SiteHeader />
      <main className="px-4 pb-14 pt-12 md:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.92fr_1.08fr]">
          <section className="hero-glow rounded-[36px] border border-white/70 px-6 py-8 md:px-8 md:py-10">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--blue)]">
              Plan finder
            </p>
            <h1 className="mt-4 text-4xl font-semibold leading-tight text-[var(--navy)] md:text-5xl">
              Find the Revival365 plan that fits your starting point.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-[var(--muted)]">
              Answer a few practical questions about diabetes status, available data,
              food response, lifestyle signals, and support needs. Revival365 will show
              a ranked plan recommendation before you decide whether to request a callback.
            </p>

            <div className="mt-8 rounded-[30px] bg-white/75 p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
                What to expect
              </p>
              <ul className="mt-4 space-y-3 text-sm text-[var(--text)]">
                {summaryItems.map((item) => (
                  <li className="flex items-start gap-3" key={item}>
                    <span className="mt-1 h-2.5 w-2.5 rounded-full bg-[var(--emerald)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 rounded-[30px] bg-[var(--navy)] p-6 text-white">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#8db8ff]">
                Prefer to explore first?
              </p>
              <p className="mt-3 text-base leading-8 text-slate-200">
                Review the full workflow, plans, and product logic before you take
                the quiz.
              </p>
              <Link
                className="btn btn-light mt-5"
                href="/plans"
              >
                Compare Plans
              </Link>
            </div>

            <div className="mt-6 rounded-[30px] border border-[var(--border)] bg-white/80 p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--blue)]">
                Download the app
              </p>
              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                If your app listings are live, users can install Revival365 directly
                from here while they evaluate the program. Enrollment still begins with
                an assessment and plan match.
              </p>
              <StoreButtons className="mt-5" />
            </div>
          </section>

          <section>
            <ContactForm />
          </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

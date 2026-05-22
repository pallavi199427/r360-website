import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const sections = [
  {
    title: "Program purpose",
    text: "Revival365 provides diabetes management support, metabolic health tracking, plan guidance, CGM and biosensor interpretation, food-log analysis, and progress tracking. It is not an emergency medical service."
  },
  {
    title: "Medical disclaimer",
    text: "Revival365 does not replace medical advice, diagnosis, or treatment. Medication changes should only be made under supervision of a qualified doctor. Users should seek emergency care for urgent symptoms."
  },
  {
    title: "Plan recommendations",
    text: "Quiz results and plan matches are guidance tools. Final program suitability may depend on health history, doctor review, CGM availability, lab reports, and user goals."
  },
  {
    title: "Devices and labs",
    text: "CGM sensors, biosensor bands, lab tests, and consultations are subject to availability, correct usage, and applicable provider terms. CGM readings and wearable signals may vary and should be interpreted with proper context."
  },
  {
    title: "User responsibilities",
    text: "Users are responsible for providing accurate information, following doctor guidance, using devices as instructed, and not making independent medication changes based only on app insights."
  },
  {
    title: "Pricing and duration",
    text: "Programs start with a 3-month minimum. Pricing, CGM quantity, lab depth, consultations, and support levels may vary by plan, location, and availability."
  }
];

export default function TermsPage() {
  return (
    <div className="page-shell">
      <SiteHeader />
      <main className="px-4 pb-14 pt-12 md:px-6 lg:px-8">
        <section className="hero-glow mx-auto max-w-5xl rounded-[36px] border border-white/70 px-6 py-10 md:px-10">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--blue)]">
            Terms and Conditions
          </p>
          <h1 className="mt-4 text-4xl font-semibold leading-tight text-[var(--navy)] md:text-5xl">
            Terms for using Revival365 programs and digital services.
          </h1>
          <p className="mt-5 text-base leading-8 text-[var(--muted)]">
            These terms are a practical website placeholder for Revival365 and should
            be reviewed by legal counsel before launch.
          </p>
        </section>

        <section className="mx-auto mt-8 grid max-w-5xl gap-4">
          {sections.map((section) => (
            <div className="rounded-[28px] border border-[var(--border)] bg-white p-6" key={section.title}>
              <h2 className="text-xl font-semibold text-[var(--navy)]">{section.title}</h2>
              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{section.text}</p>
            </div>
          ))}
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

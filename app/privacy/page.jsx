import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const sections = [
  {
    title: "Information we may collect",
    text: "Revival365 may collect profile details, contact information, diabetes status, lifestyle inputs, food logs, activity details, CGM readings, biosensor signals, lab report information, medication context, and quiz responses when users choose to share them."
  },
  {
    title: "How information is used",
    text: "Information is used to provide plan recommendations, personalize metabolic insights, support coaching or doctor review, improve product experience, and help users track progress toward metabolic health goals."
  },
  {
    title: "Health data and consent",
    text: "Health information should be shared only by the user or with appropriate permission. Users can choose what information to provide. Plan recommendations are guidance only and do not replace medical advice."
  },
  {
    title: "Data sharing",
    text: "Revival365 does not sell personal health data. Information may be shared with authorized care team members, service providers, or partners only when needed to operate the program, support users, or comply with applicable law."
  },
  {
    title: "Security",
    text: "Revival365 aims to use reasonable administrative, technical, and operational safeguards to protect user information. No digital service can guarantee absolute security."
  },
  {
    title: "User choices",
    text: "Users may request correction, access, or deletion of their information where applicable. Some information may be retained when required for legal, operational, or compliance reasons."
  }
];

export default function PrivacyPage() {
  return (
    <div className="page-shell">
      <SiteHeader />
      <main className="px-4 pb-14 pt-12 md:px-6 lg:px-8">
        <section className="hero-glow mx-auto max-w-5xl rounded-[36px] border border-white/70 px-6 py-10 md:px-10">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--blue)]">
            Privacy Policy
          </p>
          <h1 className="mt-4 text-4xl font-semibold leading-tight text-[var(--navy)] md:text-5xl">
            How Revival365 handles personal and health information.
          </h1>
          <p className="mt-5 text-base leading-8 text-[var(--muted)]">
            This policy explains the types of information Revival365 may collect and
            how it may be used to support diabetes management and metabolic health
            improvement. This is a website placeholder and should be reviewed by legal
            counsel before launch.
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

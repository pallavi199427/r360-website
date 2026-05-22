import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="px-4 pb-10 pt-4 md:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 rounded-[32px] bg-[var(--navy)] px-6 py-10 text-white md:grid-cols-[1.2fr_0.8fr] md:px-10">
        <div className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#8db8ff]">
            Revival365
          </p>
          <h2 className="max-w-xl text-3xl font-semibold leading-tight">
            Diabetes reversal support with real-time metabolic intelligence.
          </h2>
          <p className="max-w-2xl text-sm leading-7 text-slate-300">
            Revival365 supports diabetes management and metabolic health improvement.
            Plans start at 3 months and may include CGM sensors, a reusable biosensor
            band, lab review, and doctor consultations. It does not replace medical advice.
          </p>
        </div>
        <div className="grid gap-6 text-sm text-slate-300 sm:grid-cols-3">
          <div className="flex flex-col gap-2">
            <p className="font-semibold text-white">Explore</p>
            <Link href="/how-it-works">How It Works</Link>
            <Link href="/why-revival365">Why Revival365</Link>
            <Link href="/plans">Plans</Link>
            <Link href="/contact">Contact</Link>
          </div>
          <div className="flex flex-col gap-2">
            <p className="font-semibold text-white">Contact</p>
            <Link href="/contact">Find My Plan</Link>
            <p>support@revival365.health</p>
            <p>Metabolic care for everyday life</p>
          </div>
          <div className="flex flex-col gap-2">
            <p className="font-semibold text-white">Legal</p>
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms and Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

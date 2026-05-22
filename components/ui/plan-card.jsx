import { ButtonLink } from "@/components/ui/button";
import { Badge, Card } from "@/components/ui/card";

export function PlanCard({ plan, featured = false }) {
  return (
    <Card className="hover-lift" tone={featured ? "dark" : "default"}>
      <p className={`text-xs font-semibold uppercase tracking-[0.2em] ${featured ? "text-[#8db8ff]" : "text-[var(--blue)]"}`}>
        {plan.name}
      </p>
      <h2 className="mt-2 text-xl font-semibold">{plan.name} Plan</h2>
      <p className={`mt-3 text-2xl font-semibold ${featured ? "text-white" : "text-[var(--navy)]"}`}>
        {plan.price}
      </p>
      <p className={`mt-1 text-sm ${featured ? "text-slate-300" : "text-[var(--muted)]"}`}>
        {plan.duration}
      </p>
      <p className={`mt-3 text-sm leading-6 ${featured ? "text-slate-300" : "text-[var(--muted)]"}`}>
        {plan.who}
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        {plan.highlights.map((item) => (
          <Badge key={item} tone={featured ? "dark" : "light"}>
            {item}
          </Badge>
        ))}
      </div>
      <div className={`mt-4 grid gap-2 rounded-[18px] p-3 text-sm ${featured ? "bg-white/10 text-slate-200" : "bg-[var(--blue-soft)] text-[var(--navy)]"}`}>
        {[plan.cgm, plan.labs, plan.consultations].map((item) => (
          <div className="flex items-start gap-2" key={item}>
            <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${featured ? "bg-[var(--emerald)]" : "bg-[var(--blue)]"}`} />
            <span>{item}</span>
          </div>
        ))}
      </div>
      <ButtonLink className="mt-5 w-full" href="/contact" variant={featured ? "light" : "primary"}>
        Find My Plan
      </ButtonLink>
    </Card>
  );
}

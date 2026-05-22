const styles = {
  default: "border-[var(--border)] bg-white text-[var(--text)]",
  dark: "border-transparent bg-[linear-gradient(160deg,#0f2142,#15396f)] text-white shadow-[0_25px_80px_rgba(17,28,68,0.22)]",
  soft: "border-[var(--border)] bg-white/80 text-[var(--text)]"
};

export function Card({ children, className = "", tone = "default" }) {
  return (
    <div className={`rounded-[24px] border p-5 ${styles[tone] || styles.default} ${className}`}>
      {children}
    </div>
  );
}

export function Badge({ children, className = "", tone = "light" }) {
  const toneClass =
    tone === "dark"
      ? "bg-white/10 text-slate-100"
      : tone === "blue"
        ? "bg-[var(--blue-soft)] text-[var(--blue)]"
        : "bg-white text-[var(--navy)]";

  return (
    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${toneClass} ${className}`}>
      {children}
    </span>
  );
}

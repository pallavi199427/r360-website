const fieldClass =
  "w-full rounded-2xl border border-[var(--border)] bg-white px-4 py-3 text-[var(--text)] outline-none transition focus:border-[var(--blue)]";

export function FormField({ label, className = "", children }) {
  return (
    <label className={`space-y-2 text-sm font-medium text-[var(--navy)] ${className}`}>
      {label}
      {children}
    </label>
  );
}

export function TextInput(props) {
  return <input className={fieldClass} {...props} />;
}

export function TextArea(props) {
  return <textarea className={`${fieldClass} min-h-28`} {...props} />;
}

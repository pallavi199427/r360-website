import Link from "next/link";

const STORE_LINKS = {
  appStore: "https://apps.apple.com/",
  playStore: "https://play.google.com/store"
};

function StoreGlyph({ label }) {
  if (label === "App Store") {
    return (
      <svg aria-hidden="true" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M15.2 3.6c0 1-.4 1.9-1 2.5-.7.7-1.7 1.1-2.7 1-.1-.9.3-1.8.9-2.4.7-.7 1.8-1.2 2.8-1.1ZM18.7 17.5c-.4.9-.8 1.6-1.3 2.3-.7 1-1.6 2.3-2.8 2.3-1.1 0-1.4-.7-2.9-.7-1.5 0-1.9.7-3 .7-1.2 0-2-1.2-2.8-2.2-1.6-2.2-2.8-6.2-1.2-8.9.8-1.3 2.1-2.2 3.6-2.2 1.1 0 2.2.8 2.9.8.7 0 2-.9 3.4-.8.6 0 2.3.2 3.4 1.8-2.9 1.6-2.4 5.7.7 6.9Z" />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
      <path d="M4.8 3.8 17.9 11 7.2 16.9c-.5.3-1 .4-1.5.6l6.6-5.5L5.7 6.3c.1-.9.4-1.8 1.2-2.5.4-.1 1.2-.1 1.9 0Zm13.9 8.2 2 1.1c.8.4.8 1.5 0 2l-2.9 1.6-4.2-4.1 5.1-.6Zm-13 6.7L16.4 13l4.3 4.2-13 7.1c-.7.4-1.4.4-1.9.2-.1-.2-.1-.4-.1-.6v-5.4Zm0-13.4v5l4.8 4.7-4.8 4V5.9c0-.2 0-.4.1-.6Z" />
    </svg>
  );
}

function StoreButton({ href, label, subtitle }) {
  return (
    <Link
      className="flex min-w-[200px] items-center gap-3 rounded-[20px] border border-[rgba(15,23,42,0.08)] bg-[var(--navy)] px-4 py-3 text-left text-white shadow-[0_16px_40px_rgba(17,28,68,0.12)] transition hover:-translate-y-0.5 hover:bg-[#17315f]"
      href={href}
      rel="noreferrer"
      style={{ color: "#ffffff" }}
      target="_blank"
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-white">
        <StoreGlyph label={label} />
      </div>
      <div>
        <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-slate-300">
          Download on the
        </p>
        <p className="text-sm font-semibold text-white">
          {label}
        </p>
        <p className="text-xs text-slate-300">{subtitle}</p>
      </div>
    </Link>
  );
}

export function StoreButtons({ className = "" }) {
  return (
    <div className={`flex flex-col gap-3 sm:flex-row ${className}`}>
      <StoreButton
        href={STORE_LINKS.appStore}
        label="App Store"
        subtitle="iPhone app"
      />
      <StoreButton
        href={STORE_LINKS.playStore}
        label="Google Play"
        subtitle="Android app"
      />
    </div>
  );
}

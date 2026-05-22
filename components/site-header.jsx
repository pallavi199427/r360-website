"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/why-revival365", label: "Why Revival365" },
  { href: "/plans", label: "Plans" },
  { href: "/contact", label: "Find My Plan" }
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    navItems.forEach((item) => {
      if (item.href !== pathname) {
        router.prefetch(item.href);
      }
    });
    router.prefetch("/plans");
    router.prefetch("/contact");
  }, [pathname, router]);

  return (
    <header className="site-header sticky top-0 z-50 px-4 pb-3 pt-4 md:px-6 lg:px-8">
      <div className="header-shell mx-auto flex max-w-7xl items-center justify-between rounded-[24px] px-4 py-3 md:px-5">
        <Link className="flex items-center gap-3" href="/">
          <div className="flex h-11 w-11 items-center justify-center rounded-[18px] bg-[var(--navy)] text-sm font-semibold tracking-[0.22em] text-white shadow-[0_12px_30px_rgba(16,33,66,0.18)]">
            R365
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold uppercase tracking-[0.26em] text-[var(--blue)]">
              Revival365
            </p>
            <p className="max-w-[280px] text-xs leading-5 text-[var(--muted)]">
              Metabolic intelligence for remission-focused care
            </p>
          </div>
        </Link>

        <nav className="hidden items-center rounded-full border border-[rgba(15,23,42,0.06)] bg-white/88 p-1 lg:flex">
          {navItems.map((item) => (
            <Link
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                pathname === item.href
                  ? "bg-[var(--navy)] text-white shadow-[0_12px_28px_rgba(16,33,66,0.18)]"
                  : "text-[var(--muted)] hover:bg-[rgba(44,126,248,0.06)] hover:text-[var(--navy)]"
              }`}
              href={item.href}
              key={item.label}
              style={pathname === item.href ? { color: "#ffffff" } : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            className="btn btn-secondary min-h-0 px-5 py-2.5"
            href="/plans"
          >
            Compare Plans
          </Link>
          <Link
            className="btn btn-primary min-h-0 px-5 py-2.5"
            href="/contact"
          >
            Find My Plan
          </Link>
        </div>

        <button
          aria-controls="mobile-navigation"
          aria-expanded={open}
          aria-label="Toggle navigation"
          className="inline-flex h-11 w-11 items-center justify-center rounded-[18px] border border-[var(--border)] bg-white lg:hidden"
          onClick={() => setOpen((current) => !current)}
          type="button"
        >
          <span className="flex flex-col gap-1">
            <span className="h-0.5 w-5 bg-[var(--navy)]" />
            <span className="h-0.5 w-5 bg-[var(--navy)]" />
            <span className="h-0.5 w-5 bg-[var(--navy)]" />
          </span>
        </button>
      </div>

      {open ? (
        <div className="header-shell mx-auto mt-3 max-w-7xl rounded-[24px] px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-3" id="mobile-navigation">
            {navItems.map((item) => (
              <Link
                className={`rounded-2xl px-3 py-2 text-sm font-medium transition ${
                  pathname === item.href
                    ? "bg-[var(--navy)] text-white shadow-[0_10px_24px_rgba(17,28,68,0.08)]"
                    : "text-[var(--text)] hover:bg-white hover:text-[var(--blue)]"
                }`}
                href={item.href}
                key={item.label}
                onClick={() => setOpen(false)}
                style={pathname === item.href ? { color: "#ffffff" } : undefined}
              >
                {item.label}
              </Link>
            ))}
            <Link
              className="btn btn-secondary w-full"
              href="/plans"
              onClick={() => setOpen(false)}
            >
              Compare Plans
            </Link>
            <Link
              className="btn btn-primary mt-2 w-full"
              href="/contact"
              onClick={() => setOpen(false)}
            >
              Find My Plan
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

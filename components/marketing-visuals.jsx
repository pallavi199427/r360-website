import Image from "next/image";

const iconPaths = {
  pulse: "M4 12h3.4l2.1-4.4 3 8.8 2.8-6.4H20",
  band: "M8 4h8a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3Zm2 4h4m-4 8h4",
  spark: "m12 3 1.8 4.7L19 9.5l-4.2 2.2L13 17l-1.8-5.3L7 9.5l5.2-1.8L12 3Z",
  plan: "M7 5h10m-10 5h10m-10 5h6",
  search: "m11 18-4-4m1-4a5 5 0 1 0 0-.01",
  fork: "M7 4v6m0 0a2 2 0 1 0 0 4v6m0-10h10m0 0v4m0-4a2 2 0 1 1 0-4",
  moon: "M15 4.5a7.5 7.5 0 1 0 4.5 13A8.5 8.5 0 0 1 15 4.5Z",
  shoe: "M4 15c3.8 0 5.6-1.1 8-4l2 1.3c1.5 1 3.2 1.7 6 1.7V18H4v-3Z",
  check: "m5 12 4 4 10-10",
  plate: "M12 6a6 6 0 1 0 0 12 6 6 0 0 0 0-12Zm0 0v12m-6-6h12",
  pills: "M8 7a3 3 0 0 1 4.2 0l4.6 4.6a3 3 0 0 1-4.2 4.2L8 11.2A3 3 0 0 1 8 7Zm5 0-6 6",
  bell: "M6 15h12l-1-1.5V10a5 5 0 1 0-10 0v3.5L6 15Zm4 3h4",
  chart: "M5 18V9m7 9V5m7 13v-7",
  ring: "M12 4a8 8 0 1 0 8 8",
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 14 0",
  shield: "M12 3 5 6v5c0 4.5 3 7.8 7 10 4-2.2 7-5.5 7-10V6l-7-3Z",
  phone: "M8 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm3 14h2",
  flag: "M6 4v16m0-12h8l-1.5 3L14 14H6",
  target: "M12 12m-8 0a8 8 0 1 0 16 0a8 8 0 1 0-16 0M12 12m-4 0a4 4 0 1 0 8 0a4 4 0 1 0-8 0",
  brain: "M9 5a3 3 0 0 0-2.6 4.5A3.5 3.5 0 0 0 8 16h1m6-11a3 3 0 0 1 2.6 4.5A3.5 3.5 0 0 1 16 16h-1M9 9.5V19m6-9.5V19M9 12h6",
  water: "M12 4s5 5.5 5 9a5 5 0 1 1-10 0c0-3.5 5-9 5-9Z"
};

const appScreens = {
  today: "/images/revival365/today.jpeg",
  protocol: "/images/revival365/protocol.jpeg",
  reports: "/images/revival365/reports.jpeg"
};

const screenCards = [
  {
    key: "today",
    src: appScreens.today,
    alt: "Revival365 today dashboard screen",
    label: "Daily care",
    note: "Next action stays visible"
  },
  {
    key: "protocol",
    src: appScreens.protocol,
    alt: "Revival365 protocol screen",
    label: "Protocol progress",
    note: "Phase tracking and milestones"
  },
  {
    key: "reports",
    src: appScreens.reports,
    alt: "Revival365 reports screen",
    label: "Clinical reports",
    note: "Readable health report review"
  }
];

export function FeatureIcon({ name, className = "", tone = "blue" }) {
  const toneMap = {
    blue: "bg-[var(--blue-soft)] text-[var(--blue)]",
    emerald: "bg-[var(--emerald-soft)] text-[var(--emerald)]",
    navy: "bg-[var(--navy)] text-white",
    amber: "bg-[#fff1d8] text-[#9b6716]"
  };

  return (
    <span
      className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${toneMap[tone]} ${className}`}
    >
      <svg
        aria-hidden="true"
        className="h-6 w-6"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
        viewBox="0 0 24 24"
      >
        <path d={iconPaths[name] || iconPaths.spark} />
      </svg>
    </span>
  );
}

function DeviceFrame({ alt, src, className = "", priority = false, shadow = true }) {
  return (
    <div
      className={`overflow-hidden rounded-[32px] border border-white/80 bg-[#dfeaf7] p-2 ${shadow ? "shadow-[0_30px_90px_rgba(16,33,66,0.18)]" : ""} ${className}`}
    >
      <div className="overflow-hidden rounded-[26px] bg-white">
        <Image
          alt={alt}
          className="h-auto w-full object-cover object-top"
          height={1600}
          priority={priority}
          src={src}
          width={738}
        />
      </div>
    </div>
  );
}

function ScreenRail({ className = "", priorityFirst = false }) {
  const railScreens = [...screenCards, ...screenCards];

  return (
    <div className={`relative overflow-hidden rounded-[30px] border border-white/70 bg-[linear-gradient(180deg,#f7fbff,#eaf2ff)] p-3 ${className}`}>
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-[linear-gradient(90deg,#eef5ff,rgba(238,245,255,0))]" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-[linear-gradient(270deg,#eef5ff,rgba(238,245,255,0))]" />
      <div className="screen-marquee flex w-max gap-4">
        {railScreens.map((screen, index) => (
          <div className="w-[160px] shrink-0 md:w-[180px]" key={`${screen.key}-${index}`}>
            <DeviceFrame
              alt={screen.alt}
              priority={priorityFirst && index === 0}
              shadow={false}
              src={screen.src}
            />
            <div className="mt-2 px-1">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--blue)]">
                {screen.label}
              </p>
              <p className="mt-1 text-xs font-medium text-[var(--navy)]">{screen.note}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function InsightCard({ icon, label, value, tone = "blue", className = "" }) {
  return (
    <div className={`rounded-[22px] border border-white/60 bg-white/92 p-4 shadow-[0_16px_40px_rgba(16,33,66,0.08)] backdrop-blur ${className}`}>
      <div className="flex items-start gap-3">
        <FeatureIcon className="h-10 w-10 rounded-xl" name={icon} tone={tone} />
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
            {label}
          </p>
          <p className="mt-1 text-sm font-semibold leading-6 text-[var(--navy)]">{value}</p>
        </div>
      </div>
    </div>
  );
}

export function AssessmentGraphic() {
  return (
    <div className="relative w-full overflow-hidden rounded-[34px] bg-[linear-gradient(160deg,#f7fbff,#edf4ff)] p-5 shadow-[0_28px_80px_rgba(16,33,66,0.12)]">
      <div className="relative grid gap-5">
        <ScreenRail />
        <div className="grid gap-3 md:grid-cols-3">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--blue)]">
            Assessment snapshot
          </p>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          <InsightCard icon="user" label="Profile reviewed" tone="emerald" value="Type 2 diabetes, food timing drift, variable sleep." />
          <InsightCard icon="chart" label="Glucose pattern" value="Night rise and post-dinner instability detected." />
          <InsightCard icon="plan" label="Matched path" tone="navy" value="Advanced guidance recommended after data review." />
        </div>
      </div>
    </div>
  );
}

export function IntelligenceGraphic() {
  return (
    <div className="grid gap-4">
      <div className="rounded-[30px] bg-[linear-gradient(160deg,#ffffff,#eef5ff)] p-5 shadow-[0_22px_60px_rgba(16,33,66,0.08)]">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--blue)]">
              Platform intelligence
            </p>
            <h3 className="mt-2 text-2xl font-semibold leading-tight text-[var(--navy)]">
              Real screens. Real guidance loop.
            </h3>
          </div>
          <FeatureIcon name="spark" tone="navy" />
        </div>
        <div className="mt-5 grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
          <ScreenRail />
          <div className="grid gap-3">
            <InsightCard icon="plate" label="Food log analysis" tone="emerald" value="Meal timing and composition are linked to the spike pattern, not stored as isolated notes." />
            <InsightCard icon="pills" label="Medication context" value="Response is interpreted with medication timing so progress is not misread." />
            <InsightCard icon="ring" label="Weekly review" tone="navy" value="Adherence, fasting shifts, sleep signals, and next actions roll into one weekly optimization loop." />
          </div>
        </div>
      </div>
    </div>
  );
}

export function HeroLifestyleScene() {
  return (
    <div className="relative w-full overflow-hidden rounded-[34px] bg-[linear-gradient(155deg,#102142_0%,#173668_42%,#edf6ff_138%)] p-4 text-white shadow-[0_28px_72px_rgba(16,33,66,0.16)]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.18),transparent_24%),radial-gradient(circle_at_left_center,rgba(15,159,118,0.12),transparent_20%)]" />
      <div className="relative grid gap-4">
        <div className="max-w-[260px] rounded-[22px] bg-white/12 p-4 backdrop-blur">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#a7c8ff]">
            Remission-focused care
          </p>
          <h3 className="mt-2 text-xl font-semibold leading-tight">
            One app that explains what to do next.
          </h3>
          <p className="mt-2 text-sm leading-6 text-slate-200">
            Meals, glucose, recovery, and coaching connected in a product people can follow daily.
          </p>
        </div>
        <ScreenRail priorityFirst />
        <div className="grid gap-3 md:grid-cols-2">
          <InsightCard
            icon="fork"
            label="Meal response"
            tone="emerald"
            value="Dinner timing linked with a late spike."
          />
          <InsightCard
            icon="user"
            label="Coach guidance"
            tone="navy"
            value="Short walk recommended after the largest meal."
          />
        </div>
      </div>
    </div>
  );
}

export function FamilySupportScene() {
  return (
    <div className="relative overflow-hidden rounded-[34px] bg-[linear-gradient(165deg,#f4f9ff,#ffffff)] p-6 shadow-[0_24px_70px_rgba(16,33,66,0.08)]">
      <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-[rgba(44,126,248,0.12)] blur-3xl" />
      <div className="relative grid gap-6 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--blue)]">
            Product visibility
          </p>
          <h3 className="mt-3 text-4xl font-semibold leading-tight text-[var(--navy)]">
            Patients and families can actually see the program, not imagine it.
          </h3>
          <p className="mt-4 max-w-xl text-base leading-8 text-[var(--muted)]">
            These screens show how daily care, protocol progress, and clinical reports sit
            inside one connected experience instead of being spread across separate tools.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <InsightCard icon="plate" label="Daily action" tone="emerald" value="The app keeps the next care step visible." />
            <InsightCard icon="flag" label="Phase tracking" value="Protocol progress is shown in a way patients can understand." />
          </div>
        </div>

        <ScreenRail className="lg:ml-auto lg:max-w-[560px]" />
      </div>
    </div>
  );
}

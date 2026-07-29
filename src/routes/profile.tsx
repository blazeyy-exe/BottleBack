import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, BadgeCheck, LogOut, Shield, LifeBuoy, ChevronRight } from "lucide-react";
import { BottomNav, PhoneFrame } from "../components/BottomNav";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "Profile & History — BottleBack" },
      {
        name: "description",
        content:
          "Your BottleBack profile, lifetime recycling stats and complete return history.",
      },
      { property: "og:title", content: "Profile & History — BottleBack" },
      {
        property: "og:description",
        content: "Lifetime stats and full recycling history.",
      },
    ],
  }),
  component: Profile,
});

const timeline = [
  { date: "12 Jul", bottles: 8, rupees: 16 },
  { date: "10 Jul", bottles: 4, rupees: 8 },
  { date: "7 Jul", bottles: 6, rupees: 12 },
  { date: "3 Jul", bottles: 10, rupees: 20 },
  { date: "28 Jun", bottles: 5, rupees: 10 },
];

function Profile() {
  return (
    <PhoneFrame>
      <div className="page-in flex-1 px-5 pt-6">
        <header className="flex items-center gap-3">
          <Link
            to="/dashboard"
            className="tap flex h-10 w-10 items-center justify-center rounded-full bg-surface"
            aria-label="Back"
          >
            <ArrowLeft size={18} />
          </Link>
          <h1 className="text-[18px] font-semibold tracking-tight">Profile</h1>
        </header>

        {/* profile card */}
        <section className="card-soft mt-5 flex items-center gap-4 p-5">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary-soft text-[20px] font-semibold text-primary">
            BS
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="truncate text-[17px] font-semibold tracking-tight">
              Baibhav Shrestha
            </h2>
            <div className="mt-1 inline-flex items-center gap-1.5 text-[12px] text-primary">
              <BadgeCheck size={14} />
              Verified User
            </div>
            <p className="mt-0.5 text-[12px] text-muted-foreground">
              Joined July 2026
            </p>
          </div>
        </section>

        {/* stats */}
        <div className="mt-4 grid grid-cols-3 gap-3">
          <MiniStat label="Lifetime Bottles" value="348" />
          <MiniStat label="Lifetime Rewards" value="Rs.696" />
          <MiniStat label="Rank" value="Top 8%" />
        </div>

        {/* timeline */}
        <h3 className="mt-7 mb-3 text-[13px] font-semibold">History</h3>
        <div className="card-soft p-5">
          <ol className="relative">
            <span className="absolute top-1 bottom-1 left-[7px] w-px bg-border" />
            {timeline.map((t, i) => (
              <li key={i} className="relative flex items-start gap-4 py-3 first:pt-0 last:pb-0">
                <span className="relative z-10 mt-1.5 h-3.5 w-3.5 shrink-0 rounded-full border-[3px] border-background bg-primary shadow-[0_0_0_1px_var(--border)]" />
                <div className="flex flex-1 items-center justify-between">
                  <div>
                    <p className="text-[14px] font-medium">
                      {t.bottles} Bottles
                    </p>
                    <p className="text-[11px] text-muted-foreground">{t.date}</p>
                  </div>
                  <span className="text-[14px] font-semibold text-primary">
                    +Rs.{t.rupees}
                  </span>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* settings */}
        <div className="card-soft mt-4 divide-y divide-border/60">
          <Row icon={Shield} label="Privacy Policy" />
          <Row icon={LifeBuoy} label="Help Centre" />
          <Row icon={LogOut} label="Logout" danger />
        </div>

        <p className="mt-6 pb-2 text-center text-[11px] text-muted-foreground">
          BottleBack · Smart Return Network of Nepal
        </p>
      </div>
      <BottomNav />
    </PhoneFrame>
  );
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-surface p-4">
      <p className="text-[16px] font-semibold tracking-tight">{value}</p>
      <p className="mt-1 text-[11px] text-muted-foreground">{label}</p>
    </div>
  );
}

function Row({
  icon: Icon,
  label,
  danger,
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  label: string;
  danger?: boolean;
}) {
  return (
    <button className="tap flex w-full items-center gap-3 px-5 py-4 text-left">
      <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-surface">
        <Icon size={17} strokeWidth={1.7} className={danger ? "text-foreground" : ""} />
      </span>
      <span className={"flex-1 text-[14px] font-medium " + (danger ? "text-foreground" : "")}>
        {label}
      </span>
      <ChevronRight size={16} className="text-muted-foreground" />
    </button>
  );
}

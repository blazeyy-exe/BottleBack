import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Gift,
  MapPin,
  Heart,
  Clock,
  Recycle,
  Leaf,
  Milestone,
  ChevronRight,
} from "lucide-react";
import { CountUp } from "../components/CountUp";
import { BottomNav, PhoneFrame } from "../components/BottomNav";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard — BottleBack" },
      {
        name: "description",
        content:
          "Your BottleBack balance, environmental impact and recycling history at a glance.",
      },
      { property: "og:title", content: "Dashboard — BottleBack" },
      {
        property: "og:description",
        content: "Your rewards, impact and history.",
      },
    ],
  }),
  component: Dashboard,
});

function BottleIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 2h4v2.2c0 .5.2 1 .6 1.4l1.6 1.6c.5.5.8 1.2.8 2V20a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V9.2c0-.8.3-1.5.8-2l1.6-1.6c.4-.4.6-.9.6-1.4V2Z" />
      <path d="M9 13h6" opacity=".5" />
    </svg>
  );
}

function Dashboard() {
  const actions = [
    { to: "/redeem", label: "Redeem Rewards", icon: Gift },
    { to: "/map", label: "Machine Map", icon: MapPin },
    { to: "/redeem", label: "Donation", icon: Heart },
    { to: "/profile", label: "History", icon: Clock },
  ] as const;

  const activity = [
    { when: "Yesterday", bottles: 6, rupees: 12 },
    { when: "3 days ago", bottles: 8, rupees: 16 },
    { when: "Last week", bottles: 4, rupees: 8 },
  ];

  return (
    <PhoneFrame>
      <div className="page-in flex-1 px-5 pt-8">
        {/* header */}
        <header className="flex items-center justify-between">
          <div>
            <p className="text-[13px] text-muted-foreground">Good afternoon,</p>
            <h1 className="text-[22px] font-semibold tracking-tight">Baibhav</h1>
          </div>
          <Link
            to="/profile"
            className="tap flex h-11 w-11 items-center justify-center overflow-hidden rounded-full bg-surface text-sm font-semibold ring-1 ring-border"
            aria-label="Profile"
          >
            BS
          </Link>
        </header>

        {/* balance */}
        <section className="card-soft mt-6 overflow-hidden p-6">
          <div className="flex items-center justify-between">
            <p className="text-[13px] font-medium text-muted-foreground">
              Available Rewards
            </p>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-soft text-primary">
              <BottleIcon className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-3 text-[44px] leading-none font-semibold tracking-tight">
            <CountUp to={126} prefix="Rs." duration={900} />
          </p>
          <p className="mt-2 text-xs text-muted-foreground">
            Updated just now · Ready to redeem
          </p>
        </section>

        {/* two stats */}
        <div className="mt-4 grid grid-cols-2 gap-3">
          <StatCard label="Total Bottles Recycled" value={<CountUp to={348} />} />
          <StatCard
            label="Points Earned"
            value={
              <>
                <CountUp to={696} /> <span className="text-base font-medium text-muted-foreground">pts</span>
              </>
            }
          />
        </div>

        {/* impact */}
        <SectionTitle>Environmental Impact</SectionTitle>
        <div className="grid grid-cols-3 gap-3">
          <ImpactCard icon={Recycle} label="Plastic" value="12.4 kg" hint="Recovered" />
          <ImpactCard icon={Leaf} label="CO₂" value="18.7 kg" hint="Avoided" />
          <ImpactCard icon={Milestone} label="Visits" value="24" hint="Stations" />
        </div>

        {/* quick actions */}
        <SectionTitle>Quick Actions</SectionTitle>
        <div className="grid grid-cols-2 gap-3">
          {actions.map(({ to, label, icon: Icon }) => (
            <Link
              key={label}
              to={to}
              className="card-soft tap-lift tap flex items-center gap-3 p-4"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-surface text-foreground">
                <Icon size={19} strokeWidth={1.8} />
              </span>
              <span className="text-[14px] font-medium">{label}</span>
            </Link>
          ))}
        </div>

        {/* activity */}
        <SectionTitle>Recent Activity</SectionTitle>
        <div className="card-soft divide-y divide-border/60">
          {activity.map((a, i) => (
            <div key={i} className="flex items-center gap-4 px-5 py-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary-soft text-primary">
                <BottleIcon className="h-5 w-5" />
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-[14px] font-medium">
                  Returned {a.bottles} bottles
                </p>
                <p className="text-xs text-muted-foreground">{a.when}</p>
              </div>
              <span className="text-[14px] font-semibold text-primary">
                +Rs.{a.rupees}
              </span>
            </div>
          ))}
          <Link
            to="/profile"
            className="tap flex items-center justify-between px-5 py-3 text-xs font-medium text-muted-foreground"
          >
            View all history
            <ChevronRight size={14} />
          </Link>
        </div>

        <div className="h-6" />
      </div>
      <BottomNav />
    </PhoneFrame>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mt-7 mb-3 text-[13px] font-semibold tracking-tight text-foreground">
      {children}
    </h2>
  );
}

function StatCard({
  label,
  value,
}: {
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="card-soft p-4">
      <p className="text-[12px] text-muted-foreground">{label}</p>
      <p className="mt-2 text-[22px] font-semibold tracking-tight">{value}</p>
    </div>
  );
}

function ImpactCard({
  icon: Icon,
  label,
  value,
  hint,
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  label: string;
  value: string;
  hint: string;
}) {
  return (
    <div className="rounded-2xl bg-surface p-4">
      <Icon size={17} strokeWidth={1.7} className="text-primary" />
      <p className="mt-3 text-[16px] font-semibold tracking-tight">{value}</p>
      <p className="mt-0.5 text-[11px] text-muted-foreground">
        {label} · {hint}
      </p>
    </div>
  );
}

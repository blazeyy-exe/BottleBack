import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  Smartphone,
  Wallet,
  CreditCard,
  Heart,
  GraduationCap,
  Ticket,
} from "lucide-react";
import { BottomNav, PhoneFrame } from "../components/BottomNav";
import { CountUp } from "../components/CountUp";

export const Route = createFileRoute("/redeem")({
  head: () => ({
    meta: [
      { title: "Redeem Rewards — BottleBack" },
      {
        name: "description",
        content:
          "Turn your recycling rewards into mobile top-up, wallet transfers, coupons or donations.",
      },
      { property: "og:title", content: "Redeem Rewards — BottleBack" },
      {
        property: "og:description",
        content: "Top-up, transfer, donate — instantly.",
      },
    ],
  }),
  component: Redeem,
});

const rewards = [
  { name: "Mobile Top-up", min: "Rs.50", icon: Smartphone },
  { name: "eSewa Transfer", min: "Rs.100", icon: Wallet },
  { name: "Khalti Transfer", min: "Rs.100", icon: CreditCard },
  { name: "Donate to NGO", min: "Any amount", icon: Heart },
  { name: "School Green Fund", min: "Any amount", icon: GraduationCap },
  { name: "Discount Coupons", min: "Various", icon: Ticket },
] as const;

function Redeem() {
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
          <h1 className="text-[18px] font-semibold tracking-tight">
            Redeem Rewards
          </h1>
        </header>

        <section className="card-soft mt-5 p-5">
          <p className="text-[12px] font-medium tracking-wide text-muted-foreground uppercase">
            Current Balance
          </p>
          <p className="mt-2 text-[36px] leading-none font-semibold tracking-tight">
            <CountUp to={126} prefix="Rs." duration={700} />
          </p>
          <p className="mt-2 text-xs text-muted-foreground">
            Choose an option below — funds are transferred instantly.
          </p>
        </section>

        <h2 className="mt-7 mb-3 text-[13px] font-semibold">Available Options</h2>

        <div className="grid grid-cols-2 gap-3">
          {rewards.map(({ name, min, icon: Icon }) => (
            <div
              key={name}
              className="card-soft tap-lift flex flex-col p-4"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-surface">
                <Icon size={18} strokeWidth={1.7} />
              </span>
              <p className="mt-4 text-[14px] font-medium leading-tight">
                {name}
              </p>
              <p className="mt-1 text-[11px] text-muted-foreground">
                Min · {min}
              </p>
              <button className="tap mt-4 w-full rounded-xl bg-primary py-2 text-[13px] font-semibold text-primary-foreground shadow-[0_10px_24px_-14px_rgba(22,163,74,0.7)] hover:brightness-[1.03]">
                Redeem
              </button>
            </div>
          ))}
        </div>

        <p className="mt-6 text-center text-[11px] text-muted-foreground">
          Transactions are processed via secure Nepal payment rails.
        </p>
        <div className="h-6" />
      </div>
      <BottomNav />
    </PhoneFrame>
  );
}

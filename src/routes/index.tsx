import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, ArrowRight } from "lucide-react";
import { useMemo } from "react";
import { CountUp } from "../components/CountUp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Return Complete — BottleBack" },
      {
        name: "description",
        content: "Your PET bottles were verified. See your instant reward.",
      },
      { property: "og:title", content: "Return Complete — BottleBack" },
      {
        property: "og:description",
        content: "Your PET bottles were verified. See your instant reward.",
      },
    ],
  }),
  component: SessionComplete,
});

function SessionComplete() {
  const bottles = useMemo(() => 2 + Math.floor(Math.random() * 11), []);
  const rupees = bottles * 2;

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto flex min-h-screen max-w-md flex-col px-6 pt-16 pb-10 page-in">
        <div className="flex flex-1 flex-col items-center text-center">
          <div className="relative">
            <span className="absolute inset-0 -m-4 rounded-full bg-primary-soft/70 blur-md" />
            <div
              className="relative flex h-24 w-24 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[0_20px_50px_-20px_rgba(22,163,74,0.7)]"
              style={{ animation: "page-in 0.5s ease-out both" }}
            >
              <Check size={44} strokeWidth={2.6} />
            </div>
          </div>

          <h1 className="mt-10 text-[28px] leading-tight font-semibold tracking-tight">
            Bottle Return Complete
          </h1>
          <p className="mt-3 max-w-xs text-[15px] leading-relaxed text-muted-foreground">
            Your bottles have been verified successfully.
          </p>

          <div className="card-soft mt-10 w-full px-6 py-7">
            <p className="text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">
              Session summary
            </p>
            <div className="mt-4 flex items-baseline justify-between">
              <div>
                <p className="text-4xl font-semibold tracking-tight">
                  <CountUp to={bottles} duration={700} />
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {bottles === 1 ? "Bottle" : "Bottles"} returned
                </p>
              </div>
              <div className="text-right">
                <p className="text-4xl font-semibold tracking-tight text-primary">
                  <CountUp to={rupees} prefix="Rs." duration={1000} />
                </p>
                <p className="mt-1 text-sm text-muted-foreground">Earned</p>
              </div>
            </div>
            <div className="mt-6 flex items-center gap-2 rounded-2xl bg-surface px-4 py-3 text-xs text-muted-foreground">
              <span className="h-2 w-2 rounded-full bg-primary" />
              Station HRY-042 · Kathmandu Mall
            </div>
          </div>
        </div>

        <Link
          to="/dashboard"
          className="tap mt-10 flex items-center justify-center gap-2 rounded-2xl bg-primary py-4 text-[15px] font-semibold text-primary-foreground shadow-[0_16px_40px_-16px_rgba(22,163,74,0.65)] hover:brightness-[1.03]"
        >
          Continue to Dashboard
          <ArrowRight size={18} />
        </Link>
      </div>
    </div>
  );
}

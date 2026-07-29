import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Search, Navigation, X } from "lucide-react";
import { lazy, Suspense, useState } from "react";
import { BottomNav, PhoneFrame } from "../components/BottomNav";
import type { Station } from "../components/MapView";

const MapView = lazy(() => import("../components/MapView"));

export const Route = createFileRoute("/map")({
  head: () => ({
    meta: [
      { title: "Return Stations — BottleBack" },
      {
        name: "description",
        content:
          "Find the nearest Smart Return Station across Kathmandu on an interactive map.",
      },
      { property: "og:title", content: "Return Stations — BottleBack" },
      {
        property: "og:description",
        content: "Nearest Smart Return Stations across Kathmandu.",
      },
    ],
  }),
  component: MapPage,
});

const stations: Station[] = [
  { id: "1", name: "Kathmandu Mall", lat: 27.7048, lng: 85.3131, status: "Available", storage: 64, distance: "0.8 km", hours: "24 hours" },
  { id: "2", name: "Civil Mall — Sundhara", lat: 27.7005, lng: 85.3131, status: "Available", storage: 41, distance: "1.2 km", hours: "10:00 – 22:00" },
  { id: "3", name: "Labim Mall — Pulchowk", lat: 27.6785, lng: 85.317, status: "Available", storage: 78, distance: "2.6 km", hours: "24 hours" },
  { id: "4", name: "Tribhuvan University", lat: 27.6822, lng: 85.2871, status: "Available", storage: 22, distance: "3.4 km", hours: "07:00 – 20:00" },
  { id: "5", name: "Ratna Park", lat: 27.7053, lng: 85.3195, status: "Available", storage: 55, distance: "0.9 km", hours: "24 hours" },
  { id: "6", name: "Bhrikutimandap", lat: 27.7017, lng: 85.3213, status: "Available", storage: 33, distance: "1.1 km", hours: "24 hours" },
];

const filters = ["Nearby", "Schools", "Shopping Malls", "Universities", "Public Parks"];

function MapPage() {
  const [selected, setSelected] = useState<Station | null>(null);
  const [active, setActive] = useState("Nearby");

  return (
    <PhoneFrame>
      <div className="page-in flex flex-1 flex-col">
        {/* header */}
        <div className="px-5 pt-6">
          <div className="flex items-center gap-3">
            <Link
              to="/dashboard"
              className="tap flex h-10 w-10 items-center justify-center rounded-full bg-surface"
              aria-label="Back"
            >
              <ArrowLeft size={18} />
            </Link>
            <h1 className="text-[18px] font-semibold tracking-tight">
              Nearby Return Stations
            </h1>
          </div>

          <div className="mt-4 flex items-center gap-3 rounded-2xl bg-surface px-4 py-3">
            <Search size={17} className="text-muted-foreground" />
            <input
              placeholder="Search locations"
              className="w-full bg-transparent text-[14px] placeholder:text-muted-foreground focus:outline-none"
            />
          </div>

          <div className="mt-3 -mx-1 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {filters.map((f) => {
              const on = f === active;
              return (
                <button
                  key={f}
                  onClick={() => setActive(f)}
                  className={
                    "tap shrink-0 rounded-full px-4 py-2 text-[12px] font-medium transition " +
                    (on
                      ? "bg-foreground text-background"
                      : "bg-surface text-muted-foreground")
                  }
                >
                  {f}
                </button>
              );
            })}
          </div>
        </div>

        {/* map */}
        <div className="relative mt-4 flex-1 overflow-hidden">
          <div className="mx-5 h-[440px] overflow-hidden rounded-3xl ring-1 ring-border">
            <Suspense fallback={<div className="h-full w-full bg-surface" />}>
              <MapView stations={stations} onSelect={setSelected} />
            </Suspense>
          </div>
        </div>

        {/* bottom sheet */}
        {selected && (
          <div className="fixed inset-0 z-[1000] flex items-end justify-center bg-foreground/20 backdrop-blur-sm">
            <div
              className="w-full max-w-md rounded-t-[28px] bg-background p-6 shadow-2xl"
              style={{ animation: "page-in 0.3s ease both" }}
            >
              <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-border" />
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[11px] tracking-widest text-muted-foreground uppercase">
                    Smart Return Station
                  </p>
                  <h3 className="mt-1 text-[20px] font-semibold tracking-tight">
                    {selected.name}
                  </h3>
                </div>
                <button
                  onClick={() => setSelected(null)}
                  className="tap flex h-9 w-9 items-center justify-center rounded-full bg-surface"
                  aria-label="Close"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="mt-2 inline-flex items-center gap-2 rounded-full bg-primary-soft px-3 py-1 text-[12px] font-medium text-primary">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                {selected.status}
              </div>

              <div className="mt-5 grid grid-cols-3 gap-3">
                <SheetStat label="Storage" value={`${selected.storage}%`} />
                <SheetStat label="Distance" value={selected.distance} />
                <SheetStat label="Open" value={selected.hours.split(" ")[0]} sub={selected.hours.includes("hours") ? "" : "hrs"} />
              </div>

              <button className="tap mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-primary py-4 text-[15px] font-semibold text-primary-foreground shadow-[0_16px_40px_-16px_rgba(22,163,74,0.65)]">
                <Navigation size={17} />
                Navigate
              </button>
            </div>
          </div>
        )}
      </div>
      <BottomNav />
    </PhoneFrame>
  );
}

function SheetStat({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="rounded-2xl bg-surface p-3">
      <p className="text-[11px] text-muted-foreground">{label}</p>
      <p className="mt-1 text-[16px] font-semibold tracking-tight">
        {value}
        {sub ? <span className="ml-1 text-xs font-medium text-muted-foreground">{sub}</span> : null}
      </p>
    </div>
  );
}

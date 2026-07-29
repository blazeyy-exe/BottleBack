import { Link, useRouterState } from "@tanstack/react-router";
import { Home, Gift, MapPin, User } from "lucide-react";

const items = [
  { to: "/dashboard", label: "Home", icon: Home },
  { to: "/redeem", label: "Redeem", icon: Gift },
  { to: "/map", label: "Map", icon: MapPin },
  { to: "/profile", label: "Profile", icon: User },
] as const;

export function BottomNav() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <nav className="sticky bottom-0 z-40 mt-8 border-t border-border/60 bg-background/90 backdrop-blur-xl">
      <ul className="mx-auto flex max-w-md items-stretch justify-between px-2 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
        {items.map(({ to, label, icon: Icon }) => {
          const active = pathname === to;
          return (
            <li key={to} className="flex-1">
              <Link
                to={to}
                className="tap flex flex-col items-center justify-center gap-1 rounded-2xl py-2"
                aria-label={label}
              >
                <Icon
                  size={22}
                  strokeWidth={active ? 2.2 : 1.7}
                  className={active ? "text-primary" : "text-muted-foreground"}
                />
                <span
                  className={
                    "text-[11px] font-medium " +
                    (active ? "text-primary" : "text-muted-foreground")
                  }
                >
                  {label}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-surface">
      <div className="mx-auto flex min-h-screen max-w-md flex-col bg-background shadow-[0_0_0_1px_rgba(17,17,17,0.04)] md:my-6 md:min-h-[calc(100vh-3rem)] md:rounded-[36px]">
        {children}
      </div>
    </div>
  );
}

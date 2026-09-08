"use client";

import {
  Store,
  Users,
  TicketPercent,
  Coins,
  User,
} from "lucide-react";

export default function MarketingMobileNav({
  activeTab,
  setActiveTab,
  onOpenProfile,
}) {
  const navItems = [
    {
      id: "referrals",
      icon: Store,
      label: "Clients",
      ariaLabel: "Referred Clients",
    },
    {
      id: "team",
      icon: Users,
      label: "Team",
      ariaLabel: "Team Network",
    },
    {
      id: "coupons",
      icon: TicketPercent,
      label: "Coupons",
      ariaLabel: "Coupons",
    },
    {
      id: "payments",
      icon: Coins,
      label: "Payments",
      ariaLabel: "Payments",
    },
    {
      id: "profile",
      icon: User,
      label: "Profile",
      ariaLabel: "Profile Settings",
    },
  ];

  const handleItemClick = (item) => {
    if (item.id === "profile") {
      if (typeof onOpenProfile === "function") {
        onOpenProfile();
      }
    }

    setActiveTab(item.id);
  };

  return (
    <nav
      className="
        md:hidden
        fixed
        bottom-3
        left-3
        right-3
        z-50
        mx-auto
        w-[calc(100%-24px)]
        max-w-xl
        rounded-2xl
        border
        border-white/10
        bg-slate-950/95
        backdrop-blur-xl
        shadow-[0_12px_40px_rgba(0,0,0,0.35)]
        px-2
        py-2
      "
      role="navigation"
      aria-label="Mobile Navigation"
    >
      <div className="grid grid-cols-5 items-center gap-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleItemClick(item)}
              aria-label={item.ariaLabel}
              aria-current={
                isActive ? "page" : undefined
              }
              className="
                relative
                min-w-0
                h-14
                rounded-xl
                flex
                flex-col
                items-center
                justify-center
                gap-0.5
                cursor-pointer
                touch-manipulation
                focus:outline-none
                focus-visible:ring-2
                focus-visible:ring-white/50
                transition-all
                duration-200
                active:scale-95
              "
            >
              <span
                className={`
                  absolute
                  inset-x-2
                  top-1.5
                  bottom-1.5
                  rounded-xl
                  transition-all
                  duration-200
                  ${
                    isActive
                      ? "bg-white"
                      : "bg-transparent"
                  }
                `}
              />

              <span className="relative z-10 flex flex-col items-center justify-center gap-1">
                <Icon
                  size={20}
                  strokeWidth={isActive ? 2.3 : 2}
                  className={
                    isActive
                      ? "text-slate-900"
                      : "text-slate-400"
                  }
                />

                <span
                  className={`
                    text-[10px]
                    leading-none
                    font-semibold
                    ${
                      isActive
                        ? "text-slate-900"
                        : "text-slate-400"
                    }
                  `}
                >
                  {item.label}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
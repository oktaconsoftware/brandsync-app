"use client";

import { Store, Users, Coins, User } from "lucide-react";

export default function MarketingMobileNav({
  activeTab,
  setActiveTab,
  onOpenProfile,
}) {
  const navItems = [
    {
      id: "referrals",
      icon: Store,
      onClick: () => setActiveTab("referrals"),
      ariaLabel: "Referred Clients",
    },
    {
      id: "team",
      icon: Users,
      onClick: () => setActiveTab("team"),
      ariaLabel: "Team Network",
    },
    {
      id: "payments",
      icon: Coins,
      onClick: () => setActiveTab("payments"),
      ariaLabel: "Payments",
    },
    {
      id: "profile",
      icon: User,
      onClick: () => {
        if (typeof onOpenProfile === "function") {
          onOpenProfile();
        }
        setActiveTab("profile");
      },
      ariaLabel: "Profile Settings",
    },
  ];

  return (
    <nav
      className="md:hidden fixed bottom-4 left-4 right-4 max-w-md mx-auto h-16 bg-[#18181A] rounded-full shadow-[0_8px_30px_rgba(0,0,0,0.35)] z-50 px-2 flex items-center justify-around select-none"
      role="navigation"
      aria-label="Mobile Navigation"
    >
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeTab === item.id;

        return (
          <button
            key={item.id}
            type="button"
            onClick={item.onClick}
            aria-label={item.ariaLabel}
            className="flex-1 flex items-center justify-center h-full cursor-pointer focus:outline-none touch-manipulation"
          >
            <div
              className={`w-[52px] h-[52px] rounded-full flex items-center justify-center transition-all duration-300 ease-out ${
                isActive
                  ? "bg-white text-[#18181A] shadow-sm"
                  : "bg-transparent text-white hover:text-white/80"
              }`}
            >
              <Icon
                size={24}
                strokeWidth={2}
                className="transition-colors duration-200"
              />
            </div>
          </button>
        );
      })}
    </nav>
  );
}

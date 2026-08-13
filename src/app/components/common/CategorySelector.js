"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Check,
  ChevronDown,
  Search,
  X,
} from "lucide-react";
import RAW_CATEGORIES from "@/data/categories.json";

// Convert:
// [{ "A": "bus stop" }]
// into:
// ["bus stop"]
const GMB_CATEGORIES = RAW_CATEGORIES
  .map((item) => item?.A || item)
  .filter(Boolean)
  .map((item) => String(item).trim());

export default function CategorySelector({
  value,
  onChange,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");

  const dropdownRef = useRef(null);
  const searchInputRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setIsOpen(false);
        setSearch("");
      }
    };

    document.addEventListener(
      "mousedown",
      handleClickOutside
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };
  }, []);

  // Escape closes dropdown
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        setSearch("");
      }
    };

    document.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      document.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, []);

  // Focus search when dropdown opens
  useEffect(() => {
    if (!isOpen) return;

    const timer = setTimeout(() => {
      searchInputRef.current?.focus();
    }, 50);

    return () => clearTimeout(timer);
  }, [isOpen]);

  const filteredCategories = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) {
      return GMB_CATEGORIES.slice(0, 30);
    }

    return GMB_CATEGORIES
      .filter((category) =>
        category.toLowerCase().includes(query)
      )
      .slice(0, 40);
  }, [search]);

  const handleSelect = (category) => {
    onChange(category);
    setIsOpen(false);
    setSearch("");
  };

  const handleClear = (event) => {
    event.stopPropagation();
    onChange("");
    setSearch("");
  };

  return (
    <div
      ref={dropdownRef}
      className="relative w-full font-['Poppins',sans-serif]"
    >
      {/* =====================================================
          TRIGGER
      ====================================================== */}
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        className={`group flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left outline-none transition-all duration-200 active:scale-[0.99] ${
          isOpen
            ? "border-[#3956BC] bg-white ring-4 ring-[#3956BC]/10"
            : "border-slate-200 bg-slate-50 hover:border-slate-300 hover:bg-white"
        }`}
      >
        <div className="min-w-0 flex-1">
          {value ? (
            <span className="block truncate text-sm font-semibold text-slate-900">
              {value}
            </span>
          ) : (
            <span className="block truncate text-sm font-medium text-slate-400">
              Search or select a business category
            </span>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {value && (
            <span
              role="button"
              tabIndex={0}
              onClick={handleClear}
              onKeyDown={(event) => {
                if (
                  event.key === "Enter" ||
                  event.key === " "
                ) {
                  handleClear(event);
                }
              }}
              className="grid h-6 w-6 place-items-center rounded-lg text-slate-400 transition-all hover:bg-slate-100 hover:text-slate-600 active:scale-95"
              aria-label="Clear category"
            >
              <X size={13} />
            </span>
          )}

          <ChevronDown
            size={16}
            className={`shrink-0 text-slate-400 transition-transform duration-200 ${
              isOpen ? "rotate-180 text-[#3956BC]" : ""
            }`}
          />
        </div>
      </button>

      {/* =====================================================
          DROPDOWN
      ====================================================== */}
      {isOpen && (
        <div
          className="absolute left-0 right-0 z-[100] mt-2 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_20px_60px_-20px_rgba(15,23,42,0.22)]"
          role="listbox"
        >
          {/* Search */}
          <div className="border-b border-slate-100 bg-white p-2.5">
            <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 transition-all focus-within:border-[#3956BC] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#3956BC]/10">
              <Search
                size={15}
                className="shrink-0 text-slate-400"
              />

              <input
                ref={searchInputRef}
                type="text"
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
                placeholder="Search business categories..."
                className="w-full bg-transparent text-sm font-semibold text-slate-900 outline-none placeholder:text-slate-400"
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="grid h-6 w-6 shrink-0 place-items-center rounded-lg text-slate-400 transition-all hover:bg-slate-200 hover:text-slate-600 active:scale-95"
                  aria-label="Clear search"
                >
                  <X size={13} />
                </button>
              )}
            </div>

            <div className="mt-2 flex items-center justify-between px-1">
              <span className="text-[10px] font-medium text-slate-400">
                {search
                  ? `${filteredCategories.length} results`
                  : "Popular categories"}
              </span>

              <span className="text-[10px] font-semibold text-slate-300">
                {GMB_CATEGORIES.length.toLocaleString(
                  "en-IN"
                )}{" "}
                categories
              </span>
            </div>
          </div>

          {/* Category list */}
          <ul className="max-h-[280px] overflow-y-auto overscroll-contain p-2">
            {filteredCategories.length === 0 ? (
              <li className="rounded-xl px-4 py-8 text-center">
                <div className="mx-auto grid h-10 w-10 place-items-center rounded-xl bg-slate-100 text-slate-400">
                  <Search size={16} />
                </div>

                <p className="mt-3 text-sm font-semibold text-slate-700">
                  No category found
                </p>

                <p className="mt-1 text-xs font-medium text-slate-400">
                  Try a different business keyword.
                </p>
              </li>
            ) : (
              filteredCategories.map((category) => {
                const selected = value === category;

                return (
                  <li key={category}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={selected}
                      onClick={() =>
                        handleSelect(category)
                      }
                      className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-all active:scale-[0.99] ${
                        selected
                          ? "bg-[#3956BC]/10 text-[#3956BC]"
                          : "text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <span className="min-w-0 flex-1 truncate text-sm font-semibold">
                        {category}
                      </span>

                      {selected && (
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#3956BC] text-white shadow-sm">
                          <Check size={13} />
                        </span>
                      )}
                    </button>
                  </li>
                );
              })
            )}
          </ul>

          {/* Footer */}
          <div className="border-t border-slate-100 bg-slate-50/70 px-3 py-2.5">
            <p className="text-[10px] font-medium leading-4 text-slate-400">
              Search by the type of business you operate, such as
              dentist, restaurant, salon, hotel or accountant.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
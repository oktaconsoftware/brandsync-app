"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import { Search, ChevronDown, Check } from "lucide-react";
import RAW_CATEGORIES from "@/data/categories.json"; // Your imported file

// Convert [{ "A": "bus stop" }] -> ["bus stop"]
const GMB_CATEGORIES = RAW_CATEGORIES.map((item) => item.A || item);

export default function CategorySelector({ value, onChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Instant filter on client side
  const filteredCategories = useMemo(() => {
    if (!search) return GMB_CATEGORIES.slice(0, 25);
    
    return GMB_CATEGORIES
      .filter((cat) => String(cat).toLowerCase().includes(search.toLowerCase()))
      .slice(0, 25);
  }, [search]);

  return (
    <div className="relative w-full" ref={dropdownRef}>
      <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-1 block">
        Category
      </label>
      
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 shadow-sm"
      >
        <span className={value ? "text-slate-900 font-semibold capitalize" : "text-slate-400"}>
          {value || "Search category (e.g., doctor, atm)..."}
        </span>
        <ChevronDown size={16} className={`text-slate-400 transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>

      {isOpen && (
        <div className="absolute z-50 w-full mt-2 bg-white/95 backdrop-blur-xl border border-slate-200 rounded-xl shadow-xl overflow-hidden animate-in fade-in slide-in-from-top-2">
          
          <div className="flex items-center gap-2 px-3 py-2 border-b border-slate-100 bg-slate-50/50">
            <Search size={14} className="text-slate-400 shrink-0" />
            <input
              type="text"
              autoFocus
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search 4,000+ categories..."
              className="w-full bg-transparent text-sm focus:outline-none py-1.5"
            />
          </div>

          <ul className="max-h-60 overflow-y-auto p-1.5 overscroll-contain">
            {filteredCategories.length === 0 ? (
              <li className="px-3 py-4 text-xs text-slate-500 text-center font-medium">
                No category found.
              </li>
            ) : (
              filteredCategories.map((category) => (
                <li
                  key={category}
                  onClick={() => {
                    onChange(category);
                    setIsOpen(false);
                    setSearch("");
                  }}
                  className={`flex items-center justify-between px-3 py-2.5 text-sm rounded-lg cursor-pointer capitalize transition-colors ${
                    value === category 
                      ? "bg-blue-50 text-blue-600 font-bold" 
                      : "text-slate-700 hover:bg-slate-100 font-medium"
                  }`}
                >
                  {category}
                  {value === category && <Check size={14} />}
                </li>
              ))
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
"use client";

import React, { useState, useEffect } from "react";
import { Plus, Trash2, Save, Download } from "lucide-react";

const PRESETS = [
  { id: "classic", name: "Classic" },
  { id: "modern", name: "Modern" },
  { id: "elegant", name: "Elegant" },
  { id: "dark-luxury", name: "Dark Luxury" },
  { id: "minimal", name: "Minimal" },
  { id: "premium", name: "Premium" },
  { id: "cafe", name: "Cafe" },
  { id: "restaurant", name: "Restaurant" },
];

export default function MenuBuilder() {
  const [theme, setTheme] = useState("classic");
  const [businessName, setBusinessName] = useState("");
  const [logoUrl, setLogoUrl] = useState("");
  const [flatItems, setFlatItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/business/menu")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to load menu");
        }
        return res.json();
      })
      .then((data) => {
        setTheme(data.theme || "classic");
        setBusinessName(data.businessName || "");
        setLogoUrl(data.logoUrl || "");
        setFlatItems(data.menus || []);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error loading menu:", error);
        setLoading(false);
      });
  }, []);

  const categories = Object.values(
    flatItems.reduce((acc, item) => {
      if (!acc[item.menuId]) {
        acc[item.menuId] = {
          menuId: item.menuId,
          menuName: item.menuName,
          items: [],
        };
      }

      acc[item.menuId].items.push(item);

      return acc;
    }, {}),
  );

  const handleAddMenu = () => {
    const newMenuId =
      flatItems.length > 0
        ? Math.max(...flatItems.map((item) => item.menuId)) + 1
        : 1;

    const newItem = {
      menuId: newMenuId,
      submenuId: 1,
      menuName: "New Category",
      submenuName: "New Item",
      price: "100.00",
      description: "",
      isAvailable: true,
      isActive: true,
    };

    setFlatItems((prev) => [...prev, newItem]);
  };

  const handleAddSubmenu = (menuId, menuName) => {
    const menuItems = flatItems.filter((item) => item.menuId === menuId);

    const newSubId =
      menuItems.length > 0
        ? Math.max(...menuItems.map((item) => item.submenuId)) + 1
        : 1;

    const newItem = {
      menuId,
      submenuId: newSubId,
      menuName,
      submenuName: "New Item",
      price: "150.00",
      description: "",
      isAvailable: true,
      isActive: true,
    };

    setFlatItems((prev) => [...prev, newItem]);
  };

  const handleUpdateItem = (menuId, submenuId, field, value) => {
    setFlatItems((prev) =>
      prev.map((item) =>
        item.menuId === menuId && item.submenuId === submenuId
          ? {
              ...item,
              [field]: value,
            }
          : item,
      ),
    );
  };

  const handleUpdateMenuName = (menuId, value) => {
    setFlatItems((prev) =>
      prev.map((item) =>
        item.menuId === menuId
          ? {
              ...item,
              menuName: value,
            }
          : item,
      ),
    );
  };

  const handleDeleteItem = (menuId, submenuId) => {
    setFlatItems((prev) =>
      prev.filter(
        (item) => !(item.menuId === menuId && item.submenuId === submenuId),
      ),
    );
  };

  const handleSave = async () => {
    try {
      const res = await fetch("/api/business/menu", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          theme,
          items: flatItems,
        }),
      });

      if (!res.ok) {
        throw new Error("Failed to save menu");
      }

      console.log("Menu saved successfully");
    } catch (error) {
      console.error("Failed to save menu:", error);
    }
  };

  const handleDownloadPdf = () => {
    window.print();
  };

  if (loading) {
    return <div className="p-8 text-center">Loading Menu Builder...</div>;
  }

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-8">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row justify-between gap-4 items-start sm:items-center border-b pb-4">
        <div>
          <h1 className="text-2xl font-bold">Dynamic Menu Builder</h1>

          {businessName && (
            <p className="text-sm text-gray-500 mt-1">{businessName}</p>
          )}
        </div>

        <div className="flex gap-3">
          <button
            onClick={handleSave}
            className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition"
          >
            <Save size={18} />
            Save Menu
          </button>

          <button
            onClick={handleDownloadPdf}
            className="flex items-center gap-2 border px-4 py-2 rounded-lg hover:bg-gray-50 transition"
          >
            <Download size={18} />
            Download PDF
          </button>
        </div>
      </div>

      {/* PRESETS */}
      <div className="space-y-3">
        <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">
          Select Menu Design
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => setTheme(preset.id)}
              className={`p-4 rounded-xl border text-center transition-all ${
                theme === preset.id
                  ? "border-black ring-2 ring-black bg-gray-50 font-bold"
                  : "border-gray-200 hover:border-gray-400"
              }`}
            >
              <div className="text-sm">{preset.name}</div>

              {theme === preset.id && (
                <span className="text-xs text-black mt-1 block">
                  ✓ Selected
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* EDITOR */}
        <div className="space-y-6 bg-white p-6 rounded-xl border shadow-sm">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="font-semibold text-lg">Menu Categories & Items</h3>

              <p className="text-xs text-gray-500 mt-1">
                Add menus and submenu items dynamically.
              </p>
            </div>

            <button
              onClick={handleAddMenu}
              className="flex items-center gap-1 text-sm bg-blue-600 text-white px-3 py-1.5 rounded-lg hover:bg-blue-700 transition"
            >
              <Plus size={16} />
              Add Menu
            </button>
          </div>

          {/* EMPTY STATE */}
          {categories.length === 0 && (
            <div className="border border-dashed rounded-xl p-10 text-center">
              <h4 className="font-semibold text-gray-700">Create Your Menu</h4>

              <p className="text-sm text-gray-500 mt-2">
                Start adding categories and items to build your digital menu.
              </p>

              <button
                onClick={handleAddMenu}
                className="mt-5 inline-flex items-center gap-2 bg-black text-white px-4 py-2 rounded-lg"
              >
                <Plus size={17} />
                Add Menu
              </button>
            </div>
          )}

          {/* CATEGORIES */}
          <div className="space-y-6">
            {categories.map((category) => (
              <div
                key={category.menuId}
                className="border p-4 rounded-lg space-y-4 bg-gray-50/50"
              >
                {/* CATEGORY HEADER */}
                <div className="flex justify-between items-center gap-3">
                  <input
                    type="text"
                    value={category.menuName}
                    onChange={(e) =>
                      handleUpdateMenuName(category.menuId, e.target.value)
                    }
                    className="font-bold bg-transparent border-b border-gray-300 focus:outline-none focus:border-black pb-1 flex-1"
                    placeholder="Menu Name"
                  />

                  <button
                    onClick={() =>
                      handleAddSubmenu(category.menuId, category.menuName)
                    }
                    className="text-xs flex items-center gap-1 text-blue-600 hover:underline whitespace-nowrap"
                  >
                    <Plus size={14} />
                    Add Submenu
                  </button>
                </div>

                {/* ITEMS */}
                <div className="space-y-3 pl-2">
                  {category.items.map((item) => (
                    <div
                      key={item.submenuId}
                      className="bg-white p-3 rounded-lg border space-y-2"
                    >
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={item.submenuName}
                          onChange={(e) =>
                            handleUpdateItem(
                              category.menuId,
                              item.submenuId,
                              "submenuName",
                              e.target.value,
                            )
                          }
                          className="flex-1 text-sm border-none focus:outline-none"
                          placeholder="Item Name"
                        />

                        <input
                          type="number"
                          min="0"
                          step="0.01"
                          value={item.price}
                          onChange={(e) =>
                            handleUpdateItem(
                              category.menuId,
                              item.submenuId,
                              "price",
                              e.target.value,
                            )
                          }
                          className="w-24 text-sm border-none focus:outline-none text-right"
                          placeholder="Price"
                        />

                        <button
                          onClick={() =>
                            handleDeleteItem(category.menuId, item.submenuId)
                          }
                          className="text-red-500 hover:text-red-700 p-1"
                          title="Delete item"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>

                      <input
                        type="text"
                        value={item.description || ""}
                        onChange={(e) =>
                          handleUpdateItem(
                            category.menuId,
                            item.submenuId,
                            "description",
                            e.target.value,
                          )
                        }
                        className="w-full text-xs text-gray-500 border-none focus:outline-none"
                        placeholder="Description (optional)"
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* LIVE PREVIEW */}
        <div
          className={`p-8 rounded-xl border shadow-sm flex flex-col justify-between theme-${theme} bg-white print-area`}
        >
          <div>
            {/* BUSINESS HEADER */}
            <div className="text-center pb-8 border-b mb-6">
              {logoUrl && (
                <img
                  src={logoUrl}
                  alt={businessName || "Business Logo"}
                  className="h-20 w-20 object-contain mx-auto mb-4"
                />
              )}

              <h2 className="text-3xl font-serif tracking-wide">
                {businessName || "My Business"}
              </h2>

              <p className="text-xs uppercase tracking-widest text-gray-400 mt-1">
                Digital Menu
              </p>
            </div>

            {/* TWO COLUMN MENU */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
              {categories.map((category) => (
                <div
                  key={category.menuId}
                  className="space-y-3 break-inside-avoid"
                >
                  <h4 className="font-bold border-b pb-1 uppercase text-sm tracking-wider">
                    {category.menuName}
                  </h4>

                  <div className="space-y-3">
                    {category.items.map((item) => (
                      <div
                        key={item.submenuId}
                        className="flex justify-between items-baseline text-sm"
                      >
                        <div className="pr-3">
                          <span className="font-medium block">
                            {item.submenuName}
                          </span>

                          {item.description && (
                            <span className="text-xs text-gray-400 block mt-0.5">
                              {item.description}
                            </span>
                          )}
                        </div>

                        <span className="text-gray-600 whitespace-nowrap">
                          ₹{item.price}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* LOGO AT END */}
          <div className="mt-16 pt-8 border-t flex flex-col items-center justify-center text-center space-y-2">
            {logoUrl && (
              <img
                src={logoUrl}
                alt={businessName || "Business Logo"}
                className="h-16 w-16 object-contain"
              />
            )}

            <span className="font-semibold text-sm">{businessName}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

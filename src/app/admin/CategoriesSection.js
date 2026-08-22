"use client";

import {
  useEffect,
  useMemo,
  useState,
  useRef,
} from "react";

import {
  Plus,
  Pencil,
  Trash2,
  X,
  Check,
  ChevronDown,
  ChevronRight,
  Search,
  Loader2,
  RefreshCw,
  Folder,
  MoreVertical,
} from "lucide-react";

export default function CategoriesSection() {
  const [categories, setCategories] = useState([]);
  const [subcategories, setSubcategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Unified Search state
  const [searchQuery, setSearchQuery] = useState("");

  // Expand/Collapse state
  const [expandedCategories, setExpandedCategories] = useState({});

  // Global Add Category Panel state
  const [showAddCategoryPanel, setShowAddCategoryPanel] = useState(false);
  const [newCategoryForm, setNewCategoryForm] = useState({
    name: "",
    isActive: true,
  });

  // Inline Category Edit state
  const [editingCategoryId, setEditingCategoryId] = useState(null);
  const [editCategoryForm, setEditCategoryForm] = useState({
    name: "",
    isActive: true,
  });

  // Inline Subcategory Creation state
  const [addingSubcategoryId, setAddingSubcategoryId] = useState(null);
  const [newSubcategoryForm, setNewSubcategoryForm] = useState({
    name: "",
    isActive: true,
  });

  // Inline Subcategory Edit state
  const [editingSubcategoryId, setEditingSubcategoryId] = useState(null);
  const [editSubcategoryForm, setEditSubcategoryForm] = useState({
    categoryId: "",
    name: "",
    isActive: true,
  });

  // Action Menu dropdown state
  const [activeMenuId, setActiveMenuId] = useState(null);
  const menuRef = useRef(null);

  // Close action menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setActiveMenuId(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  /* =========================================================
     LOAD DATA
  ========================================================= */

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("/api/admin/categories", {
        method: "GET",
        credentials: "same-origin",
        cache: "no-store",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.error || "Failed to load categories.");
      }

      setCategories(Array.isArray(data.categories) ? data.categories : []);
      setSubcategories(Array.isArray(data.subcategories) ? data.subcategories : []);
      setExpandedCategories({});
    } catch (err) {
      console.error("LOAD CATEGORY ERROR:", err);
      setError(err?.message || "Unable to load categories.");
    } finally {
      setLoading(false);
    }
  }

  function clearMessages() {
    setError("");
    setSuccess("");
  }

  /* =========================================================
     TOGGLE EXPAND / COLLAPSE
  ========================================================= */

  function toggleCategoryExpand(categoryId) {
    setExpandedCategories((prev) => ({
      ...prev,
      [categoryId]: !prev[categoryId],
    }));
  }

  /* =========================================================
     FILTERED HIERARCHICAL DATA & SEARCH
  ========================================================= */

  const processedCategories = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return categories
      .map((category) => {
        const catSubcategories = subcategories.filter(
          (sub) => Number(sub.categoryId) === Number(category.id)
        );

        const categoryNameMatch = category.name?.toLowerCase().includes(query);
        const matchingSubcategories = catSubcategories.filter((sub) =>
          sub.name?.toLowerCase().includes(query)
        );

        const isMatch = !query || categoryNameMatch || matchingSubcategories.length > 0;

        return {
          ...category,
          subcategories: catSubcategories,
          matchingSubcategories: query ? matchingSubcategories : catSubcategories,
          isMatch,
          hasSubcategoryMatch: matchingSubcategories.length > 0,
        };
      })
      .filter((cat) => cat.isMatch);
  }, [categories, subcategories, searchQuery]);

  /* =========================================================
     CATEGORY CRUD
  ========================================================= */

  async function handleCreateCategory(e) {
    e.preventDefault();
    const name = newCategoryForm.name.trim();
    if (!name) {
      setError("Category name is required.");
      return;
    }

    try {
      setSaving(true);
      clearMessages();

      const response = await fetch("/api/admin/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({ name, isActive: newCategoryForm.isActive }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data?.error || "Unable to create category.");

      setSuccess("Category added successfully.");
      setShowAddCategoryPanel(false);
      setNewCategoryForm({ name: "", isActive: true });
      await loadData();
    } catch (err) {
      setError(err?.message || "Unable to create category.");
    } finally {
      setSaving(false);
    }
  }

  async function handleUpdateCategory(e, categoryId) {
    e.preventDefault();
    const name = editCategoryForm.name.trim();
    if (!name) {
      setError("Category name is required.");
      return;
    }

    try {
      setSaving(true);
      clearMessages();

      const response = await fetch("/api/admin/categories", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({
          id: categoryId,
          name,
          isActive: editCategoryForm.isActive,
        }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data?.error || "Unable to update category.");

      setSuccess("Category updated successfully.");
      setEditingCategoryId(null);
      setExpandedCategories((prev) => ({ ...prev, [categoryId]: true }));
      await loadData();
    } catch (err) {
      setError(err?.message || "Unable to update category.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteCategory(category) {
    if (
      !window.confirm(
        `Delete "${category.name}"?\n\nAll subcategories under this category will also be deleted.`
      )
    ) {
      return;
    }

    try {
      setDeletingId(category.id);
      clearMessages();

      const response = await fetch(`/api/admin/categories?id=${category.id}`, {
        method: "DELETE",
        credentials: "same-origin",
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data?.error || "Unable to delete category.");

      setSuccess("Category deleted successfully.");
      await loadData();
    } catch (err) {
      setError(err?.message || "Unable to delete category.");
    } finally {
      setDeletingId(null);
      setActiveMenuId(null);
    }
  }

  /* =========================================================
     SUBCATEGORY CRUD
  ========================================================= */

  async function handleCreateSubcategory(e, categoryId) {
    e.preventDefault();
    const name = newSubcategoryForm.name.trim();
    if (!name) {
      setError("Subcategory name is required.");
      return;
    }

    try {
      setSaving(true);
      clearMessages();

      const response = await fetch("/api/admin/subcategories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({
          categoryId: Number(categoryId),
          name,
          isActive: newSubcategoryForm.isActive,
        }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data?.error || "Unable to create subcategory.");

      setSuccess("Subcategory added successfully.");
      setAddingSubcategoryId(null);
      setNewSubcategoryForm({ name: "", isActive: true });
      setExpandedCategories((prev) => ({ ...prev, [categoryId]: true }));
      await loadData();
    } catch (err) {
      setError(err?.message || "Unable to create subcategory.");
    } finally {
      setSaving(false);
    }
  }

  async function handleUpdateSubcategory(e, subcategoryId, parentCategoryId) {
    e.preventDefault();
    const name = editSubcategoryForm.name.trim();
    if (!name) {
      setError("Subcategory name is required.");
      return;
    }

    try {
      setSaving(true);
      clearMessages();

      const response = await fetch("/api/admin/subcategories", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({
          id: subcategoryId,
          categoryId: Number(editSubcategoryForm.categoryId),
          name,
          isActive: editSubcategoryForm.isActive,
        }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data?.error || "Unable to update subcategory.");

      setSuccess("Subcategory updated successfully.");
      setEditingSubcategoryId(null);

      const newParentId = Number(editSubcategoryForm.categoryId);
      setExpandedCategories((prev) => ({
        ...prev,
        [parentCategoryId]: true,
        [newParentId]: true,
      }));
      await loadData();
    } catch (err) {
      setError(err?.message || "Unable to update subcategory.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteSubcategory(subcategory) {
    if (!window.confirm(`Delete "${subcategory.name}"?`)) {
      return;
    }

    try {
      setDeletingId(subcategory.id);
      clearMessages();

      const response = await fetch(`/api/admin/subcategories?id=${subcategory.id}`, {
        method: "DELETE",
        credentials: "same-origin",
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data?.error || "Unable to delete subcategory.");

      setSuccess("Subcategory deleted successfully.");
      await loadData();
    } catch (err) {
      setError(err?.message || "Unable to delete subcategory.");
    } finally {
      setDeletingId(null);
      setActiveMenuId(null);
    }
  }

  /* =========================================================
     LOADING STATE
  ========================================================= */

  if (loading) {
    return (
      <section className="w-full">
        <div className="min-h-[350px] rounded-3xl border border-slate-200/80 bg-white flex items-center justify-center shadow-xs">
          <div className="flex items-center gap-3 text-sm font-semibold text-slate-500">
            <Loader2 size={20} className="animate-spin text-[#3182ce]" />
            Loading categories and subcategories...
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="w-full space-y-6">
      {/* =====================================================
          PREMIUM PAGE HEADER
      ====================================================== */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Categories
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Organize and manage your business categories and subcategories.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={loadData}
            className="min-h-[40px] px-3.5 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-700 flex items-center justify-center gap-2 hover:bg-slate-50 transition shadow-xs"
          >
            <RefreshCw size={14} />
            Refresh
          </button>

          <button
            type="button"
            onClick={() => {
              clearMessages();
              setShowAddCategoryPanel((prev) => !prev);
              setEditingCategoryId(null);
            }}
            className="min-h-[40px] px-4 rounded-xl bg-[#3182ce] text-white text-xs font-bold flex items-center justify-center gap-2 hover:bg-blue-600 transition shadow-xs"
          >
            <Plus size={15} />
            Add Category
          </button>
        </div>
      </div>

      {/* =====================================================
          NOTIFICATIONS
      ====================================================== */}
      {success && (
        <div className="rounded-xl border border-emerald-100 bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-700">
          {success}
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-rose-100 bg-rose-50 px-4 py-3 text-xs font-bold text-rose-700">
          {error}
        </div>
      )}

      {/* =====================================================
          ADD CATEGORY PANEL
      ====================================================== */}
      {showAddCategoryPanel && (
        <div className="bg-white border border-slate-200/90 rounded-3xl p-5 sm:p-6 shadow-sm animate-fadeIn">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
            <div>
              <h3 className="text-base font-black text-slate-900">Add New Category</h3>
              <p className="text-xs text-slate-500 mt-0.5">Create a new business category.</p>
            </div>
            <button
              type="button"
              onClick={() => setShowAddCategoryPanel(false)}
              className="w-8 h-8 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-slate-200 transition"
            >
              <X size={16} />
            </button>
          </div>

          <form onSubmit={handleCreateCategory} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Category Name
              </label>
              <input
                type="text"
                value={newCategoryForm.name}
                onChange={(e) =>
                  setNewCategoryForm((prev) => ({ ...prev, name: e.target.value }))
                }
                placeholder="e.g. Automotive"
                className="w-full h-11 px-3.5 rounded-xl border border-slate-200 outline-none focus:border-[#3182ce] text-sm bg-white"
              />
            </div>

            <label className="flex items-center gap-3 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={newCategoryForm.isActive}
                onChange={(e) =>
                  setNewCategoryForm((prev) => ({ ...prev, isActive: e.target.checked }))
                }
                className="w-4 h-4 accent-[#3182ce] rounded"
              />
              <span className="text-xs font-bold text-slate-700">Active Category</span>
            </label>

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setShowAddCategoryPanel(false)}
                className="min-h-[38px] px-4 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50 transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="min-h-[38px] px-5 rounded-xl bg-[#3182ce] text-white text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-blue-600 transition disabled:opacity-50"
              >
                {saving ? <Loader2 size={14} className="animate-spin" /> : <Check size={14} />}
                Create Category
              </button>
            </div>
          </form>
        </div>
      )}

      {/* =====================================================
          PREMIUM UNIFIED SEARCH BAR
      ====================================================== */}
      <div className="relative w-full">
        <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search categories or subcategories..."
          className="w-full h-12 pl-11 pr-10 rounded-2xl border border-slate-200/90 text-xs sm:text-sm outline-none focus:border-[#3182ce] bg-white shadow-xs transition"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery("")}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 w-6 h-6 flex items-center justify-center rounded-full hover:bg-slate-100 transition"
          >
            <X size={15} />
          </button>
        )}
      </div>

      {/* =====================================================
          CATEGORIES & SUBCATEGORIES HIERARCHICAL LIST
      ====================================================== */}
      <div className="space-y-3.5">
        {categories.length === 0 ? (
          <div className="rounded-3xl border border-slate-200/80 bg-white p-12 text-center shadow-xs">
            <Folder size={40} className="mx-auto text-slate-300 mb-3 stroke-[1.5]" />
            <h3 className="text-base font-bold text-slate-800">No categories yet</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1 mb-5">
              Create your first business category to start organizing your subcategories.
            </p>
            <button
              type="button"
              onClick={() => setShowAddCategoryPanel(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#3182ce] text-white text-xs font-bold hover:bg-blue-600 transition shadow-xs"
            >
              <Plus size={15} /> Add Category
            </button>
          </div>
        ) : processedCategories.length === 0 ? (
          <div className="rounded-3xl border border-slate-200/80 bg-white p-12 text-center shadow-xs">
            <Search size={40} className="mx-auto text-slate-300 mb-3 stroke-[1.5]" />
            <h3 className="text-base font-bold text-slate-800">No matching results</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1">
              Try searching with a different category or subcategory name.
            </p>
          </div>
        ) : (
          processedCategories.map((category) => {
            const isExpanded =
              Boolean(expandedCategories[category.id]) || Boolean(searchQuery.trim());
            const isEditingCategory = editingCategoryId === category.id;
            const isAddingSub = addingSubcategoryId === category.id;
            const isMenuOpen = activeMenuId === `cat-${category.id}`;

            return (
              <div
                key={category.id}
                className="group rounded-2xl border border-slate-200/80 bg-white shadow-xs transition hover:border-slate-300 overflow-hidden"
              >
                {/* CATEGORY CARD HEADER (Folder icon removed) */}
                <div
                  className="p-4 sm:p-5 flex items-center justify-between gap-3 cursor-pointer select-none bg-white hover:bg-slate-50/50 transition"
                  onClick={() => toggleCategoryExpand(category.id)}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-7 h-7 rounded-lg bg-slate-100/80 flex items-center justify-center text-slate-500 shrink-0 transition">
                      {isExpanded ? <ChevronDown size={15} /> : <ChevronRight size={15} />}
                    </div>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="font-black text-slate-900 text-sm sm:text-base tracking-tight truncate">
                          {category.name}
                        </h4>
                        <span
                          className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                            category.isActive
                              ? "bg-emerald-50 text-emerald-600"
                              : "bg-slate-100 text-slate-500"
                          }`}
                        >
                          {category.isActive ? "Active" : "Inactive"}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-0.5 font-medium">
                        {category.subcategories.length} subcategor
                        {category.subcategories.length === 1 ? "y" : "ies"}
                      </p>
                    </div>
                  </div>

                  <div
                    className="relative flex items-center gap-2"
                    onClick={(e) => e.stopPropagation()}
                    ref={activeMenuId === `cat-${category.id}` ? menuRef : null}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setActiveMenuId(isMenuOpen ? null : `cat-${category.id}`)
                      }
                      aria-label="Category options"
                      className="w-9 h-9 rounded-xl border border-slate-200 bg-white text-slate-600 flex items-center justify-center hover:bg-slate-50 transition"
                    >
                      <MoreVertical size={16} />
                    </button>

                    {isMenuOpen && (
                      <div className="absolute right-0 top-11 z-20 w-44 rounded-2xl border border-slate-200 bg-white py-1.5 shadow-lg animate-fadeIn">
                        <button
                          type="button"
                          onClick={() => {
                            setActiveMenuId(null);
                            clearMessages();
                            setEditingCategoryId(category.id);
                            setShowAddCategoryPanel(false);
                            setEditCategoryForm({
                              name: category.name,
                              isActive: category.isActive !== false,
                            });
                          }}
                          className="w-full px-4 py-2 text-left text-xs font-bold text-slate-700 hover:bg-slate-50 flex items-center gap-2 transition"
                        >
                          <Pencil size={13} className="text-slate-400" />
                          Edit Category
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteCategory(category)}
                          disabled={deletingId === category.id}
                          className="w-full px-4 py-2 text-left text-xs font-bold text-rose-600 hover:bg-rose-50 flex items-center gap-2 transition disabled:opacity-50"
                        >
                          {deletingId === category.id ? (
                            <Loader2 size={13} className="animate-spin" />
                          ) : (
                            <Trash2 size={13} className="text-rose-500" />
                          )}
                          Delete Category
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* INLINE CATEGORY EDIT FORM */}
                {isEditingCategory && (
                  <div className="mx-4 mb-4 p-4 sm:p-5 rounded-2xl border border-blue-200/80 bg-blue-50/30 animate-fadeIn">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h5 className="text-xs font-black text-slate-900 uppercase tracking-wider">
                          Edit Category: {category.name}
                        </h5>
                        <p className="text-[11px] text-slate-500 mt-0.5">Update the category details below.</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setEditingCategoryId(null)}
                        className="w-7 h-7 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:text-slate-600 transition"
                      >
                        <X size={14} />
                      </button>
                    </div>

                    <form
                      onSubmit={(e) => handleUpdateCategory(e, category.id)}
                      className="space-y-3.5"
                    >
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Category Name
                        </label>
                        <input
                          type="text"
                          value={editCategoryForm.name}
                          onChange={(e) =>
                            setEditCategoryForm((prev) => ({ ...prev, name: e.target.value }))
                          }
                          className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-white outline-none focus:border-[#3182ce] text-sm"
                        />
                      </div>

                      <label className="flex items-center gap-2.5 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={editCategoryForm.isActive}
                          onChange={(e) =>
                            setEditCategoryForm((prev) => ({
                              ...prev,
                              isActive: e.target.checked,
                            }))
                          }
                          className="w-4 h-4 accent-[#3182ce] rounded"
                        />
                        <span className="text-xs font-bold text-slate-700">Active Category</span>
                      </label>

                      <div className="flex items-center justify-end gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => setEditingCategoryId(null)}
                          className="h-9 px-4 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-600 hover:bg-slate-50 transition"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          disabled={saving}
                          className="h-9 px-4 rounded-xl bg-[#3182ce] text-white text-xs font-bold flex items-center gap-1.5 hover:bg-blue-600 transition disabled:opacity-50"
                        >
                          {saving ? <Loader2 size={13} className="animate-spin" /> : <Check size={13} />}
                          Update Category
                        </button>
                      </div>
                    </form>
                  </div>
                )}

                {/* EXPANDED SUBCATEGORIES SECTION (2-Column Grid, No Card Style for Subcategories) */}
                {isExpanded && (
                  <div className="border-t border-slate-100 bg-slate-50/50 p-4 sm:p-5 space-y-3 animate-fadeIn">
                    <div className="flex items-center justify-between text-[11px] font-bold text-slate-400 uppercase tracking-wider px-1">
                      <span>Subcategories</span>
                    </div>

                    {category.matchingSubcategories.length === 0 ? (
                      <div className="py-6 px-4 rounded-2xl border border-dashed border-slate-200 bg-white text-center">
                        <p className="text-xs text-slate-500 font-medium">
                          No subcategories yet. Add the first subcategory under {category.name}.
                        </p>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {category.matchingSubcategories.map((sub) => {
                          const isEditingSub = editingSubcategoryId === sub.id;
                          const isSubMenuOpen = activeMenuId === `sub-${sub.id}`;

                          return (
                            <div key={sub.id} className="space-y-2 col-span-1">
                              {/* Subcategory Row (Clean layout without individual cards) */}
                              <div className="group flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg border border-slate-200/50 bg-white/80 hover:bg-white hover:border-slate-300 transition shadow-2xs">
                                <div className="flex items-center gap-2.5 min-w-0">
                                  <span className="text-slate-300 font-mono text-xs">└─</span>
                                  <div className="min-w-0">
                                    <div className="flex flex-wrap items-center gap-2">
                                      <h5 className="font-bold text-slate-900 text-xs sm:text-sm tracking-tight truncate">
                                        {sub.name}
                                      </h5>
                                      <span
                                        className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${
                                          sub.isActive
                                            ? "bg-emerald-50 text-emerald-600"
                                            : "bg-slate-100 text-slate-500"
                                        }`}
                                      >
                                        {sub.isActive ? "Active" : "Inactive"}
                                      </span>
                                    </div>
                                  </div>
                                </div>

                                <div
                                  className="relative flex items-center gap-2"
                                  ref={activeMenuId === `sub-${sub.id}` ? menuRef : null}
                                >
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setActiveMenuId(isSubMenuOpen ? null : `sub-${sub.id}`)
                                    }
                                    aria-label="Subcategory options"
                                    className="w-7 h-7 rounded-md border border-slate-200 bg-white text-slate-600 flex items-center justify-center hover:bg-slate-50 transition"
                                  >
                                    <MoreVertical size={14} />
                                  </button>

                                  {isSubMenuOpen && (
                                    <div className="absolute right-0 top-9 z-20 w-44 rounded-xl border border-slate-200 bg-white py-1.5 shadow-lg animate-fadeIn">
                                      <button
                                        type="button"
                                        onClick={() => {
                                          setActiveMenuId(null);
                                          clearMessages();
                                          setEditingSubcategoryId(sub.id);
                                          setEditSubcategoryForm({
                                            categoryId: String(sub.categoryId),
                                            name: sub.name,
                                            isActive: sub.isActive !== false,
                                          });
                                        }}
                                        className="w-full px-4 py-2 text-left text-xs font-bold text-slate-700 hover:bg-slate-50 flex items-center gap-2 transition"
                                      >
                                        <Pencil size={13} className="text-slate-400" />
                                        Edit Subcategory
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => handleDeleteSubcategory(sub)}
                                        disabled={deletingId === sub.id}
                                        className="w-full px-4 py-2 text-left text-xs font-bold text-rose-600 hover:bg-rose-50 flex items-center gap-2 transition disabled:opacity-50"
                                      >
                                        {deletingId === sub.id ? (
                                          <Loader2 size={13} className="animate-spin" />
                                        ) : (
                                          <Trash2 size={13} className="text-rose-500" />
                                        )}
                                        Delete Subcategory
                                      </button>
                                    </div>
                                  )}
                                </div>
                              </div>

                              {/* INLINE SUBCATEGORY EDIT FORM */}
                              {isEditingSub && (
                                <div className="p-4 rounded-xl border border-blue-200/80 bg-blue-50/40 animate-fadeIn space-y-3 col-span-full">
                                  <div className="flex items-center justify-between">
                                    <h6 className="text-xs font-black text-slate-900 uppercase tracking-wider">
                                      Edit Subcategory
                                    </h6>
                                    <button
                                      type="button"
                                      onClick={() => setEditingSubcategoryId(null)}
                                      className="w-7 h-7 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:text-slate-600 transition"
                                    >
                                      <X size={14} />
                                    </button>
                                  </div>

                                  <form
                                    onSubmit={(e) =>
                                      handleUpdateSubcategory(e, sub.id, category.id)
                                    }
                                    className="space-y-3"
                                  >
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                      <div>
                                        <label className="block text-[11px] font-bold text-slate-600 mb-1">
                                          Parent Category
                                        </label>
                                        <select
                                          value={editSubcategoryForm.categoryId}
                                          onChange={(e) =>
                                            setEditSubcategoryForm((prev) => ({
                                              ...prev,
                                              categoryId: e.target.value,
                                            }))
                                          }
                                          className="w-full h-9 px-2.5 rounded-lg border border-slate-200 bg-white text-xs outline-none focus:border-[#3182ce]"
                                        >
                                          {categories.map((cat) => (
                                            <option key={cat.id} value={cat.id}>
                                              {cat.name}
                                            </option>
                                          ))}
                                        </select>
                                      </div>

                                      <div>
                                        <label className="block text-[11px] font-bold text-slate-600 mb-1">
                                          Subcategory Name
                                        </label>
                                        <input
                                          type="text"
                                          value={editSubcategoryForm.name}
                                          onChange={(e) =>
                                            setEditSubcategoryForm((prev) => ({
                                              ...prev,
                                              name: e.target.value,
                                            }))
                                          }
                                          className="w-full h-9 px-2.5 rounded-lg border border-slate-200 bg-white text-xs outline-none focus:border-[#3182ce]"
                                        />
                                      </div>
                                    </div>

                                    <label className="flex items-center gap-2 cursor-pointer select-none">
                                      <input
                                        type="checkbox"
                                        checked={editSubcategoryForm.isActive}
                                        onChange={(e) =>
                                          setEditSubcategoryForm((prev) => ({
                                            ...prev,
                                            isActive: e.target.checked,
                                          }))
                                        }
                                        className="w-3.5 h-3.5 accent-[#3182ce] rounded"
                                      />
                                      <span className="text-[11px] font-bold text-slate-700">
                                        Active Subcategory
                                      </span>
                                    </label>

                                    <div className="flex items-center justify-end gap-2 pt-1">
                                      <button
                                        type="button"
                                        onClick={() => setEditingSubcategoryId(null)}
                                        className="h-8 px-3 rounded-lg border border-slate-200 bg-white text-xs font-bold text-slate-600 hover:bg-slate-50 transition"
                                      >
                                        Cancel
                                      </button>
                                      <button
                                        type="submit"
                                        disabled={saving}
                                        className="h-8 px-3 rounded-lg bg-[#3182ce] text-white text-xs font-bold flex items-center gap-1 hover:bg-blue-600 transition disabled:opacity-50"
                                      >
                                        {saving ? <Loader2 size={12} className="animate-spin" /> : <Check size={12} />}
                                        Update Subcategory
                                      </button>
                                    </div>
                                  </form>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {/* INLINE ADD SUBCATEGORY FORM OR BUTTON */}
                    {isAddingSub ? (
                      <div className="mt-3 p-4 sm:p-5 rounded-2xl border border-blue-200/80 bg-blue-50/40 animate-fadeIn space-y-3.5">
                        <div className="flex items-center justify-between">
                          <h6 className="text-xs font-black text-slate-900 uppercase tracking-wider">
                            Add Subcategory to {category.name}
                          </h6>
                          <button
                            type="button"
                            onClick={() => setAddingSubcategoryId(null)}
                            className="w-7 h-7 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:text-slate-600 transition"
                          >
                            <X size={14} />
                          </button>
                        </div>

                        <form
                          onSubmit={(e) => handleCreateSubcategory(e, category.id)}
                          className="space-y-3.5"
                        >
                          <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">
                              Subcategory Name
                            </label>
                            <input
                              type="text"
                              value={newSubcategoryForm.name}
                              onChange={(e) =>
                                setNewSubcategoryForm((prev) => ({
                                  ...prev,
                                  name: e.target.value,
                                }))
                              }
                              placeholder="e.g. Car Repair"
                              className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-white outline-none focus:border-[#3182ce] text-sm"
                            />
                          </div>

                          <label className="flex items-center gap-2.5 cursor-pointer select-none">
                            <input
                              type="checkbox"
                              checked={newSubcategoryForm.isActive}
                              onChange={(e) =>
                                setNewSubcategoryForm((prev) => ({
                                  ...prev,
                                  isActive: e.target.checked,
                                }))
                              }
                              className="w-4 h-4 accent-[#3182ce] rounded"
                            />
                            <span className="text-xs font-bold text-slate-700">Active Subcategory</span>
                          </label>

                          <div className="flex items-center justify-end gap-2 pt-1">
                            <button
                              type="button"
                              onClick={() => setAddingSubcategoryId(null)}
                              className="h-9 px-4 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-600 hover:bg-slate-50 transition"
                            >
                              Cancel
                            </button>
                            <button
                              type="submit"
                              disabled={saving}
                              className="h-9 px-4 rounded-xl bg-[#3182ce] text-white text-xs font-bold flex items-center gap-1.5 hover:bg-blue-600 transition disabled:opacity-50"
                            >
                              {saving ? <Loader2 size={13} className="animate-spin" /> : <Check size={13} />}
                              Create Subcategory
                            </button>
                          </div>
                        </form>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          clearMessages();
                          setAddingSubcategoryId(category.id);
                          setNewSubcategoryForm({ name: "", isActive: true });
                        }}
                        className="mt-3 w-full min-h-[40px] px-4 rounded-xl border border-dashed border-slate-300 text-xs font-bold text-[#3182ce] hover:bg-blue-50/50 flex items-center justify-center gap-1.5 transition"
                      >
                        <Plus size={14} />
                        + Add Subcategory
                      </button>
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </section>
  );
}
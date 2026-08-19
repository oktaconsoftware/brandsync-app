"use client";

import { useEffect, useRef, useState } from "react";
import {
  CalendarDays,
  Upload,
  Plus,
  Trash2,
  Loader2,
  Download ,
  X,
  CheckCircle2,
  Pencil,
} from "lucide-react";

export default function FestivalSync() {
  const currentYear = new Date().getFullYear();

  const fileInputRef = useRef(null);

  const [year, setYear] = useState(currentYear);
  const [festivals, setFestivals] = useState([]);

  const [loading, setLoading] = useState(false);
  const [importing, setImporting] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [editingFestival, setEditingFestival] = useState(null);

  const [form, setForm] = useState({
    name: "",
    festivalDate: "",
    year: currentYear,
    type: "Festival",
    greeting: "",
  });

  useEffect(() => {
    loadFestivals(year);
  }, [year]);

  function clearMessages() {
    setMessage("");
    setError("");
  }

  async function loadFestivals(selectedYear) {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `/api/brandpost/festivals?year=${selectedYear}`,
        {
          credentials: "same-origin",
          cache: "no-store",
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.error || "Failed to load festivals"
        );
      }

      setFestivals(data.festivals || []);
    } catch (err) {
      console.error("LOAD FESTIVALS ERROR:", err);

      setError(
        err?.message || "Failed to load festivals"
      );
    } finally {
      setLoading(false);
    }
  }

  function openAddForm() {
    clearMessages();

    setEditingFestival(null);

    setForm({
      name: "",
      festivalDate: "",
      year,
      type: "Festival",
      greeting: "",
    });

    setShowForm(true);
  }

  function openEditForm(festival) {
    clearMessages();

    setEditingFestival(festival);

    setForm({
      name: festival.name || "",
      festivalDate: festival.festivalDate || "",
      year: festival.year || year,
      type: festival.type || "Festival",
      greeting: festival.greeting || "",
    });

    setShowForm(true);
  }

  function closeForm() {
    if (saving) return;

    setShowForm(false);
    setEditingFestival(null);
  }

  function handleFormChange(e) {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (name === "festivalDate" && value) {
      const selectedDate = new Date(
        `${value}T00:00:00`
      );

      if (!Number.isNaN(selectedDate.getTime())) {
        setForm((prev) => ({
          ...prev,
          festivalDate: value,
          year: selectedDate.getFullYear(),
        }));
      }
    }
  }

  async function saveFestival(e) {
    e.preventDefault();

    try {
      setSaving(true);
      clearMessages();

      const name = form.name.trim();

      if (!name) {
        throw new Error(
          "Festival name is required"
        );
      }

      if (!form.festivalDate) {
        throw new Error(
          "Festival date is required"
        );
      }

      const selectedDate = new Date(
        `${form.festivalDate}T00:00:00`
      );

      if (
        Number.isNaN(
          selectedDate.getTime()
        )
      ) {
        throw new Error(
          "Invalid festival date"
        );
      }

      const payload = {
        name,
        festivalDate: form.festivalDate,
        year: selectedDate.getFullYear(),
        type: form.type || "Festival",
        greeting:
          form.greeting.trim() || null,
      };

      const url = editingFestival
        ? `/api/brandpost/festivals/${editingFestival.id}`
        : "/api/brandpost/festivals/create";

      const method = editingFestival
        ? "PUT"
        : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type":
            "application/json",
        },
        credentials: "same-origin",
        body: JSON.stringify(payload),
      });

      const data =
        await response.json();

      if (
        !response.ok ||
        !data.success
      ) {
        throw new Error(
          data.error ||
            (
              editingFestival
                ? "Failed to update festival"
                : "Failed to add festival"
            )
        );
      }

      setMessage(
        editingFestival
          ? `${name} updated successfully.`
          : `${name} added successfully.`
      );

      setShowForm(false);
      setEditingFestival(null);

      await loadFestivals(
        selectedDate.getFullYear()
      );
    } catch (err) {
      console.error(
        "SAVE FESTIVAL ERROR:",
        err
      );

      setError(
        err?.message ||
          "Failed to save festival"
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleJsonImport(event) {
    const file =
      event.target.files?.[0];

    if (!file) return;

    try {
      setImporting(true);
      clearMessages();

      if (
        !file.name
          .toLowerCase()
          .endsWith(".json")
      ) {
        throw new Error(
          "Please select a JSON file."
        );
      }

      const text =
        await file.text();

      let json;

      try {
        json = JSON.parse(text);
      } catch {
        throw new Error(
          "Invalid JSON file."
        );
      }

      if (!Array.isArray(json)) {
        throw new Error(
          "JSON must contain an array."
        );
      }

      const response =
        await fetch(
          "/api/brandpost/festivals/import",
          {
            method: "POST",
            headers: {
              "Content-Type":
                "application/json",
            },
            credentials:
              "same-origin",
            body: JSON.stringify(
              json
            ),
          }
        );

      const data =
        await response.json();

      if (
        !response.ok ||
        !data.success
      ) {
        throw new Error(
          data.error ||
            "Festival import failed"
        );
      }

      setMessage(
        `Import completed: ${data.inserted || 0} added, ${data.updated || 0} updated, ${data.skipped || 0} skipped.`
      );

      await loadFestivals(year);
    } catch (err) {
      console.error(
        "IMPORT FESTIVAL ERROR:",
        err
      );

      setError(
        err?.message ||
          "Festival import failed"
      );
    } finally {
      setImporting(false);

      if (fileInputRef.current) {
        fileInputRef.current.value =
          "";
      }
    }
  }

  async function exportFestivals() {
  try {
    clearMessages();

    const response = await fetch(
      `/api/brandpost/festivals/export?year=${year}`,
      {
        credentials: "same-origin",
      }
    );

    if (!response.ok) {
      const data = await response
        .json()
        .catch(() => null);

      throw new Error(
        data?.error ||
          "Failed to export festivals"
      );
    }

    const blob =
      await response.blob();

    const url =
      window.URL.createObjectURL(
        blob
      );

    const link =
      document.createElement("a");

    link.href = url;

    link.download =
      `brandsync-festivals-${year}.json`;

    document.body.appendChild(link);

    link.click();

    link.remove();

    window.URL.revokeObjectURL(url);

    setMessage(
      `Festival calendar for ${year} exported successfully.`
    );
  } catch (err) {
    console.error(
      "EXPORT ERROR:",
      err
    );

    setError(
      err?.message ||
        "Failed to export festivals"
    );
  }
}

  async function deleteFestival(
    id,
    name
  ) {
    const confirmed =
      window.confirm(
        `Delete "${name}"? This cannot be undone.`
      );

    if (!confirmed) return;

    try {
      setDeletingId(id);
      clearMessages();

      const response =
        await fetch(
          `/api/brandpost/festivals/${id}`,
          {
            method: "DELETE",
            credentials:
              "same-origin",
          }
        );

      const data =
        await response.json();

      if (
        !response.ok ||
        !data.success
      ) {
        throw new Error(
          data.error ||
            "Failed to delete festival"
        );
      }

      setFestivals((prev) =>
        prev.filter(
          (item) =>
            item.id !== id
        )
      );

      setMessage(
        `${name} deleted successfully.`
      );
    } catch (err) {
      console.error(
        "DELETE FESTIVAL ERROR:",
        err
      );

      setError(
        err?.message ||
          "Failed to delete festival"
      );
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <section className="bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden">

      {/* HEADER */}
      <div className="p-5 sm:p-6 border-b border-slate-200">

        <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-5">

          <div className="flex items-center gap-3">

            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 grid place-items-center">
              <CalendarDays size={19} />
            </div>

            <div>
              <h2 className="text-lg font-extrabold text-slate-900">
                Festival Calendar
              </h2>

              <p className="text-xs text-slate-500 mt-1">
                Manage BrandSync festival dates.
              </p>
            </div>

          </div>

          <div className="flex flex-col sm:flex-row gap-2">

            <select
              value={year}
              onChange={(e) =>
                setYear(
                  Number(e.target.value)
                )
              }
              className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-100"
            >
              {[
                currentYear - 1,
                currentYear,
                currentYear + 1,
                currentYear + 2,
              ].map((item) => (
                <option
                  key={item}
                  value={item}
                >
                  {item}
                </option>
              ))}
            </select>

            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              hidden
              onChange={
                handleJsonImport
              }
            />

            <button
  type="button"
  onClick={exportFestivals}
  className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 text-sm font-bold hover:bg-slate-50 transition flex items-center justify-center gap-2"
>
  <Download size={15} />
  Export JSON
</button>

            <button
              type="button"
              onClick={() =>
                fileInputRef.current?.click()
              }
              disabled={importing}
              className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 text-sm font-bold hover:bg-slate-50 disabled:opacity-50 transition flex items-center justify-center gap-2"
            >
              {importing ? (
                <Loader2
                  size={15}
                  className="animate-spin"
                />
              ) : (
                <Upload size={15} />
              )}

              {importing
                ? "Importing..."
                : "Import JSON"}
            </button>

            <button
              type="button"
              onClick={
                openAddForm
              }
              className="px-4 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-bold hover:bg-black transition flex items-center justify-center gap-2"
            >
              <Plus size={15} />
              Add Festival
            </button>

          </div>
        </div>

        {/* SUCCESS MESSAGE */}
        {message && (
          <div className="mt-4 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-700 px-4 py-3 text-xs font-semibold flex items-center gap-2">
            <CheckCircle2
              size={15}
            />
            {message}
          </div>
        )}

        {/* ERROR MESSAGE */}
        {error && (
          <div className="mt-4 rounded-xl bg-rose-50 border border-rose-100 text-rose-700 px-4 py-3 text-xs font-semibold">
            {error}
          </div>
        )}

      </div>

      {/* ADD / EDIT FORM */}
      {showForm && (
        <div className="p-5 sm:p-6 bg-slate-50 border-b border-slate-200">

          <div className="flex items-center justify-between mb-5">

            <div>
              <h3 className="text-sm font-extrabold text-slate-900">
                {editingFestival
                  ? "Edit Festival"
                  : "Add Festival"}
              </h3>

              <p className="text-xs text-slate-500 mt-1">
                {editingFestival
                  ? "Update festival information."
                  : "Add a festival manually."}
              </p>
            </div>

            <button
              type="button"
              onClick={
                closeForm
              }
              disabled={saving}
              className="w-8 h-8 rounded-lg bg-white border border-slate-200 grid place-items-center text-slate-500 hover:text-slate-900"
            >
              <X size={15} />
            </button>

          </div>

          <form
            onSubmit={saveFestival}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >

            {/* NAME */}
            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1.5">
                Festival Name
              </label>

              <input
                name="name"
                value={form.name}
                onChange={
                  handleFormChange
                }
                placeholder="Diwali"
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* DATE */}
            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1.5">
                Festival Date
              </label>

              <input
                type="date"
                name="festivalDate"
                value={
                  form.festivalDate
                }
                onChange={
                  handleFormChange
                }
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* YEAR */}
            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1.5">
                Year
              </label>

              <input
                value={form.year}
                readOnly
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-100 text-sm text-slate-500"
              />
            </div>

            {/* TYPE */}
            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1.5">
                Type
              </label>

              <select
                name="type"
                value={form.type}
                onChange={
                  handleFormChange
                }
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-100"
              >
                <option value="Festival">
                  Festival
                </option>

                <option value="National">
                  National
                </option>

                <option value="Religious">
                  Religious
                </option>

                <option value="Cultural">
                  Cultural
                </option>

                <option value="Regional">
                  Regional
                </option>
              </select>
            </div>

            {/* GREETING */}
            <div className="md:col-span-2">

              <label className="block text-[11px] font-bold text-slate-600 mb-1.5">
                Greeting
              </label>

              <textarea
                name="greeting"
                value={
                  form.greeting
                }
                onChange={
                  handleFormChange
                }
                rows={3}
                placeholder="Warm wishes for a happy and prosperous Diwali."
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-100"
              />

            </div>

            {/* ACTIONS */}
            <div className="md:col-span-2 flex justify-end gap-2">

              <button
                type="button"
                onClick={
                  closeForm
                }
                disabled={saving}
                className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-bold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={saving}
                className="px-5 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-bold disabled:opacity-50 flex items-center gap-2"
              >
                {saving && (
                  <Loader2
                    size={15}
                    className="animate-spin"
                  />
                )}

                {saving
                  ? "Saving..."
                  : editingFestival
                    ? "Update Festival"
                    : "Add Festival"}
              </button>

            </div>

          </form>
        </div>
      )}

      {/* TABLE HEADER */}
      <div className="hidden md:grid grid-cols-[1fr_150px_120px_120px] px-5 sm:px-6 py-3 bg-slate-50 border-b border-slate-200 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
        <div>Festival</div>
        <div>Date</div>
        <div>Type</div>
        <div>Actions</div>
      </div>

      {/* FESTIVAL LIST */}
      <div>

        {loading ? (
          <div className="p-10 text-center text-sm text-slate-400">

            <Loader2
              size={22}
              className="mx-auto animate-spin mb-2"
            />

            Loading festivals...

          </div>
        ) : festivals.length === 0 ? (

          <div className="p-10 text-center">

            <CalendarDays
              size={32}
              className="mx-auto text-slate-300"
            />

            <p className="text-sm font-bold text-slate-700 mt-3">
              No festivals found for{" "}
              {year}
            </p>

            <p className="text-xs text-slate-400 mt-1">
              Import a JSON file or add a festival manually.
            </p>

          </div>

        ) : (

          <div className="max-h-[520px] overflow-y-auto">

            {festivals.map(
              (festival) => (

                <div
                  key={festival.id}
                  className="grid grid-cols-1 md:grid-cols-[1fr_150px_120px_120px] gap-3 md:gap-0 px-5 sm:px-6 py-4 border-b border-slate-100 last:border-b-0"
                >

                  {/* NAME */}
                  <div className="min-w-0">

                    <div className="text-sm font-bold text-slate-800 truncate">
                      {festival.name}
                    </div>

                    {festival.greeting && (
                      <div className="text-[11px] text-slate-400 mt-1 break-words md:truncate max-w-[450px]">
                        {festival.greeting}
                      </div>
                    )}

                  </div>

                  {/* DATE */}
                  <div className="text-xs text-slate-500 flex items-center">
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider md:hidden mr-1.5">Date:</span>
                    {festival.festivalDate}
                  </div>

                  {/* TYPE */}
                  <div className="text-xs text-slate-500 capitalize flex items-center">
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider md:hidden mr-1.5">Type:</span>
                    <span className="inline-flex items-center px-2 py-0.5 md:p-0 bg-slate-100 md:bg-transparent text-slate-650 md:text-slate-500 rounded text-[10px] md:text-xs font-semibold md:font-normal">
                      {festival.type || "Festival"}
                    </span>
                  </div>

                  {/* ACTIONS */}
                  <div className="flex items-center gap-2">

                    <button
                      type="button"
                      onClick={() =>
                        openEditForm(
                          festival
                        )
                      }
                      className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 grid place-items-center cursor-pointer"
                      title="Edit festival"
                    >
                      <Pencil
                        size={14}
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        deleteFestival(
                          festival.id,
                          festival.name
                        )
                      }
                      disabled={
                        deletingId ===
                        festival.id
                      }
                      className="w-8 h-8 rounded-lg bg-rose-50 text-rose-500 hover:bg-rose-100 grid place-items-center disabled:opacity-50 cursor-pointer"
                      title="Delete festival"
                    >
                      {deletingId ===
                      festival.id ? (
                        <Loader2
                          size={14}
                          className="animate-spin"
                        />
                      ) : (
                        <Trash2
                          size={14}
                        />
                      )}
                    </button>

                  </div>

                </div>

              )
            )}

          </div>

        )}

      </div>

      {/* FOOTER */}
      <div className="px-5 sm:px-6 py-3 bg-slate-50 border-t border-slate-200">
        <p className="text-[10px] text-slate-400">
          BrandSync stores festival dates in your database. The daily post system will automatically use the festival matching today's date.
        </p>
      </div>

    </section>
  );
}
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { saveBusiness } from "@/lib/storage";

export default function SetupPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    reviewLink: "",
    whatsapp: "",
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.name || !form.reviewLink || !form.whatsapp) {
      alert("Please fill all fields");
      return;
    }

    saveBusiness(form);
    router.push("/dashboard");
  }

  return (
    <div className="max-w-xl mx-auto py-24 px-6">
      <h1 className="text-3xl font-bold mb-6">
        Set up your business
      </h1>

      <p className="text-slate-600 mb-10">
        This takes less than 2 minutes. You can change it later.
      </p>

      <form onSubmit={handleSubmit} className="space-y-5">
        <input
          name="name"
          placeholder="Business name"
          className="w-full border rounded p-3"
          value={form.name}
          onChange={handleChange}
        />

        <input
          name="reviewLink"
          placeholder="Google review link"
          className="w-full border rounded p-3"
          value={form.reviewLink}
          onChange={handleChange}
        />

        <input
          name="whatsapp"
          placeholder="Business WhatsApp number (91XXXXXXXXXX)"
          className="w-full border rounded p-3"
          value={form.whatsapp}
          onChange={handleChange}
        />

        <button
          type="submit"
          className="w-full bg-[#1FD8E6] text-white py-3 rounded font-semibold"
        >
          Save & Go to Dashboard
        </button>
      </form>
    </div>
  );
}

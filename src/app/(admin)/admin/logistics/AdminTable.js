"use client";
import { useState } from "react";

export default function AdminTable({ initialData }) {
  const [data, setData] = useState(initialData);

  const toggleStatus = async (businessId, field, currentValue) => {
    const newValue = !currentValue;
    
    // Update UI instantly
    setData(prev => prev.map(b => b.id === businessId ? { ...b, [field]: newValue } : b));

    // Update Database
    await fetch("/api/admin/logistics", {
      method: "POST",
      body: JSON.stringify({ businessId, field, value: newValue }),
    });
  };

  return (
    <div className="bg-white rounded-[32px] border border-slate-200 overflow-hidden shadow-sm">
      <table className="w-full text-left">
        <thead className="bg-slate-50 border-b border-slate-100">
          <tr>
            <th className="p-4 text-[12px] font-semibold text-slate-400">business name</th>
            <th className="p-4 text-[12px] font-semibold text-slate-400">pvc stand</th>
            <th className="p-4 text-[12px] font-semibold text-slate-400">smart card</th>
            <th className="p-4 text-[12px] font-semibold text-slate-400">onboarding</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {data.map((b) => (
            <tr key={b.id}>
              <td className="p-4 text-[14px] font-semibold text-slate-900">{b.name}</td>
              <td className="p-4">
                <StatusToggle checked={b.isPrinting} onClick={() => toggleStatus(b.id, 'isPrinting', b.isPrinting)} />
              </td>
              <td className="p-4">
                <StatusToggle checked={b.isEncoded} onClick={() => toggleStatus(b.id, 'isEncoded', b.isEncoded)} />
              </td>
              <td className="p-4">
                <StatusToggle checked={b.isOnboarded} onClick={() => toggleStatus(b.id, 'isOnboarded', b.isOnboarded)} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function StatusToggle({ checked, onClick }) {
  return (
    <button 
      onClick={onClick}
      className={`px-3 py-1 rounded-full text-[10px] font-bold transition-all ${
        checked ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-400'
      }`}
    >
      {checked ? 'completed' : 'pending'}
    </button>
  );
}
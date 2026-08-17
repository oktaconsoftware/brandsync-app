"use client";

import { useState } from "react";
import { Ticket, Clock, PlayCircle, Hourglass, CheckCircle2, Pencil, X, Save } from "lucide-react";

export default function SupportOverviewSection({ data, onRefresh, onSelectTab, showToast }) {
  const { stats, tickets } = data || {};
  
  const [editingTicketId, setEditingTicketId] = useState(null);
  const [inlineStatus, setInlineStatus] = useState("open");
  const [updatingTicketId, setUpdatingTicketId] = useState(null);

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case "open":
        return "bg-amber-100 text-amber-800 border border-amber-200";
      case "started":
        return "bg-blue-100 text-blue-800 border border-blue-200";
      case "in_process":
        return "bg-purple-100 text-purple-800 border border-purple-200";
      case "closed":
        return "bg-emerald-100 text-emerald-800 border border-emerald-200";
      default:
        return "bg-gray-100 text-gray-800 border border-gray-200";
    }
  };

  const handleInlineSave = async (ticketId) => {
    setUpdatingTicketId(ticketId);
    try {
      const res = await fetch(`/api/support/tickets/${ticketId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: inlineStatus }),
      });
      const responseData = await res.json();
      if (!res.ok) throw new Error(responseData.error || "Failed to update ticket status");
      
      showToast(`Ticket ${ticketId} updated to ${inlineStatus.replace("_", " ")}`);
      setEditingTicketId(null);
      onRefresh();
    } catch (err) {
      showToast(err.message, "error");
    } finally {
      setUpdatingTicketId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* 5 Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-5">
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500 font-medium">Total Tickets</p>
            <h3 className="text-2xl font-bold text-gray-800 mt-1">{stats?.total || 0}</h3>
          </div>
          <div className="w-10 h-10 rounded-xl bg-slate-50 text-slate-700 flex items-center justify-center text-lg flex-shrink-0">
            <Ticket />
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500 font-medium">Open</p>
            <h3 className="text-2xl font-bold text-amber-600 mt-1">{stats?.open || 0}</h3>
          </div>
          <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center text-lg flex-shrink-0">
            <Clock />
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500 font-medium">Started</p>
            <h3 className="text-2xl font-bold text-blue-600 mt-1">{stats?.started || 0}</h3>
          </div>
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center text-lg flex-shrink-0">
            <PlayCircle />
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500 font-medium">In Process</p>
            <h3 className="text-2xl font-bold text-purple-600 mt-1">{stats?.in_process || 0}</h3>
          </div>
          <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center text-lg flex-shrink-0">
            <Hourglass />
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500 font-medium">Closed</p>
            <h3 className="text-2xl font-bold text-emerald-600 mt-1">{stats?.closed || 0}</h3>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center text-lg flex-shrink-0">
            <CheckCircle2 />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <h3 className="font-bold text-gray-800 text-sm md:text-base">Recent Assigned Tickets</h3>
          <button 
            onClick={() => onSelectTab("tickets")}
            className="text-xs text-blue-600 font-semibold hover:underline cursor-pointer"
          >
            View All →
          </button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                <th className="px-6 py-3">ID</th>
                <th className="px-6 py-3">Subject & Message</th>
                <th className="px-6 py-3">Category</th>
                <th className="px-6 py-3">Priority</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3">Created At</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 text-sm">
              {tickets?.slice(0, 5).map((t) => {
                const isEditing = editingTicketId === t.id;

                return (
                  <tr key={t.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-semibold text-gray-600">{t.id}</td>
                    <td className="px-6 py-4 max-w-xs">
                      <p className="font-semibold text-gray-800">{t.subject}</p>
                      <p className="text-xs text-gray-500 truncate mt-0.5">{t.message}</p>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 whitespace-nowrap">
                        {t.category}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-xs font-medium text-gray-700 capitalize">{t.priority}</span>
                    </td>
                    
                    <td className="px-6 py-4">
                      {isEditing ? (
                        <select
                          value={inlineStatus}
                          onChange={(e) => setInlineStatus(e.target.value)}
                          className="px-3 py-1.5 border border-blue-400 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-blue-600 bg-white shadow-sm"
                        >
                          <option value="open">Open</option>
                          <option value="started">Started</option>
                          <option value="in_process">In Process</option>
                          <option value="closed">Closed</option>
                        </select>
                      ) : (
                        <span className={`text-xs px-2.5 py-1 rounded-full font-medium whitespace-nowrap capitalize ${getStatusBadgeClass(t.status)}`}>
                          {t.status.replace("_", " ")}
                        </span>
                      )}
                    </td>

                    <td className="px-6 py-4 text-xs text-gray-500 whitespace-nowrap">
                      {new Date(t.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
                    </td>

                    <td className="px-6 py-4 text-right">
                      {isEditing ? (
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleInlineSave(t.id)}
                            disabled={updatingTicketId === t.id}
                            className="inline-flex items-center gap-1 px-3 py-1.5 bg-blue-600 text-white rounded-lg text-xs font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 cursor-pointer shadow-sm"
                          >
                            <Save size={13} />
                            {updatingTicketId === t.id ? "Saving..." : "Save"}
                          </button>
                          <button
                            onClick={() => setEditingTicketId(null)}
                            className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
                            title="Cancel"
                          >
                            <X size={16} />
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => {
                            setEditingTicketId(t.id);
                            setInlineStatus(t.status);
                          }}
                          className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors inline-flex items-center justify-center cursor-pointer"
                          title="Edit Ticket Status"
                        >
                          <Pencil size={16} />
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
              {(!tickets || tickets.length === 0) && (
                <tr>
                  <td colSpan="7" className="px-6 py-12 text-center text-gray-500 text-sm">
                    No support tickets assigned to you.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
"use client";

import { useState } from "react";
import { Search, Pencil, X, ShieldAlert, FolderOpen, Terminal } from "lucide-react";
import TicketDetails from "./TicketDetails";
import TicketActions from "./TicketActions";

const themeStyles = {
  general: {
    container: "bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden",
    header: "p-4 md:p-6 border-b border-gray-200 flex flex-col sm:flex-row gap-4 items-center justify-between",
    searchInput: "w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none",
    selectFilter: "w-full sm:w-auto px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none bg-white",
    th: "px-6 py-3 bg-gray-50 text-xs font-semibold text-gray-500 uppercase tracking-wider",
    td: "px-6 py-4",
    tr: "hover:bg-gray-50 transition-colors border-b border-gray-100",
    badgeCategory: "text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 whitespace-nowrap border border-blue-100",
    modalCard: "bg-white rounded-2xl shadow-xl border border-gray-100 p-6 space-y-6 max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-200",
    modalHeader: "flex items-center justify-between border-b border-gray-100 pb-3",
    modalTitle: "text-base font-bold text-gray-800",
    editBtn: "p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors inline-flex items-center justify-center cursor-pointer",
    badges: {
      open: "bg-amber-100 text-amber-800 border border-amber-200",
      started: "bg-blue-100 text-blue-800 border border-blue-200",
      in_process: "bg-purple-100 text-purple-800 border border-purple-200",
      closed: "bg-emerald-100 text-emerald-800 border border-emerald-200"
    }
  },
  software: {
    container: "bg-white border border-indigo-100 rounded-2xl shadow-sm overflow-hidden",
    header: "p-4 md:p-6 border-b border-indigo-100 flex flex-col sm:flex-row gap-4 items-center justify-between bg-indigo-50/10",
    searchInput: "w-full pl-9 pr-4 py-2 border border-indigo-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none bg-white",
    selectFilter: "w-full sm:w-auto px-4 py-2 border border-indigo-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none bg-white",
    th: "px-6 py-3 bg-slate-50 text-xs font-bold text-indigo-950 uppercase tracking-wider",
    td: "px-6 py-4",
    tr: "hover:bg-indigo-50/20 transition-colors border-b border-indigo-50/50",
    badgeCategory: "text-xs font-semibold px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 whitespace-nowrap border border-indigo-100/50",
    modalCard: "bg-white rounded-3xl shadow-2xl border border-indigo-50 p-6 space-y-6 max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-200",
    modalHeader: "flex items-center justify-between border-b border-indigo-55 pb-3",
    modalTitle: "text-base font-bold text-indigo-950",
    editBtn: "p-2 text-indigo-500 hover:text-indigo-700 hover:bg-indigo-50 rounded-lg transition-colors inline-flex items-center justify-center cursor-pointer",
    badges: {
      open: "bg-amber-50 text-amber-700 border border-amber-200/55",
      started: "bg-blue-50 text-blue-700 border border-blue-200/55",
      in_process: "bg-indigo-50/60 text-indigo-700 border border-indigo-200/55",
      closed: "bg-emerald-50 text-emerald-700 border border-emerald-200/55"
    }
  },
  technical: {
    container: "bg-slate-900 border border-slate-800 rounded-xl overflow-hidden font-mono text-slate-350 shadow-xl",
    header: "p-4 md:p-6 border-b border-slate-800 flex flex-col sm:flex-row gap-4 items-center justify-between bg-slate-950/40",
    searchInput: "w-full pl-9 pr-4 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-emerald-400 focus:ring-1 focus:ring-emerald-500 focus:outline-none font-mono placeholder-slate-655",
    selectFilter: "w-full sm:w-auto px-4 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-emerald-400 focus:ring-1 focus:ring-emerald-500 focus:outline-none font-mono",
    th: "px-6 py-3 bg-slate-950/60 text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-800",
    td: "px-6 py-4",
    tr: "hover:bg-slate-950/30 transition-colors border-b border-slate-800/80",
    badgeCategory: "text-xs font-bold px-2 py-0.5 rounded bg-slate-950 text-emerald-400 border border-emerald-950 whitespace-nowrap",
    modalCard: "bg-slate-900 rounded-xl shadow-2xl border border-slate-800 p-6 space-y-6 max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-200 text-slate-350 font-mono",
    modalHeader: "flex items-center justify-between border-b border-slate-800 pb-3",
    modalTitle: "text-base font-bold text-emerald-400 flex items-center gap-2",
    editBtn: "p-2 text-slate-500 hover:text-emerald-400 hover:bg-slate-950 rounded-lg transition-all inline-flex items-center justify-center cursor-pointer border border-transparent hover:border-slate-800",
    badges: {
      open: "bg-slate-950 text-amber-500 border border-amber-900/50",
      started: "bg-slate-950 text-blue-400 border border-blue-900/50",
      in_process: "bg-slate-950 text-purple-400 border border-purple-900/50",
      closed: "bg-slate-950 text-emerald-400 border border-emerald-900/50"
    }
  },
  finance: {
    container: "bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden",
    header: "p-4 md:p-6 border-b border-slate-200 flex flex-col sm:flex-row gap-4 items-center justify-between bg-slate-50/20",
    searchInput: "w-full pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-teal-600 focus:outline-none bg-white",
    selectFilter: "w-full sm:w-auto px-4 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-teal-600 focus:outline-none bg-white",
    th: "px-6 py-3 bg-slate-50/80 text-xs font-semibold text-slate-500 uppercase tracking-wider",
    td: "px-6 py-4",
    tr: "hover:bg-slate-50 transition-colors border-b border-slate-100",
    badgeCategory: "text-xs font-semibold px-2.5 py-1 rounded-full bg-teal-50 text-teal-700 whitespace-nowrap border border-teal-100",
    modalCard: "bg-white rounded-2xl shadow-2xl border border-slate-200 p-6 space-y-6 max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-200",
    modalHeader: "flex items-center justify-between border-b border-slate-200 pb-3",
    modalTitle: "text-base font-bold text-slate-850",
    editBtn: "p-2 text-slate-500 hover:text-teal-650 hover:bg-teal-50 rounded-lg transition-colors inline-flex items-center justify-center cursor-pointer",
    badges: {
      open: "bg-amber-100 text-amber-800 border border-amber-200",
      started: "bg-blue-100 text-blue-800 border border-blue-200",
      in_process: "bg-purple-100 text-purple-800 border border-purple-200",
      closed: "bg-emerald-100 text-emerald-800 border border-emerald-200"
    }
  }
};

export default function TicketList({ 
  tickets = [], 
  onRefresh, 
  showToast, 
  theme = "general", 
  limit = null, 
  showSearchFilter = true 
}) {
  const styles = themeStyles[theme] || themeStyles.general;
  
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  
  // Modal Editing States
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [modalStatus, setModalStatus] = useState("open");
  const [isSavingStatus, setIsSavingStatus] = useState(false);

  const getStatusBadgeClass = (status) => {
    return styles.badges[status] || "bg-gray-100 text-gray-800 border border-gray-200";
  };

  const handleOpenEditModal = (ticket) => {
    setSelectedTicket(ticket);
    setModalStatus(ticket.status);
  };

  const handleCloseEditModal = () => {
    setSelectedTicket(null);
  };

  const handleSaveStatus = async () => {
    if (!selectedTicket) return;
    setIsSavingStatus(true);
    try {
      const res = await fetch(`/api/support/tickets/${selectedTicket.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: modalStatus }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to update ticket status");
      
      showToast(`Ticket status updated to ${modalStatus.replace("_", " ")}`);
      handleCloseEditModal();
      onRefresh();
    } catch (err) {
      showToast(err.message, "error");
    } finally {
      setIsSavingStatus(false);
    }
  };

  // Filter Logic
  const filteredTickets = tickets.filter((t) => {
    const matchesSearch = t.subject.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          t.message.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          t.id.toString().includes(searchQuery);
    const matchesStatus = statusFilter === "all" || t.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const displayedTickets = limit ? filteredTickets.slice(0, limit) : filteredTickets;

  return (
    <div className={styles.container}>
      {/* Search & Filter Header */}
      {showSearchFilter && (
        <div className={styles.header}>
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-3 text-gray-400" size={16} />
            <input
              type="text"
              placeholder="Search by ID, subject, desc..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={styles.searchInput}
            />
          </div>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className={styles.selectFilter}
            >
              <option value="all">All Status</option>
              <option value="open">Open</option>
              <option value="started">Started</option>
              <option value="in_process">In Process</option>
              <option value="closed">Closed</option>
            </select>
          </div>
        </div>
      )}

      {/* Responsive Grid/List for Mobile, Table for Desktop */}
      <div className="block lg:hidden divide-y divide-slate-100 dark:divide-slate-800">
        {displayedTickets.map((t) => (
          <div key={t.id} className="p-5 space-y-4 hover:bg-slate-50/50 dark:hover:bg-slate-950/20 transition-colors">
            <div className="flex items-start justify-between">
              <div className="min-w-0 flex-1">
                <span className="text-xs font-mono text-slate-400 font-semibold block mb-0.5">#{t.id}</span>
                <h4 className="font-semibold text-slate-800 dark:text-white text-sm line-clamp-2 leading-snug break-words">{t.subject}</h4>
              </div>
              <button
                onClick={() => handleOpenEditModal(t)}
                className={`${styles.editBtn} shrink-0 ml-2`}
                title="Edit Ticket Status"
              >
                <Pencil size={15} />
              </button>
            </div>
            
            <p className="text-xs text-slate-500 line-clamp-3 leading-relaxed break-words">{t.message}</p>

            <div className="flex flex-wrap items-center gap-2 text-xs pt-1.5 justify-between">
              <div className="flex gap-2 items-center">
                <span className={styles.badgeCategory}>
                  {t.category}
                </span>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium capitalize whitespace-nowrap ${getStatusBadgeClass(t.status)}`}>
                  {t.status.replace("_", " ")}
                </span>
              </div>
              <span className="text-[10px] text-slate-400">
                {new Date(t.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}
              </span>
            </div>
          </div>
        ))}
        {displayedTickets.length === 0 && (
          <div className="p-8 text-center text-slate-500 text-sm">
            No support tickets found.
          </div>
        )}
      </div>

      {/* Desktop Table View */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[800px]">
          <thead>
            <tr>
              <th className={styles.th}>ID</th>
              <th className={styles.th}>Subject & Message</th>
              <th className={styles.th}>Category</th>
              <th className={styles.th}>Priority</th>
              <th className={styles.th}>Status</th>
              <th className={styles.th}>Created At</th>
              <th className={`${styles.th} text-right`}>Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
            {displayedTickets.map((t) => (
              <tr key={t.id} className={styles.tr}>
                <td className="px-6 py-4 font-mono font-semibold text-slate-500">#{t.id}</td>
                <td className="px-6 py-4 max-w-sm">
                  <p className="font-semibold text-slate-800 dark:text-white truncate">{t.subject}</p>
                  <p className="text-xs text-slate-500 truncate mt-0.5">{t.message}</p>
                </td>
                <td className="px-6 py-4">
                  <span className={styles.badgeCategory}>
                    {t.category}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-xs font-semibold capitalize text-slate-600">{t.priority}</span>
                </td>
                <td className="px-6 py-4">
                  <span className={`text-xs px-2.5 py-1 rounded-full font-medium whitespace-nowrap capitalize ${getStatusBadgeClass(t.status)}`}>
                    {t.status.replace("_", " ")}
                  </span>
                </td>
                <td className="px-6 py-4 text-xs text-slate-500 whitespace-nowrap">
                  {new Date(t.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
                </td>
                <td className="px-6 py-4 text-right">
                  <button
                    onClick={() => handleOpenEditModal(t)}
                    className={styles.editBtn}
                    title="Edit Ticket Status"
                  >
                    <Pencil size={15} />
                  </button>
                </td>
              </tr>
            ))}
            {displayedTickets.length === 0 && (
              <tr>
                <td colSpan="7" className="px-6 py-12 text-center text-slate-500 text-sm">
                  No support tickets found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Beautiful Status Update Modal */}
      {selectedTicket && (
        <div className="fixed inset-0 bg-slate-950/50 backdrop-blur-md flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
          <div className={`w-full max-w-lg ${styles.modalCard}`}>
            <div className={styles.modalHeader}>
              <h3 className={styles.modalTitle}>
                {theme === "technical" && <Terminal size={16} className="inline text-emerald-500 mr-2" />}
                Update Ticket Status
              </h3>
              <button 
                onClick={handleCloseEditModal}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-white p-1 rounded-lg cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>
            
            {/* Ticket Details Panel */}
            <TicketDetails ticket={selectedTicket} theme={theme} />

            {/* Ticket Status Edit Actions */}
            <div className="border-t border-slate-100 dark:border-slate-800 pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Modify State</span>
              <TicketActions 
                status={modalStatus}
                onChangeStatus={setModalStatus}
                onSave={handleSaveStatus}
                onCancel={handleCloseEditModal}
                isSaving={isSavingStatus}
                theme={theme}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

"use client";

import { useState, useEffect } from "react";
import { Pencil, Save, X, RefreshCw, Calendar } from "lucide-react";
import toast from "react-hot-toast";

export default function AdminSupportTicketsSection() {
  const [tickets, setTickets] = useState([]);
  const [supportPersons, setSupportPersons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [editingTicketId, setEditingTicketId] = useState(null);
  
  // Edit states
  const [editedStatus, setEditedStatus] = useState("");
  const [editedAssignedId, setEditedAssignedId] = useState("");
  
  const [savingTicketId, setSavingTicketId] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchTickets();
  }, []);

  const fetchTickets = async (isRefresh = false) => {
    try {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      const res = await fetch("/api/admin/support-tickets");
      const data = await res.json();

      if (data.success) {
        setTickets(data.tickets);
        if (data.supportPersons) {
          setSupportPersons(data.supportPersons);
        }
      } else {
        setError(data.error || "Failed to load tickets");
        toast.error(data.error || "Failed to load tickets");
      }
    } catch (err) {
      setError("An unexpected error occurred.");
      toast.error("An unexpected error occurred.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleEditClick = (ticket) => {
    setEditingTicketId(ticket.id);
    setEditedStatus(ticket.status);
    setEditedAssignedId(ticket.assignedSupportId || "");
  };

  const handleCancelEdit = () => {
    setEditingTicketId(null);
    setEditedStatus("");
    setEditedAssignedId("");
  };

  const handleSaveTicket = async (id) => {
    setSavingTicketId(id);
    try {
      const res = await fetch("/api/admin/support-tickets", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          id, 
          status: editedStatus, 
          assignedSupportId: editedAssignedId || null 
        }),
      });

      const data = await res.json();

      if (data.success) {
        setTickets((prevTickets) =>
          prevTickets.map((ticket) =>
            ticket.id === id ? { ...ticket, ...data.ticket } : ticket
          )
        );
        toast.success("Ticket updated successfully.");
        setEditingTicketId(null);
        setEditedStatus("");
        setEditedAssignedId("");
      } else {
        toast.error(data.error || "Failed to update ticket.");
      }
    } catch (err) {
      toast.error("Failed to update ticket.");
    } finally {
      setSavingTicketId(null);
    }
  };

  // Professional status badge mapping
  const getStatusBadgeClass = (status) => {
    switch (status?.toLowerCase()) {
      case "open":
        return "bg-blue-50 text-blue-700 border border-blue-200/60";
      case "started":
        return "bg-amber-50 text-amber-700 border border-amber-200/60";
      case "in process":
        return "bg-purple-50 text-purple-700 border border-purple-200/60";
      case "closed":
        return "bg-emerald-50 text-emerald-700 border border-emerald-200/60";
      default:
        return "bg-gray-50 text-gray-700 border border-gray-200/60";
    }
  };

  const getPriorityBadgeClass = (priority) => {
    switch (priority?.toLowerCase()) {
      case "high":
        return "bg-rose-50 text-rose-700 border border-rose-200/60";
      case "normal":
        return "bg-sky-50 text-sky-700 border border-sky-200/60";
      default:
        return "bg-gray-50 text-gray-600 border border-gray-200/60";
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center p-12 bg-white rounded-xl shadow-xs border border-gray-100">
        <div className="flex items-center gap-3 text-gray-500 text-sm font-medium">
          <RefreshCw className="w-5 h-5 animate-spin text-blue-600" />
          Loading support tickets...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 bg-white rounded-xl shadow-xs border border-red-100 text-center text-red-600 text-sm">
        {error}
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-xs border border-gray-200/80 overflow-hidden">
      {/* Header Section */}
      <div className="flex justify-between items-center px-6 py-5 border-b border-gray-100 bg-white">
        <div>
          <h2 className="text-lg font-semibold text-gray-900 tracking-tight">
            Support Tickets Management
          </h2>
          <p className="text-xs text-gray-500 mt-0.5">
            Monitor client inquiries, manage issue status, and coordinate responses.
          </p>
        </div>
        <button
          onClick={() => fetchTickets(true)}
          disabled={refreshing}
          className="flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 hover:border-gray-300 transition-all shadow-2xs active:scale-95 disabled:opacity-50 cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 text-gray-500 ${refreshing ? "animate-spin" : ""}`} />
          Refresh
        </button>
      </div>

      {tickets.length === 0 ? (
        <div className="text-center py-16 px-4">
          <p className="text-sm font-medium text-gray-600">No support tickets found.</p>
          <p className="text-xs text-gray-400 mt-1">New submissions will appear here automatically.</p>
        </div>
      ) : (
        <div className="w-full">
          {/* Desktop Table View */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50/75 border-b border-gray-200/80 text-[11px] uppercase text-gray-500 font-semibold tracking-wider">
                  <th className="py-3.5 px-6">ID</th>
                  <th className="py-3.5 px-6">Subject & Message</th>
                  <th className="py-3.5 px-6">Category</th>
                  <th className="py-3.5 px-6">Priority</th>
                  <th className="py-3.5 px-6">Status</th>
                  <th className="py-3.5 px-6">Assigned Support</th>
                  <th className="py-3.5 px-6">Created At</th>
                  <th className="py-3.5 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-sm">
                {tickets.map((ticket) => {
                  const isEditing = editingTicketId === ticket.id;
                  const isSaving = savingTicketId === ticket.id;
                  const assignedStaff = supportPersons.find(
                    (p) => p.id === ticket.assignedSupportId
                  );

                  return (
                    <tr
                      key={ticket.id}
                      className={`transition-colors duration-150 ${
                        isEditing ? "bg-blue-50/40 ring-1 ring-inset ring-blue-200/50" : "hover:bg-gray-50/60"
                      }`}
                    >
                      <td className="py-4 px-6 font-medium text-gray-900 text-xs whitespace-nowrap">
                        #{ticket.id}
                      </td>
                      <td className="py-4 px-6 max-w-xs">
                        <p className="font-medium text-gray-900 text-sm truncate tracking-tight">
                          {ticket.subject}
                        </p>
                        <p className="text-xs text-gray-500 truncate mt-0.5 font-normal">
                          {ticket.message}
                        </p>
                      </td>
                      <td className="py-4 px-6 whitespace-nowrap">
                        <span className="inline-flex items-center px-2.5 py-1 bg-gray-100/80 text-gray-600 rounded-md text-xs font-medium border border-gray-200/50">
                          {ticket.category}
                        </span>
                      </td>
                      <td className="py-4 px-6 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${getPriorityBadgeClass(
                            ticket.priority
                          )}`}
                        >
                          {ticket.priority}
                        </span>
                      </td>
                      <td className="py-4 px-6 whitespace-nowrap">
                        {isEditing ? (
                          <div className="inline-block">
                            <select
                              value={editedStatus}
                              onChange={(e) => setEditedStatus(e.target.value)}
                              disabled={isSaving}
                              className="bg-white border border-gray-300 rounded-md px-2.5 py-1 text-xs text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition shadow-2xs cursor-pointer"
                            >
                              <option value="open">Open</option>
                              <option value="started">Started</option>
                              <option value="in process">In Process</option>
                              <option value="closed">Closed</option>
                            </select>
                          </div>
                        ) : (
                          <span
                            className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium capitalize tracking-wide shadow-2xs ${getStatusBadgeClass(
                              ticket.status
                            )}`}
                          >
                            {ticket.status}
                          </span>
                        )}
                      </td>
                      <td className="py-4 px-6 whitespace-nowrap text-xs">
                        {isEditing ? (
                          <select
                            value={editedAssignedId}
                            onChange={(e) => setEditedAssignedId(e.target.value)}
                            disabled={isSaving}
                            className="bg-white border border-gray-300 rounded-md px-2.5 py-1 text-xs text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition shadow-2xs cursor-pointer"
                          >
                            <option value="">Unassigned</option>
                            {supportPersons.map((staff) => (
                              <option key={staff.id} value={staff.id}>
                                {staff.name} ({staff.designation})
                              </option>
                            ))}
                          </select>
                        ) : (
                          <span className="text-gray-700 font-medium">
                            {assignedStaff ? assignedStaff.name : <span className="text-gray-400 italic">Unassigned</span>}
                          </span>
                        )}
                      </td>
                      <td className="py-4 px-6 text-xs text-gray-500 whitespace-nowrap">
                        {new Date(ticket.createdAt).toLocaleDateString(undefined, {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric'
                        })}
                      </td>
                      <td className="py-4 px-6 text-right whitespace-nowrap">
                        {isEditing ? (
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              onClick={() => handleSaveTicket(ticket.id)}
                              disabled={isSaving}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium rounded-md transition shadow-2xs disabled:opacity-50 cursor-pointer"
                              title="Save Changes"
                            >
                              <Save className="w-3.5 h-3.5" />
                              <span>{isSaving ? "Saving..." : "Save"}</span>
                            </button>
                            <button
                              onClick={handleCancelEdit}
                              disabled={isSaving}
                              className="inline-flex items-center gap-1 px-2 py-1.5 bg-white hover:bg-gray-100 text-gray-700 border border-gray-200 text-xs font-medium rounded-md transition shadow-2xs cursor-pointer"
                              title="Cancel Editing"
                            >
                              <X className="w-3.5 h-3.5 text-gray-500" />
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => handleEditClick(ticket)}
                            title="Edit Ticket"
                            className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50/80 border border-transparent hover:border-blue-100 rounded-md transition duration-150 cursor-pointer inline-flex items-center justify-center"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile Card List View */}
          <div className="block md:hidden divide-y divide-gray-100">
            {tickets.map((ticket) => {
              const isEditing = editingTicketId === ticket.id;
              const isSaving = savingTicketId === ticket.id;
              const assignedStaff = supportPersons.find(
                (p) => p.id === ticket.assignedSupportId
              );

              return (
                <div
                  key={ticket.id}
                  className={`p-4 space-y-4 transition-colors ${
                    isEditing ? "bg-blue-50/20" : "bg-white"
                  }`}
                >
                  {/* Card Header: Ticket ID & Priority & Edit Toggle */}
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-gray-400">
                      Ticket #{ticket.id}
                    </span>
                    <div className="flex items-center gap-2">
                      <span
                        className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-semibold capitalize ${getPriorityBadgeClass(
                          ticket.priority
                        )}`}
                      >
                        {ticket.priority}
                      </span>
                      {isEditing ? (
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => handleSaveTicket(ticket.id)}
                            disabled={isSaving}
                            className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg cursor-pointer"
                            title="Save changes"
                          >
                            <Save className="w-4 h-4" />
                          </button>
                          <button
                            onClick={handleCancelEdit}
                            disabled={isSaving}
                            className="p-2 text-gray-400 hover:bg-gray-50 rounded-lg cursor-pointer"
                            title="Cancel editing"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => handleEditClick(ticket)}
                          className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg cursor-pointer"
                          title="Edit Ticket"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Card Subject & Message */}
                  <div className="space-y-1">
                    <h4 className="font-bold text-gray-900 text-sm leading-snug break-words">
                      {ticket.subject}
                    </h4>
                    <p className="text-xs text-gray-500 leading-normal break-words">
                      {ticket.message}
                    </p>
                  </div>

                  {/* Card Grid Info details */}
                  <div className="grid grid-cols-2 gap-y-3.5 gap-x-2 pt-3 border-t border-gray-100 text-xs">
                    <div>
                      <span className="block text-[10px] text-gray-450 uppercase font-bold tracking-wider mb-0.5">
                        Category
                      </span>
                      <span className="inline-flex px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-[10px] font-semibold border border-gray-150">
                        {ticket.category}
                      </span>
                    </div>

                    <div>
                      <span className="block text-[10px] text-gray-450 uppercase font-bold tracking-wider mb-0.5">
                        Status
                      </span>
                      {isEditing ? (
                        <select
                          value={editedStatus}
                          onChange={(e) => setEditedStatus(e.target.value)}
                          disabled={isSaving}
                          className="bg-white border border-gray-350 rounded-lg px-2 py-1 text-xs text-gray-800 focus:outline-none w-full max-w-[120px] cursor-pointer"
                        >
                          <option value="open">Open</option>
                          <option value="started">Started</option>
                          <option value="in process">In Process</option>
                          <option value="closed">Closed</option>
                        </select>
                      ) : (
                        <span
                          className={`inline-flex px-2 py-0.5 rounded text-[10px] font-semibold capitalize tracking-wide shadow-3xs ${getStatusBadgeClass(
                            ticket.status
                          )}`}
                        >
                          {ticket.status}
                        </span>
                      )}
                    </div>

                    <div className="col-span-2 sm:col-span-1">
                      <span className="block text-[10px] text-gray-450 uppercase font-bold tracking-wider mb-0.5">
                        Assigned Support
                      </span>
                      {isEditing ? (
                        <select
                          value={editedAssignedId}
                          onChange={(e) => setEditedAssignedId(e.target.value)}
                          disabled={isSaving}
                          className="bg-white border border-gray-350 rounded-lg px-2 py-1 text-xs text-gray-800 focus:outline-none w-full max-w-[180px] cursor-pointer"
                        >
                          <option value="">Unassigned</option>
                          {supportPersons.map((staff) => (
                            <option key={staff.id} value={staff.id}>
                              {staff.name}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <span className="text-gray-700 font-semibold text-xs leading-normal">
                          {assignedStaff ? assignedStaff.name : <span className="text-gray-400 italic">Unassigned</span>}
                        </span>
                      )}
                    </div>

                    <div>
                      <span className="block text-[10px] text-gray-450 uppercase font-bold tracking-wider mb-0.5">
                        Created At
                      </span>
                      <span className="text-gray-500 font-semibold text-xs flex items-center gap-1">
                        <Calendar size={12} className="text-gray-400 shrink-0" />
                        {new Date(ticket.createdAt).toLocaleDateString(undefined, {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric'
                        })}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
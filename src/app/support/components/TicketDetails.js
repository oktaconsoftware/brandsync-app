"use client";

const themeStyles = {
  general: {
    container: "space-y-4",
    title: "text-base font-bold text-gray-800",
    message: "text-sm text-gray-655 bg-gray-50 p-4 rounded-xl border border-gray-100 whitespace-pre-wrap leading-relaxed",
    metaLabel: "text-xs font-semibold text-gray-400 uppercase tracking-wider",
    metaVal: "text-sm font-semibold text-gray-700",
    badgeBlue: "text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-100",
    badgeGray: "text-xs font-medium px-2.5 py-1 rounded-full bg-gray-100 text-gray-800 border border-gray-200 capitalize"
  },
  software: {
    container: "space-y-4 font-sans",
    title: "text-base font-bold text-indigo-950",
    message: "text-sm text-indigo-900 bg-indigo-50/30 p-4 rounded-xl border border-indigo-100/50 whitespace-pre-wrap leading-relaxed",
    metaLabel: "text-xs font-bold text-indigo-400 uppercase tracking-wider",
    metaVal: "text-sm font-semibold text-indigo-950",
    badgeBlue: "text-xs font-semibold px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100",
    badgeGray: "text-xs font-medium px-2.5 py-1 rounded-full bg-slate-100 text-slate-800 border border-slate-200 capitalize"
  },
  technical: {
    container: "space-y-4 font-mono text-slate-350",
    title: "text-base font-bold text-emerald-400 flex items-center gap-2",
    message: "text-sm text-slate-300 bg-slate-950 p-4 rounded-lg border border-slate-800 whitespace-pre-wrap leading-relaxed",
    metaLabel: "text-xs font-bold text-slate-500 uppercase tracking-widest",
    metaVal: "text-sm font-semibold text-slate-300",
    badgeBlue: "text-xs font-semibold px-2.5 py-1 rounded-md bg-slate-950 text-emerald-400 border border-emerald-900/50",
    badgeGray: "text-xs font-medium px-2.5 py-1 rounded-md bg-slate-950 text-slate-400 border border-slate-800 capitalize"
  },
  finance: {
    container: "space-y-4",
    title: "text-base font-bold text-slate-800",
    message: "text-sm text-slate-600 bg-slate-50/50 p-4 rounded-xl border border-slate-200 whitespace-pre-wrap leading-relaxed",
    metaLabel: "text-xs font-semibold text-slate-400 uppercase tracking-wider",
    metaVal: "text-sm font-semibold text-slate-700",
    badgeBlue: "text-xs font-semibold px-2.5 py-1 rounded-full bg-teal-50 text-teal-700 border border-teal-100",
    badgeGray: "text-xs font-medium px-2.5 py-1 rounded-full bg-slate-100 text-slate-800 border border-slate-200 capitalize"
  }
};

export default function TicketDetails({ ticket, theme = "general" }) {
  const styles = themeStyles[theme] || themeStyles.general;

  if (!ticket) return null;

  return (
    <div className={styles.container}>
      <div>
        <span className={styles.metaLabel}>Subject</span>
        <h4 className={`${styles.title} break-words`}>{ticket.subject}</h4>
      </div>

      <div>
        <span className={styles.metaLabel}>Description</span>
        <div className={`${styles.message} break-words`}>{ticket.message}</div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-slate-100 dark:border-slate-800 pt-4">
        <div>
          <span className={`${styles.metaLabel} block mb-1`}>Category</span>
          <span className={styles.badgeBlue}>
            {ticket.category}
          </span>
        </div>
        <div>
          <span className={`${styles.metaLabel} block mb-1`}>Priority</span>
          <span className={styles.badgeGray}>
            {ticket.priority}
          </span>
        </div>
        <div>
          <span className={`${styles.metaLabel} block mb-1`}>Ticket ID</span>
          <span className="text-xs font-mono font-semibold text-slate-500">#{ticket.id}</span>
        </div>
        <div>
          <span className={`${styles.metaLabel} block mb-1`}>Created On</span>
          <span className={styles.metaVal}>
            {new Date(ticket.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
          </span>
        </div>
      </div>
    </div>
  );
}

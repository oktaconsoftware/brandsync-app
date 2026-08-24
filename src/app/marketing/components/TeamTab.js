"use client";

import {
  UserPlus,
  Share2,
  Download,
  Copy,
  Mail,
  Percent,
  Phone,
  Clock,
  Eye,
  Pencil,
} from "lucide-react";

export default function TeamTab({
  loadingTeam,
  team,
  marketerId,
  currentUser,
  onShareCredentials,
  onPreviewIdCard,
  onTriggerDownload,
  onCopyRefLink,
  onEditMember,
  onAddMemberClick,
}) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      {/* Header bar */}
      <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <h3 className="font-semibold text-gray-800 text-sm md:text-base">Team Network</h3>
          <span className="text-xs bg-gray-100 text-gray-600 px-2.5 py-0.5 rounded-full font-medium">
            {team.length} {team.length === 1 ? "Member" : "Members"}
          </span>
        </div>
        {onAddMemberClick && (
          <button
            onClick={onAddMemberClick}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-lg shadow-sm transition-colors cursor-pointer"
          >
            <UserPlus size={14} /> Add Member
          </button>
        )}
      </div>

      {/* DESKTOP TABLE */}
      <div className="hidden sm:block overflow-x-auto">
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead className="bg-gray-50 border-b border-gray-200 text-xs font-semibold text-gray-500 uppercase tracking-wider">
            <tr>
              <th className="px-6 py-3">Representative</th>
              <th className="px-6 py-3">Role Tier</th>
              <th className="px-6 py-3">Associated Manager</th>
              <th className="px-6 py-3">Created</th>
              <th className="px-6 py-3 text-center">Dispatch</th>
              <th className="px-6 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {loadingTeam ? (
              [1, 2].map((i) => (
                <tr key={i} className="animate-pulse">
                  <td className="px-6 py-4">
                    <div className="h-4 bg-gray-100 rounded w-28" />
                  </td>
                  <td className="px-6 py-4">
                    <div className="h-4 bg-gray-100 rounded w-20" />
                  </td>
                  <td className="px-6 py-4">
                    <div className="h-4 bg-gray-100 rounded w-24" />
                  </td>
                  <td className="px-6 py-4">
                    <div className="h-4 bg-gray-100 rounded w-20" />
                  </td>
                  <td className="px-6 py-4 text-center">
                    <div className="h-4 bg-gray-100 rounded w-12 mx-auto" />
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="h-4 bg-gray-100 rounded w-20 ml-auto" />
                  </td>
                </tr>
              ))
            ) : team.length === 0 ? (
              <tr>
                <td colSpan="6" className="px-6 py-12 text-center text-gray-500">
                  <UserPlus size={36} className="mx-auto text-gray-300 mb-3" />
                  <p className="font-semibold text-gray-800 text-sm">
                    No team members recruited yet
                  </p>
                  <p className="text-xs mt-1 text-gray-400">
                    Click "Add Team Member" to register managers and executives under your line.
                  </p>
                </td>
              </tr>
            ) : (
              team.map((member) => (
                <tr
                  key={member.id}
                  className="hover:bg-gray-50 transition-colors border-b border-gray-100"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      {member.image ? (
                        <img
                          src={member.image}
                          alt={member.name}
                          className="w-8 h-8 rounded-full border border-gray-200 object-cover bg-gray-100"
                        />
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-xs uppercase border border-blue-100">
                          {member.name.substring(0, 2)}
                        </div>
                      )}
                      <div>
                        <span className="font-semibold text-gray-900 block">
                          {member.name}
                        </span>
                        <span className="text-xs text-gray-400 font-mono block mt-0.5">
                          {member.email} {member.phone ? `• ${member.phone}` : ""}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {member.role === "m_manager" ? (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-100">
                          Manager
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-700 border border-gray-200">
                          Executive
                        </span>
                      )}
                      <span className="text-xs text-gray-500 font-medium">
                        ({member.profitSharingPercentage}%)
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    {member.role === "m_executive" ? (
                      member.mmid === marketerId ||
                      (currentUser.marketerProfileId &&
                        member.mmid === currentUser.marketerProfileId) ? (
                        <span className="text-xs font-semibold text-gray-700">
                          You
                        </span>
                      ) : member.mmid && team.find((t) => t.id === member.mmid) ? (
                        <span className="text-xs font-semibold text-gray-700">
                          {team.find((t) => t.id === member.mmid).name}
                        </span>
                      ) : (
                        <span className="text-xs text-gray-400 font-medium italic">
                          Direct (None)
                        </span>
                      )
                    ) : (
                      <span className="text-xs text-gray-400 font-medium italic">
                        N/A (Manager)
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-gray-400 text-xs font-medium">
                    {new Date(member.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button
                      onClick={() => onShareCredentials(member)}
                      title="Email Official ID Pass & Credentials"
                      className="p-1.5 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer inline-flex items-center gap-1.5 text-xs font-semibold"
                    >
                      <Mail size={14} className="text-blue-600" /> Email Pass
                    </button>
                  </td>
                  <td className="px-6 py-4 text-right flex items-center justify-end gap-2">
                    <button
                      onClick={() => onEditMember?.(member)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-gray-100 text-gray-700 hover:bg-gray-200 rounded-lg text-xs font-medium transition-colors border border-gray-200 cursor-pointer shadow-xs"
                      title="Edit Representative Information"
                    >
                      <Pencil size={12} /> Edit
                    </button>
                    <button
                      onClick={() => (onPreviewIdCard ? onPreviewIdCard(member) : onTriggerDownload?.(member))}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 rounded-lg text-xs font-medium transition-colors border border-emerald-200 cursor-pointer shadow-xs"
                      title="Preview and download official Member ID card"
                    >
                      <Eye size={13} /> ID Card
                    </button>
                    <button
                      onClick={() => onCopyRefLink(member.id)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-blue-50 text-blue-700 hover:bg-blue-100 rounded-lg text-xs font-medium transition-colors border border-blue-200 cursor-pointer shadow-xs"
                    >
                      <Copy size={12} /> Link
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* MOBILE CARDS (Team Network Members) */}
      <div className="block sm:hidden p-4 space-y-4">
        {loadingTeam ? (
          [1, 2].map((i) => (
            <div
              key={i}
              className="bg-white border border-gray-200 rounded-xl p-5 space-y-4 animate-pulse shadow-sm"
            >
              <div className="h-4 bg-gray-100 rounded w-40" />
              <div className="h-3 bg-gray-100 rounded w-24" />
              <div className="h-px bg-gray-100 w-full" />
              <div className="grid grid-cols-2 gap-4">
                <div className="h-3 bg-gray-100 rounded w-28" />
                <div className="h-3 bg-gray-100 rounded w-28" />
              </div>
            </div>
          ))
        ) : team.length === 0 ? (
          <div className="p-8 text-center text-gray-500 bg-white border border-gray-200 rounded-xl shadow-sm">
            <UserPlus size={32} className="mx-auto text-gray-300 mb-2" />
            <p className="font-semibold text-gray-800 text-xs">
              No team members recruited yet
            </p>
            <p className="text-[10px] mt-0.5 text-gray-400">
              Click "Add Team Member" to start.
            </p>
          </div>
        ) : (
          team.map((member) => (
            <div
              key={member.id}
              className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm space-y-3"
            >
              {/* Top Header & Role Badge */}
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-semibold text-gray-900 text-sm leading-tight">
                    {member.name}
                  </h4>
                  <p className="text-xs text-gray-400 mt-0.5 font-normal">
                    {member.email}
                  </p>
                </div>
                {member.role === "m_manager" ? (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-100">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500 inline-block" />{" "}
                    Manager
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-700 border border-gray-200">
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-400 inline-block" />{" "}
                    Executive
                  </span>
                )}
              </div>

              <hr className="border-gray-100" />

              {/* 2-Column Info Grid */}
              <div className="grid grid-cols-2 gap-x-4">
                <div>
                  <span className="text-gray-400 block text-[10px] uppercase tracking-wider font-semibold mb-1">
                    MEMBER CONTACT
                  </span>
                  <div className="flex items-center gap-2 text-gray-700 text-xs font-medium">
                    <Mail size={13} className="text-gray-400 shrink-0" />
                    <span className="truncate">{member.email}</span>
                  </div>
                </div>
                <div>
                  <span className="text-gray-400 block text-[10px] uppercase tracking-wider font-semibold mb-1">
                    COMMISSION
                  </span>
                  <div className="flex items-center gap-2 text-gray-700 text-xs font-medium">
                    <Percent size={13} className="text-gray-400 shrink-0" />
                    <span className="truncate">
                      {member.profitSharingPercentage}% Split
                    </span>
                  </div>
                </div>
              </div>

              {/* Contact & Creation Date */}
              <div className="flex justify-between items-center pt-2">
                {member.phone ? (
                  <a
                    href={`https://wa.me/${member.phone}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-600 rounded-lg text-xs font-medium transition-colors hover:bg-blue-100 cursor-pointer"
                  >
                    <Phone size={12} /> {member.phone}
                  </a>
                ) : (
                  <div className="text-xs text-gray-400 italic">
                    No Phone
                  </div>
                )}
                <div className="flex items-center gap-1.5 text-xs text-gray-400">
                  <Clock size={12} className="text-gray-400" />
                  <span>
                    {new Date(member.createdAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                </div>
              </div>

              {/* Action Buttons for Mobile Card */}
              <div className="grid grid-cols-4 gap-2 pt-3 border-t border-gray-100">
                <button
                  onClick={() => onEditMember?.(member)}
                  className="inline-flex items-center justify-center gap-1 py-2 bg-gray-100 text-gray-700 hover:bg-gray-200 rounded-lg text-xs font-medium border border-gray-200 transition-colors cursor-pointer"
                >
                  <Pencil size={12} /> Edit
                </button>
                <button
                  onClick={() => (onPreviewIdCard ? onPreviewIdCard(member) : onTriggerDownload?.(member))}
                  className="inline-flex items-center justify-center gap-1 py-2 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 rounded-lg text-xs font-medium border border-emerald-200 transition-colors cursor-pointer"
                >
                  <Eye size={12} /> ID Pass
                </button>
                <button
                  onClick={() => onShareCredentials(member)}
                  className="inline-flex items-center justify-center gap-1 py-2 bg-blue-50 text-blue-700 hover:bg-blue-100 rounded-lg text-xs font-semibold border border-blue-200 transition-colors cursor-pointer"
                >
                  <Mail size={12} /> Email Pass
                </button>
                <button
                  onClick={() => onCopyRefLink(member.id)}
                  className="inline-flex items-center justify-center gap-1 py-2 bg-blue-50 text-blue-700 hover:bg-blue-100 rounded-lg text-xs font-medium border border-blue-200 transition-colors cursor-pointer"
                >
                  <Copy size={12} /> Link
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

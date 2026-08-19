"use client";

import {
  ArrowLeft,
  FolderTree,
  Loader2,
  Building,
  Users,
  User,
} from "lucide-react";

export default function HierarchyView({
  currentUser,
  marketerRole,
  hierarchyLoading,
  hierarchyData,
  onBack,
}) {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-800 mb-6 transition-colors cursor-pointer"
      >
        <ArrowLeft size={16} /> Back to Dashboard
      </button>

      <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-6">
          <div className="flex items-center gap-3">
            {currentUser.image ? (
              <img
                src={currentUser.image}
                alt=""
                className="w-12 h-12 rounded-full object-cover border border-gray-200"
              />
            ) : (
              <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-700 flex items-center justify-center font-bold text-base border border-blue-100">
                {currentUser.name?.charAt(0)?.toUpperCase() || "M"}
              </div>
            )}
            <div>
              <h1 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                {currentUser.name}
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-blue-50 text-blue-700 border border-blue-100">
                  {marketerRole === "marketing"
                    ? "Director Team"
                    : "Manager Team"}
                </span>
              </h1>
              <p className="text-xs text-gray-500 mt-0.5">
                {currentUser.email}{" "}
                {currentUser.phone ? `• ${currentUser.phone}` : ""}
              </p>
            </div>
          </div>
          <div className="bg-gray-50 border border-gray-200 px-4 py-2 rounded-xl text-left sm:text-right">
            <p className="text-xs text-gray-400 font-medium">
              Your Profit Share
            </p>
            <p className="text-xl font-bold text-gray-800">
              {currentUser.profitSharingPercentage}%
            </p>
          </div>
        </div>

        <h3 className="text-sm font-semibold text-gray-800 uppercase tracking-wider flex items-center gap-2">
          <FolderTree size={16} className="text-blue-600" /> Complete Team Hierarchy
        </h3>

        {hierarchyLoading ? (
          <div className="py-12 text-center">
            <Loader2
              size={24}
              className="mx-auto animate-spin text-blue-600 mb-2"
            />
            <p className="text-sm text-gray-500">
              Loading hierarchical structure...
            </p>
          </div>
        ) : !hierarchyData ? (
          <p className="text-sm text-gray-500 italic py-4">
            No team data found.
          </p>
        ) : (
          <div className="space-y-4 pl-2 sm:pl-4 border-l-2 border-blue-100 mt-2 font-sans">
            {/* Director/Manager Root Node */}
            <div className="bg-blue-50/60 border border-blue-200 p-4 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold text-xs">
                  <Building size={16} />
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">
                    {hierarchyData.director.name}{" "}
                    <span className="text-xs font-normal text-gray-500">
                      ({hierarchyData.director.email})
                    </span>
                  </p>
                  <p className="text-xs text-blue-700 font-medium">
                    {hierarchyData.director.role === "marketing"
                      ? "Marketing Director"
                      : "Marketing Manager"}
                  </p>
                </div>
              </div>
              <span className="text-xs bg-white border border-blue-200 text-blue-800 px-2.5 py-1 rounded-lg font-semibold w-fit">
                Share: {hierarchyData.director.profitSharingPercentage}%
              </span>
            </div>

            {/* Managers & their nested Executives */}
            {hierarchyData.managers?.map((manager) => (
              <div
                key={manager.id}
                className="ml-4 sm:ml-8 space-y-3 border-l-2 border-purple-100 pl-4 sm:pl-6 pt-2"
              >
                <div className="bg-purple-50/60 border border-purple-200 p-3.5 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="w-7 h-7 rounded-lg bg-purple-600 text-white flex items-center justify-center font-bold text-xs">
                      <Users size={14} />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 text-sm">
                        {manager.name}{" "}
                        <span className="text-xs font-normal text-gray-500">
                          ({manager.email})
                        </span>
                      </p>
                      <p className="text-xs text-purple-700 font-medium">
                        Marketing Manager
                      </p>
                    </div>
                  </div>
                  <span className="text-xs bg-white border border-purple-200 text-purple-800 px-2.5 py-0.5 rounded-lg font-semibold w-fit">
                    Share: {manager.profitSharingPercentage}%
                  </span>
                </div>

                {manager.executives?.map((exec) => (
                  <div
                    key={exec.id}
                    className="ml-4 sm:ml-6 bg-gray-50 border border-gray-200 p-3 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-lg bg-gray-600 text-white flex items-center justify-center text-xs">
                        <User size={12} />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 text-xs sm:text-sm">
                          {exec.name}{" "}
                          <span className="text-xs font-normal text-gray-500">
                            ({exec.email})
                          </span>
                        </p>
                        <p className="text-xs text-gray-500">
                          Marketing Executive
                        </p>
                      </div>
                    </div>
                    <span className="text-xs bg-white border border-gray-200 text-gray-700 px-2 py-0.5 rounded-md font-medium w-fit">
                      Share: {exec.profitSharingPercentage}%
                    </span>
                  </div>
                ))}
              </div>
            ))}

            {/* Direct Executives under Director */}
            {hierarchyData.executives?.map((exec) => (
              <div
                key={exec.id}
                className="ml-4 sm:ml-8 bg-gray-50 border border-gray-200 p-3.5 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-lg bg-gray-600 text-white flex items-center justify-center text-xs">
                    <User size={14} />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">
                      {exec.name}{" "}
                      <span className="text-xs font-normal text-gray-500">
                        ({exec.email})
                      </span>
                    </p>
                    <p className="text-xs text-gray-600 font-medium">
                      {hierarchyData.director.role === "marketing"
                        ? "Marketing Executive (Direct)"
                        : "Marketing Executive"}
                    </p>
                  </div>
                </div>
                <span className="text-xs bg-white border border-gray-200 text-gray-700 px-2.5 py-1 rounded-lg font-semibold w-fit">
                  Share: {exec.profitSharingPercentage}%
                </span>
              </div>
            ))}

            {hierarchyData.managers?.length === 0 &&
              hierarchyData.executives?.length === 0 && (
                <div className="p-6 bg-gray-50 rounded-xl text-center border border-dashed border-gray-300 ml-4">
                  <p className="text-sm text-gray-500 italic">
                    No sub-team members assigned under your line yet.
                  </p>
                </div>
              )}
          </div>
        )}
      </div>
    </div>
  );
}

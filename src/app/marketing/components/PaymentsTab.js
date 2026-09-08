"use client";

import { Wallet, Users, CreditCard, Coins } from "lucide-react";

export default function PaymentsTab({
  marketerRole,
  currentUser,
  team,
  referrals,
  managers,
  calculateDirectorNetBalance,
  calculateTotalBalance,
  getManagerReferralsCount,
  onOpenProfile,
  onPayManager,
}) {
  const grossBalance = Math.round(calculateTotalBalance(currentUser.id));
  const netBalance = Math.round(
    marketerRole === "marketing"
      ? calculateDirectorNetBalance()
      : grossBalance
  );

  return (
    <div className="space-y-6">
      {/* Financial Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
        {/* Gross Balance Card */}
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Gross Balance</p>
            <h3 className="text-2xl font-bold text-gray-800 mt-1">
              ₹{grossBalance.toLocaleString()}
            </h3>
            <p className="text-[11px] text-gray-400 mt-0.5">
              Total affiliate earnings pool
            </p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-slate-50 text-slate-700 flex items-center justify-center text-lg flex-shrink-0">
            <Coins size={20} />
          </div>
        </div>

        {/* Net Wallet Balance Card */}
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">
              {marketerRole === "marketing" ? "Net Wallet Balance" : "Net Balance"}
            </p>
            <h3 className="text-2xl font-bold text-blue-600 mt-1">
              ₹{netBalance.toLocaleString()}
            </h3>
            <p className="text-[11px] text-gray-400 mt-0.5">
              {currentUser.profitSharingPercentage}% profit split share
            </p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center text-lg flex-shrink-0">
            <Wallet size={20} />
          </div>
        </div>

        {/* Referrals Count Card */}
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Total Signups</p>
            <h3 className="text-2xl font-bold text-purple-600 mt-1">
              {referrals.length}
            </h3>
            <p className="text-[11px] text-gray-400 mt-0.5">
              Direct and team sub-hierarchy references
            </p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center text-lg flex-shrink-0">
            <Users size={20} />
          </div>
        </div>

        {/* UPI Address Card */}
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Payout UPI ID</p>
            <h3 className="text-base font-bold text-gray-800 mt-1 font-mono truncate max-w-[180px]">
              {currentUser.upiId || (
                <span className="text-red-500 text-xs italic font-sans font-medium">
                  Not configured
                </span>
              )}
            </h3>
            <div className="mt-0.5 text-xs">
              {currentUser.upiId ? (
                <span className="text-emerald-600 font-medium inline-flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" /> Channel Active
                </span>
              ) : (
                <button
                  onClick={onOpenProfile}
                  className="text-blue-600 hover:underline font-semibold cursor-pointer text-xs"
                >
                  Configure in Profile →
                </button>
              )}
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center text-lg flex-shrink-0">
            <CreditCard size={20} />
          </div>
        </div>
      </div>

      {/* Payout Section - Only for Director paying Managers */}
      {marketerRole === "marketing" && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-gray-800 text-sm md:text-base">
                Manage Team Payouts
              </h3>
              <p className="text-xs text-gray-400">
                Settle referral earnings for Marketing Managers in your network.
              </p>
            </div>
            <span className="text-xs text-gray-500 font-medium">Managers: {managers.length}</span>
          </div>

          {/* Desktop table */}
          <div className="hidden sm:block overflow-x-auto">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-gray-50 border-b border-gray-200 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                <tr>
                  <th className="px-6 py-3">Manager Name</th>
                  <th className="px-6 py-3">UPI Payout ID</th>
                  <th className="px-6 py-3 text-center">Profit Split</th>
                  <th className="px-6 py-3 text-center">Total Signups</th>
                  <th className="px-6 py-3 text-right">Calculated Balance</th>
                  <th className="px-6 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {managers.length === 0 ? (
                  <tr>
                    <td
                      colSpan="6"
                      className="px-6 py-12 text-center text-gray-500"
                    >
                      <Users size={32} className="mx-auto text-gray-300 mb-2" />
                      <p className="font-semibold text-gray-800 text-sm">
                        No Marketing Managers Recruited
                      </p>
                      <p className="text-xs text-gray-400 mt-0.5">
                        Managers are required to enable sub-team payments.
                      </p>
                    </td>
                  </tr>
                ) : (
                  managers.map((manager) => {
                    const signups = getManagerReferralsCount(manager.id);
                    const balance = Math.round(
                      calculateTotalBalance(manager.id)
                    );
                    return (
                      <tr
                        key={manager.id}
                        className="hover:bg-gray-50 transition-colors border-b border-gray-100"
                      >
                        <td className="px-6 py-4 font-semibold text-gray-900">
                          {manager.name}
                        </td>
                        <td className="px-6 py-4 font-mono text-xs text-gray-500">
                          {manager.upiId ? (
                            manager.upiId
                          ) : (
                            <span className="text-gray-400 italic">
                              Not set
                            </span>
                          )}
                        </td>
                        <td className="px-6 py-4 text-center font-semibold text-gray-900">
                          {manager.profitSharingPercentage}%
                        </td>
                        <td className="px-6 py-4 text-center font-semibold text-gray-900">
                          {signups}
                        </td>
                        <td className="px-6 py-4 text-right font-semibold text-gray-900">
                          ₹{balance.toLocaleString()}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button
                            disabled={!manager.upiId}
                            onClick={() => onPayManager(manager, balance)}
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer shadow-sm ${
                              manager.upiId
                                ? "bg-blue-600 hover:bg-blue-700 text-white"
                                : "bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-200"
                            }`}
                          >
                            <Coins size={13} /> Pay UPI
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          {/* Mobile list view */}
          <div className="block sm:hidden divide-y divide-gray-100">
            {managers.length === 0 ? (
              <div className="p-8 text-center text-gray-500 bg-gray-50/50">
                <Users size={32} className="mx-auto text-gray-300 mb-2" />
                <p className="font-semibold text-gray-800 text-xs">
                  No Managers found
                </p>
              </div>
            ) : (
              managers.map((manager) => {
                const signups = getManagerReferralsCount(manager.id);
                const balance = Math.round(
                  calculateTotalBalance(manager.id)
                );
                return (
                  <div key={manager.id} className="p-4 space-y-3 bg-white">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-semibold text-gray-900 text-sm">
                          {manager.name}
                        </p>
                        <p className="text-xs text-gray-400 font-mono mt-0.5 truncate max-w-[200px]">
                          UPI: {manager.upiId || "Not Configured"}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold text-gray-900">
                          ₹{balance.toLocaleString()}
                        </p>
                        <p className="text-xs text-gray-400">
                          {signups} signups • {manager.profitSharingPercentage}%
                        </p>
                      </div>
                    </div>
                    <button
                      disabled={!manager.upiId}
                      onClick={() => onPayManager(manager, balance)}
                      className={`w-full py-2 text-xs font-medium rounded-lg text-center flex items-center justify-center gap-1.5 transition-colors ${
                        manager.upiId
                          ? "bg-blue-600 hover:bg-blue-700 text-white shadow-sm"
                          : "bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-200"
                      }`}
                    >
                      <Coins size={13} /> Pay UPI Payout.
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}

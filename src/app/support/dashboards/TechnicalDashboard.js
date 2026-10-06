"use client";

import { 
  Terminal, 
  Cpu, 
  User, 
  KeyRound, 
  LogOut, 
  Database,
  Server,
  Code2,
  RefreshCw,
  GitBranch
} from "lucide-react";
import TicketList from "../components/TicketList";
import Profile from "../components/Profile";
import ChangePassword from "../components/ChangePassword";

export default function TechnicalDashboard({ 
  activeTab, 
  setActiveTab, 
  data, 
  onRefresh, 
  showToast, 
  handleLogout 
}) {
  const { stats, tickets, profile } = data || {};

  return (
    <div className="h-screen bg-slate-950 flex flex-col md:flex-row relative text-slate-300 font-mono antialiased overflow-hidden">
      {/* Sidebar Navigation */}
      <aside className="hidden md:flex md:w-64 bg-slate-900 border-r border-slate-800 text-slate-400 flex-col justify-between flex-shrink-0">
        <div>
          <div className="p-6 border-b border-slate-800 flex items-center justify-between md:block">
            <div className="flex items-center gap-2">
              <Terminal className="text-emerald-500" size={20} />
              <div>
                <h1 className="text-sm font-bold text-white tracking-wide">BrandSync</h1>
                <span className="text-[9px] text-emerald-500 font-bold uppercase tracking-widest block">root@support:~$</span>
              </div>
            </div>
            <button 
              onClick={handleLogout}
              className="md:hidden text-slate-400 hover:text-white p-2 rounded-lg cursor-pointer"
              title="Logout"
            >
              <LogOut className="text-xl" />
            </button>
          </div>
          <nav className="p-4 space-y-1.5 flex md:flex-col overflow-x-auto md:overflow-visible gap-1 md:gap-0">
            <button
              onClick={() => setActiveTab("overview")}
              className={`flex-shrink-0 md:w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                activeTab === "overview" ? "bg-slate-950 text-emerald-400 border border-emerald-900/40 shadow-md" : "hover:bg-slate-950/40 text-slate-400 hover:text-slate-200"
              }`}
            >
              <Cpu size={14} /> sys.overview
            </button>
            <button
              onClick={() => setActiveTab("tickets")}
              className={`flex-shrink-0 md:w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                activeTab === "tickets" ? "bg-slate-950 text-emerald-400 border border-emerald-900/40 shadow-md" : "hover:bg-slate-950/40 text-slate-400 hover:text-slate-200"
              }`}
            >
              <Database size={14} /> db.tickets
            </button>
            <button
              onClick={() => setActiveTab("profile")}
              className={`flex-shrink-0 md:w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                activeTab === "profile" ? "bg-slate-950 text-emerald-400 border border-emerald-900/40 shadow-md" : "hover:bg-slate-950/40 text-slate-400 hover:text-slate-200"
              }`}
            >
              <User size={14} /> usr.profile
            </button>
            <button
              onClick={() => setActiveTab("password")}
              className={`flex-shrink-0 md:w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                activeTab === "password" ? "bg-slate-950 text-emerald-400 border border-emerald-900/40 shadow-md" : "hover:bg-slate-950/40 text-slate-400 hover:text-slate-200"
              }`}
            >
              <KeyRound size={14} /> sys.access
            </button>
          </nav>
        </div>

        <div className="p-4 border-t border-slate-800 hidden md:block">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3 overflow-hidden">
              {profile?.image ? (
                <img src={profile.image} alt={profile.name} className="w-10 h-10 rounded-full object-cover border border-emerald-900/50 bg-slate-800" />
              ) : (
                <div className="w-10 h-10 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold flex-shrink-0 border border-emerald-900/40">
                  {profile?.name?.charAt(0) || "T"}
                </div>
              )}
              <div className="overflow-hidden">
                <p className="text-xs font-bold text-slate-200 truncate">{profile?.name}</p>
                <p className="text-[9px] text-slate-500 tracking-wider uppercase truncate">{profile?.designation}</p>
              </div>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-slate-950 hover:bg-rose-950 hover:text-rose-400 text-slate-400 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all border border-slate-800 cursor-pointer"
          >
            <LogOut size={12} /> shutdown -h
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto pb-20 md:pb-6">
        <header className="bg-slate-900 border-b border-slate-800 px-6 md:px-8 pt-[calc(1rem+var(--safe-area-top))] pb-4 flex items-center justify-between sticky top-0 z-10">
          <div>
            <h2 className="text-sm font-bold text-emerald-400 flex items-center gap-2 text-left">
              <span className="text-emerald-600">admin@root:~$</span>
              {activeTab === "overview" && "cat /var/log/syslog"}
              {activeTab === "tickets" && "ls /dev/tickets"}
              {activeTab === "profile" && "vi ~/.profile"}
              {activeTab === "password" && "passwd"}
            </h2>
            <p className="text-[10px] text-slate-500 mt-0.5 text-left">Logged in as {profile?.name}</p>
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={onRefresh}
              className="flex items-center gap-2 text-xs text-slate-400 hover:text-emerald-400 bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800 transition-colors cursor-pointer"
              title="Refresh Data"
            >
              <RefreshCw size={12} /> <span>sys.sync()</span>
            </button>
            <button 
              onClick={handleLogout}
              className="md:hidden text-slate-400 hover:text-rose-400 p-2 rounded-lg cursor-pointer transition-colors border border-transparent hover:border-slate-800"
              title="Logout"
            >
              <LogOut size={16} />
            </button>
          </div>
        </header>

        <div className="p-4 md:p-8 max-w-7xl w-full mx-auto space-y-6">
          {activeTab === "overview" && (
            <div className="space-y-6">
              
              {/* Terminal Statistics Screen */}
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 relative overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none select-none font-mono text-8xl font-bold">
                  &lt;/&gt;
                </div>
                <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                    <span className="text-[10px] text-slate-500 ml-2 font-bold tracking-widest uppercase">System Diagnostics Console</span>
                  </div>
                  <span className="text-[10px] text-slate-600">IP: 127.0.0.1</span>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                  <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 flex flex-col justify-between h-24">
                    <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">TOTAL_QUEUED</span>
                    <h3 className="text-3xl font-bold text-slate-200 mt-1">{stats?.total || 0}</h3>
                  </div>

                  <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 flex flex-col justify-between h-24">
                    <span className="text-[9px] font-bold text-amber-500 uppercase tracking-widest">STATE_OPEN</span>
                    <h3 className="text-3xl font-bold text-amber-500 mt-1">{stats?.open || 0}</h3>
                  </div>

                  <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 flex flex-col justify-between h-24">
                    <span className="text-[9px] font-bold text-blue-400 uppercase tracking-widest">STATE_STARTED</span>
                    <h3 className="text-3xl font-bold text-blue-400 mt-1">{stats?.started || 0}</h3>
                  </div>

                  <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 flex flex-col justify-between h-24">
                    <span className="text-[9px] font-bold text-purple-400 uppercase tracking-widest">STATE_PROCESS</span>
                    <h3 className="text-3xl font-bold text-purple-400 mt-1">{stats?.in_process || 0}</h3>
                  </div>

                  <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 flex flex-col justify-between h-24 col-span-2 md:col-span-1">
                    <span className="text-[9px] font-bold text-emerald-400 uppercase tracking-widest">STATE_CLOSED</span>
                    <h3 className="text-3xl font-bold text-emerald-400 mt-1">{stats?.closed || 0}</h3>
                  </div>
                </div>
              </div>

              {/* Terminal Diagnostics Logs Box */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 lg:col-span-2 space-y-3">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block border-b border-slate-800 pb-2">Diagnostic Output</span>
                  <div className="font-mono text-xs bg-slate-950 p-4 rounded-lg border border-slate-800 space-y-2 text-slate-400 whitespace-pre-wrap break-words overflow-wrap-anywhere">
                    <p className="text-emerald-500 flex items-start gap-1.5"><GitBranch size={12} className="shrink-0 mt-0.5" /> <span>[OK] Drizzle ORM connected to brandsync_db</span></p>
                    <p className="text-blue-400 flex items-start gap-1.5"><Server size={12} className="shrink-0 mt-0.5" /> <span>[STATUS] Total thread pool capacity active</span></p>
                    <p className="text-purple-400 flex items-start gap-1.5"><Code2 size={12} className="shrink-0 mt-0.5" /> <span>[MODULES] Categories registered: {Array.from(new Set(tickets?.map(t => t.category))).join(', ') || "None"}</span></p>
                    <p className="text-slate-500 flex items-start gap-1.5"><Terminal size={12} className="shrink-0 mt-0.5" /> <span>[LOG] Loaded {tickets?.length || 0} assigned support packets from queue</span></p>
                  </div>
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 flex flex-col justify-between">
                  <div className="space-y-3">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block border-b border-slate-800 pb-2">Environment</span>
                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between border-b border-slate-800 pb-1">
                        <span className="text-slate-500">RUNTIME:</span>
                        <span className="text-slate-350">Next.js 16.1.1</span>
                      </div>
                      <div className="flex justify-between border-b border-slate-800 pb-1">
                        <span className="text-slate-500">SCHEDULER:</span>
                        <span className="text-slate-350">ACTIVE</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">PORTAL_VER:</span>
                        <span className="text-emerald-500">2.0.4-LTS</span>
                      </div>
                    </div>
                  </div>
                  <div className="bg-emerald-950/20 border border-emerald-900/30 p-2.5 rounded-lg text-[10px] text-emerald-400 mt-4 leading-normal">
                    {"// All modifications to DB records are strictly controlled via transaction routes."}
                  </div>
                </div>
              </div>

              {/* Technical Recent Table */}
              <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/30">
                  <h3 className="font-bold text-emerald-400 text-xs md:text-sm uppercase tracking-widest">cat /dev/recent_assigned</h3>
                  <button 
                    onClick={() => setActiveTab("tickets")}
                    className="text-xs text-slate-400 hover:text-emerald-400 font-bold hover:underline cursor-pointer"
                  >
                    sys.read_all() →
                  </button>
                </div>
                
                <TicketList 
                  tickets={tickets} 
                  onRefresh={onRefresh} 
                  showToast={showToast} 
                  theme="technical" 
                  limit={5} 
                  showSearchFilter={false} 
                />
              </div>
            </div>
          )}

          {activeTab === "tickets" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold uppercase tracking-wider text-emerald-400">/dev/tickets directory</h3>
              </div>
              <TicketList 
                tickets={tickets} 
                onRefresh={onRefresh} 
                showToast={showToast} 
                theme="technical" 
              />
            </div>
          )}

          {activeTab === "profile" && (
            <Profile 
              profile={profile} 
              onRefresh={onRefresh} 
              showToast={showToast} 
              theme="technical" 
            />
          )}

          {activeTab === "password" && (
            <ChangePassword 
              showToast={showToast} 
              theme="technical" 
            />
          )}
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-slate-900 border-t border-slate-800 z-50 p-2 pb-[calc(0.5rem+var(--safe-area-bottom))] flex justify-around gap-1 font-mono">
        <button
          onClick={() => setActiveTab("overview")}
          className={`flex-1 flex flex-col items-center justify-center py-1.5 rounded-lg text-[9px] font-bold uppercase tracking-wider transition-all ${
            activeTab === "overview" ? "bg-slate-950 text-emerald-400 border border-emerald-900/40 shadow-md" : "text-slate-400 hover:text-slate-200"
          }`}
        >
          <Cpu size={14} className="mb-0.5" />
          <span>sys.overview</span>
        </button>
        <button
          onClick={() => setActiveTab("tickets")}
          className={`flex-1 flex flex-col items-center justify-center py-1.5 rounded-lg text-[9px] font-bold uppercase tracking-wider transition-all ${
            activeTab === "tickets" ? "bg-slate-950 text-emerald-400 border border-emerald-900/40 shadow-md" : "text-slate-400 hover:text-slate-200"
          }`}
        >
          <Database size={14} className="mb-0.5" />
          <span>db.tickets</span>
        </button>
        <button
          onClick={() => setActiveTab("profile")}
          className={`flex-1 flex flex-col items-center justify-center py-1.5 rounded-lg text-[9px] font-bold uppercase tracking-wider transition-all ${
            activeTab === "profile" ? "bg-slate-950 text-emerald-400 border border-emerald-900/40 shadow-md" : "text-slate-400 hover:text-slate-200"
          }`}
        >
          <User size={14} className="mb-0.5" />
          <span>usr.profile</span>
        </button>
        <button
          onClick={() => setActiveTab("password")}
          className={`flex-1 flex flex-col items-center justify-center py-1.5 rounded-lg text-[9px] font-bold uppercase tracking-wider transition-all ${
            activeTab === "password" ? "bg-slate-950 text-emerald-400 border border-emerald-900/40 shadow-md" : "text-slate-400 hover:text-slate-200"
          }`}
        >
          <KeyRound size={14} className="mb-0.5" />
          <span>sys.access</span>
        </button>
      </nav>
    </div>
  );
}

"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const router = useRouter();

  const handleLogin = (e) => {
    e.preventDefault();
    // 🛡️ Hardcoded Credentials
    if (email === "Admin@gmail.com" && password === "1234") {
      localStorage.setItem("admin_auth", "true"); // Local session
      router.push("/admin/logistics");
    } else {
      setError(true);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 font-['Poppins',sans-serif]">
      <form onSubmit={handleLogin} className="bg-white p-10 rounded-[35px] shadow-sm border border-slate-200 w-full max-w-md">
        <h2 className="text-[19px] font-semibold text-slate-900 mb-6">admin authentication</h2>
        
        <div className="space-y-4">
          <div>
            <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">email node</label>
            <input 
              type="email" 
              className="w-full mt-1 px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-[14px] outline-none focus:border-blue-400 transition-all"
              placeholder="Admin@gmail.com"
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">security key</label>
            <input 
              type="password" 
              className="w-full mt-1 px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-[14px] outline-none focus:border-blue-400 transition-all"
              placeholder="****"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          {error && <p className="text-[10px] font-bold text-rose-500">invalid credentials</p>}
          <button className="w-full py-4 bg-slate-900 text-white rounded-2xl text-[12px] font-bold hover:bg-black transition-all">
            access command center
          </button>
        </div>
      </form>
    </div>
  );
}
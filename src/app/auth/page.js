// "use client";

// import { useState } from "react";
// import Image from "next/image";
// import Link from "next/link"; // Import Link
// import { signIn } from "next-auth/react";
// import toast, { Toaster } from "react-hot-toast";
// import { ArrowLeft } from "lucide-react"; // Import Icon

// export default function AuthPage() {
//   const [mode, setMode] = useState("signin");
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [loading, setLoading] = useState(false);

//   const handleGoogleLogin = async () => {
//     setLoading(true);
//     await signIn("google");
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       if (mode === "signup") {
//         const res = await fetch("/api/signup", {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({ name, email, password }),
//         });

//         const data = await res.json();
//         if (!res.ok) throw new Error(data.error || "Signup failed");
        
//         toast.success("Identity established. Redirecting...");

//         const result = await signIn("credentials", {
//           email,
//           password,
//           redirect: false,
//         });

//         if (result?.error) throw new Error("Automatic login failed");
//         window.location.href = "/plans";

//       } else {
//         const result = await signIn("credentials", {
//           email,
//           password,
//           redirect: false,
//         });

//         if (result?.error) throw new Error("Invalid credentials");
//         window.location.href = "/plans";
//       }
//     } catch (err) {
//       toast.error(err.message);
//       setLoading(false);
//     }
//   };

//   return (
// //     <main className="min-h-screen w-full bg-[#F8FAFC] flex items-center justify-center p-4 md:p-8 font-['Poppins',sans-serif] relative overflow-hidden">
// //       <Toaster position="top-right" />
      
      
// //       <div className="absolute top-0 left-0 w-full h-full z-0 opacity-[0.03] pointer-events-none" 
// //            style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='28' height='49' viewBox='0 0 28 49' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M13.99 9.25l13 7.5v15l-13 7.5L1 31.75v-15l12.99-7.5zM3 17.47v12.81l11 6.35 11-6.35V17.47L14 11.11 3 17.47z' fill='%233956BC'/%3E%3C/svg%3E")` }} />

// //       <div className="w-full max-w-6xl grid lg:grid-cols-12 bg-white shadow-2xl rounded-[2.5rem] overflow-hidden relative z-10 border border-slate-100">

// //       {/* Left Side: Branding */}
// // <div className="lg:col-span-5 p-4 md:p-10 border-r border-slate-100 bg-slate-50/50 hidden lg:flex flex-col justify-between relative">
// //   <div>
// //     <Image 
// //       src="/assets/logobrandsync.png" 
// //       alt="BrandSync" 
// //       width={200} 
// //       height={90} 
// //       className="mb-7" 
// //     />
    
// //     <div className="space-y-6">
// //       <h1 className="text-3xl font-semibold text-slate-900">
// //         {mode === "signup" 
// //           ? "Scale your reputation on autopilot." 
// //           : "System Access: Authorized Entry Only."}
// //       </h1>
      
// //       <div className="space-y-4">
// //         <p className="text-slate-500 font-medium text-sm leading-relaxed">
// //           {mode === "signup" 
// //             ? "Deploying specialized AI infrastructure to intercept feedback, automate reviews, and build local market dominance." 
// //             : "Re-establishing connection to your growth nodes and reputation analytics dashboard."}
// //         </p>

// //         {/* Technical Feature list for high-end feel */}
// //         <div className="pt-4 space-y-3">
// //           <div className="flex items-center gap-3 text-[14px] font-base text-slate-400  ">
// //             <div className="w-1 h-1 rounded-full bg-[#3956BC]" />
// //             Negative Feedback Shield
// //           </div>
// //           <div className="flex items-center gap-3 text-[14px] font-base text-slate-400  ">
// //             <div className="w-1 h-1 rounded-full bg-[#3956BC]" />
// //             AI-Driven Customer Nudges
// //           </div>
// //           <div className="flex items-center gap-3 text-[14px] font-base text-slate-400  ">
// //             <div className="w-1 h-1 rounded-full bg-[#3956BC]" />
// //             Enterprise Hardware Sync
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   </div>
  
// //   <div className="flex flex-col gap-6">
// //     {/* BACK TO HOME - Positioned above copyright */}
// //     <Link 
// //       href="/" 
// //       className="flex items-center gap-3 mt-4  text-sky-400 hover:text-[#3956BC] transition-all group w-fit"
// //     >
// //       <div className="p-1  bg-white rounded-xl border border-slate-200 shadow-sm group-hover:border-[#3956BC] group-hover:shadow-md transition-all">
// //         <ArrowLeft size={13} />
// //       </div>
// //       <span className="text-[14px] font-base ">Back To Home</span>
// //     </Link>

// //     {/* AUTOMATIC YEAR COPYRIGHT */}
// //     <div className="text-[12px] font-base  text-slate-200 ">
// //       © {new Date().getFullYear()} BrandSync Architecture
// //     </div>
// //   </div>
// // </div>

// //         {/* Right Side: Form */}
// //         <div className="lg:col-span-7 p-8 md:p-12 bg-white">
// //           <div className="max-w-sm mx-auto w-full">
// //             <button 
// //               onClick={handleGoogleLogin} 
// //               disabled={loading}
// //               className="w-full flex items-center justify-center gap-3 border border-slate-200 py-3.5 rounded-2xl hover:bg-slate-50 transition-all active:scale-[0.98] disabled:opacity-50"
// //             >
// //               <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-5 h-5" alt="Google" />
// //               <span className="text-[14px] font-[600] text-slate-700">Continue with Google</span>
// //             </button>

// //             <div className="relative my-8">
// //               <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-slate-100"></span></div>
// //               <div className="relative flex justify-center text-[14px] font-base"><span className="bg-white px-4 text-slate-300">Or use email empire</span></div>
// //             </div>

// //             <div className="flex gap-6 mb-6">
// //               {["signin", "signup"].map(m => (
// //                 <button key={m} onClick={() => setMode(m)}
// //                   className={`text-[14px] font-[500] cursor-pointer transition-all ${mode === m ? "text-[#3956BC] border-b-2 border-[#3956BC] pb-1" : "text-slate-400"}`}>
// //                   {m === "signin" ? "Sign In" : "Register"}
// //                 </button>
// //               ))}
// //             </div>

// //             <form onSubmit={handleSubmit} className="space-y-4">
// //               {mode === "signup" && (
// //                 <div className="space-y-1">
// //                   <label className="text-[13px] font-[450]   text-slate-400">Full Name</label>
// //                   <input type="text" value={name} onChange={e => setName(e.target.value)} required className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-100 outline-none focus:border-[#3956BC] transition-all text-sm font-base" placeholder="John Doe" />
// //                 </div>
// //               )}

// //               <div className="space-y-1">
// //                 <label className="text-[13px] font-[450]   text-slate-400">Email Address</label>
// //                 <input type="email" value={email} onChange={e => setEmail(e.target.value)} required className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-100 outline-none focus:border-[#3956BC] transition-all text-sm font-base" placeholder="ceo@company.com" />
// //               </div>

// //               <div className="space-y-1">
// //                 <label className="text-[13px] font-[450]   text-slate-400">Password</label>
// //                 <input type="password" value={password} onChange={e => setPassword(e.target.value)} required className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-100 outline-none focus:border-[#3956BC] transition-all text-sm font-base" placeholder="••••••••" />
// //               </div>

// //               <button 
// //                 disabled={loading} 
// //                 className="w-full py-4 rounded-2xl text-[14px] font-[500]  text-white bg-[#3956BC] shadow-xl shadow-blue-900/10 hover:bg-black cursor-pointer transition-all active:scale-[0.98] disabled:opacity-50"
// //               >
// //                 {loading ? "Synchronizing..." : mode === 'signin' ? "Enter Console" : "Establish Identity"}
// //               </button>
// //             </form>
// //           </div>
// //         </div>
// //       </div>
// //     </main>

// <main className="min-h-screen w-full flex items-center justify-center p-3 sm:p-6 md:p-8 font-['Poppins',sans-serif] relative overflow-hidden">
//   <Toaster position="top-right" />
  
//   {/* Background Pattern */}
//   <div className="absolute top-0 left-0 w-full h-full z-0 opacity-[0.03] pointer-events-none" 
//        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='28' height='49' viewBox='0 0 28 49' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M13.99 9.25l13 7.5v15l-13 7.5L1 31.75v-15l12.99-7.5zM3 17.47v12.81l11 6.35 11-6.35V17.47L14 11.11 3 17.47z' fill='%233956BC'/%3E%3C/svg%3E")` }} />

//   {/* Main Card Wrapper */}
//   <div className="w-full max-w-6xl flex flex-col lg:grid lg:grid-cols-12   overflow-hidden relative z-10 ">

//     {/* Left Side: Branding */}
//     <div className="lg:col-span-5 p-6 md:p-10 border-b lg:border-b-0 lg:border-r border-slate-100 bg-slate-50/50 hidden lg:flex flex-col justify-between relative">
//       <div>
//         <Image 
//           src="/assets/logobrandsync.png" 
//           alt="BrandSync" 
//           width={200} 
//           height={90} 
//           className="mb-7" 
//         />
        
//         <div className="space-y-6">
//           <h1 className="text-2xl md:text-3xl font-semibold text-slate-900 leading-tight">
//             {mode === "signup" 
//               ? "Scale your reputation on autopilot." 
//               : "System Access: Authorized Entry Only."}
//           </h1>
          
//           <div className="space-y-4">
//             <p className="text-slate-500 font-medium text-sm leading-relaxed">
//               {mode === "signup" 
//                 ? "Deploying specialized AI infrastructure to intercept feedback, automate reviews, and build local market dominance." 
//                 : "Re-establishing connection to your growth nodes and reputation analytics dashboard."}
//             </p>

//             {/* Technical Feature list for high-end feel */}
//             <div className="pt-2 space-y-3">
//               <div className="flex items-center gap-3 text-[14px] font-base text-slate-400">
//                 <div className="w-1.5 h-1.5 rounded-full bg-[#3956BC]" />
//                 Negative Feedback Shield
//               </div>
//               <div className="flex items-center gap-3 text-[14px] font-base text-slate-400">
//                 <div className="w-1.5 h-1.5 rounded-full bg-[#3956BC]" />
//                 AI-Driven Customer Nudges
//               </div>
//               <div className="flex items-center gap-3 text-[14px] font-base text-slate-400">
//                 <div className="w-1.5 h-1.5 rounded-full bg-[#3956BC]" />
//                 Enterprise Hardware Sync
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
      
//       <div className="flex flex-col gap-6 pt-6">
//         {/* BACK TO HOME - Positioned above copyright */}
//         <Link 
//           href="/" 
//           className="flex items-center gap-3 mt-4 text-sky-400 hover:text-[#3956BC] transition-all group w-fit"
//         >
//           <div className="p-1 bg-white rounded-xl border border-slate-200 shadow-sm group-hover:border-[#3956BC] group-hover:shadow-md transition-all">
//             <ArrowLeft size={13} />
//           </div>
//           <span className="text-[14px] font-base">Back To Home</span>
//         </Link>

//         {/* AUTOMATIC YEAR COPYRIGHT */}
//         <div className="text-[12px] font-base text-slate-200">
//           © {new Date().getFullYear()} BrandSync Architecture
//         </div>
//       </div>
//     </div>

//     {/* Right Side: Form */}
//     <div className="lg:col-span-7 p-5 sm:p-8 md:p-12  flex items-center justify-center">
//       <div className="max-w-sm mx-auto w-full">
        
//         {/* Mobile branding visibility header (Hidden on desktop) */}
//         <div className="block lg:hidden text-center mb-6">
//           <img 
//             src="/assets/logobrandsync.png" 
//             alt="BrandSync" 
//             className="h-15 mx-auto mb-3 object-contain"
//           />
//           <h1 className="text-lg font-semibold text-slate-900 px-2">
//             {mode === "signup" ? "Scale your reputation." : "System Access Entry"}
//           </h1>
//         </div>

//         <button 
//           onClick={handleGoogleLogin} 
//           disabled={loading}
//           className="w-full flex items-center justify-center gap-3  py-3 md:py-3.5 rounded-2xl hover:bg-slate-50 transition-all active:scale-[0.98] disabled:opacity-50"
//         >
//           <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-5 h-5" alt="Google" />
//           <span className="text-[14px] font-[600] text-slate-700">Continue with Google</span>
//         </button>

//         <div className="relative my-6 md:my-8">
//           <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-slate-100"></span></div>
//           <div className="relative flex justify-center text-[13px] md:text-[14px] font-base"><span className="bg-white px-4 text-slate-300">Or use email empire</span></div>
//         </div>

//         <div className="flex gap-6 mb-5 md:mb-6 border-b border-slate-50">
//           {["signin", "signup"].map(m => (
//             <button key={m} onClick={() => setMode(m)}
//               className={`text-[14px] font-[500] cursor-pointer transition-all pb-2 ${mode === m ? "text-[#3956BC] border-b-2 border-[#3956BC]" : "text-slate-400"}`}>
//               {m === "signin" ? "Sign In" : "Register"}
//             </button>
//           ))}
//         </div>

//         <form onSubmit={handleSubmit} className="space-y-3 md:space-y-4">
//           {mode === "signup" && (
//             <div className="space-y-1">
//               <label className="text-[13px] font-[450] text-slate-400">Full Name</label>
//               <input type="text" value={name} onChange={e => setName(e.target.value)} required className="w-full px-4 py-3.5 md:px-5 md:py-4 rounded-2xl bg-slate-50 border border-slate-100 outline-none focus:border-[#3956BC] transition-all text-sm font-base" placeholder="John Doe" />
//             </div>
//           )}

//           <div className="space-y-1">
//             <label className="text-[13px] font-[450] text-slate-400">Email Address</label>
//             <input type="email" value={email} onChange={e => setEmail(e.target.value)} required className="w-full px-4 py-3.5 md:px-5 md:py-4 rounded-2xl bg-slate-50 border border-slate-100 outline-none focus:border-[#3956BC] transition-all text-sm font-base" placeholder="ceo@company.com" />
//           </div>

//           <div className="space-y-1">
//             <label className="text-[13px] font-[450] text-slate-400">Password</label>
//             <input type="password" value={password} onChange={e => setPassword(e.target.value)} required className="w-full px-4 py-3.5 md:px-5 md:py-4 rounded-2xl bg-slate-50 border border-slate-100 outline-none focus:border-[#3956BC] transition-all text-sm font-base" placeholder="••••••••" />
//           </div>

//           <button 
//             disabled={loading} 
//             className="w-full py-3.5 md:py-4 mt-2 rounded-2xl text-[14px] font-[500] text-white bg-[#3956BC] shadow-xl shadow-blue-900/10 hover:bg-black cursor-pointer transition-all active:scale-[0.98] disabled:opacity-50"
//           >
//             {loading ? "Synchronizing..." : mode === 'signin' ? "Enter Console" : "Establish Identity"}
//           </button>
//         </form>

//         {/* Mobile-only footer links to mirror desktop experience layout tightly */}
//         <div className="flex items-center justify-between mt-8 pt-4 border-t border-slate-100 lg:hidden">
//           <Link href="/" className="flex items-center gap-2 text-sky-400 text-xs">
//             <ArrowLeft size={11} /> Back Home
//           </Link>
//           <span className="text-[11px] text-slate-300">
//             © {new Date().getFullYear()} BrandSync
//           </span>
//         </div>

//       </div>
//     </div>
//   </div>
// </main>
//   );
// }


// This COde this Commented By Aditya Salokhe 
"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link"; 
import { signIn } from "next-auth/react";
import toast, { Toaster } from "react-hot-toast";
import { ArrowLeft } from "lucide-react"; 

export default function AuthPage() {
  const [mode, setMode] = useState("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGoogleLogin = async () => {
    setLoading(true);
    await signIn("google", { callbackUrl: "/dashboard" }); // Ensures Google login hits the dashboard gate
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (mode === "signup") {
        const res = await fetch("/api/signup", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, password }),
        });

        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Signup failed");
        
        toast.success("Identity established. Redirecting...");

        const result = await signIn("credentials", {
          email,
          password,
          redirect: false,
        });

        if (result?.error) throw new Error("Automatic login failed");
        window.location.href = "/dashboard"; // Changed to dashboard

      } else {
        const result = await signIn("credentials", {
          email,
          password,
          redirect: false,
        });

        if (result?.error) throw new Error("Invalid credentials");
        window.location.href = "/dashboard"; // Changed to dashboard
      }
    } catch (err) {
      toast.error(err.message);
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen w-full flex items-center justify-center p-3 sm:p-6 md:p-8 font-['Poppins',sans-serif] relative overflow-hidden">
      <Toaster position="top-right" />
      
      {/* Background Pattern */}
      <div className="absolute top-0 left-0 w-full h-full z-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='28' height='49' viewBox='0 0 28 49' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M13.99 9.25l13 7.5v15l-13 7.5L1 31.75v-15l12.99-7.5zM3 17.47v12.81l11 6.35 11-6.35V17.47L14 11.11 3 17.47z' fill='%233956BC'/%3E%3C/svg%3E")` }} />

      {/* Main Card Wrapper */}
      <div className="w-full max-w-6xl flex flex-col lg:grid lg:grid-cols-12   overflow-hidden relative z-10 ">

        {/* Left Side: Branding */}
        <div className="lg:col-span-5 p-6 md:p-10 border-b lg:border-b-0 lg:border-r border-slate-100 bg-slate-50/50 hidden lg:flex flex-col justify-between relative">
          <div>
            <Image 
              src="/assets/logobrandsync.png" 
              alt="BrandSync" 
              width={200} 
              height={90} 
              className="mb-7" 
            />
            
            <div className="space-y-6">
              <h1 className="text-2xl md:text-3xl font-semibold text-slate-900 leading-tight">
                {mode === "signup" 
                  ? "Scale your reputation on autopilot." 
                  : "System Access: Authorized Entry Only."}
              </h1>
              
              <div className="space-y-4">
                <p className="text-slate-500 font-medium text-sm leading-relaxed">
                  {mode === "signup" 
                    ? "Deploying specialized AI infrastructure to intercept feedback, automate reviews, and build local market dominance." 
                    : "Re-establishing connection to your growth nodes and reputation analytics dashboard."}
                </p>

                {/* Technical Feature list for high-end feel */}
                <div className="pt-2 space-y-3">
                  <div className="flex items-center gap-3 text-[14px] font-base text-slate-400">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#3956BC]" />
                    Negative Feedback Shield
                  </div>
                  <div className="flex items-center gap-3 text-[14px] font-base text-slate-400">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#3956BC]" />
                    AI-Driven Customer Nudges
                  </div>
                  <div className="flex items-center gap-3 text-[14px] font-base text-slate-400">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#3956BC]" />
                    Enterprise Hardware Sync
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col gap-6 pt-6">
            <Link 
              href="/" 
              className="flex items-center gap-3 mt-4 text-sky-400 hover:text-[#3956BC] transition-all group w-fit"
            >
              <div className="p-1 bg-white rounded-xl border border-slate-200 shadow-sm group-hover:border-[#3956BC] group-hover:shadow-md transition-all">
                <ArrowLeft size={13} />
              </div>
              <span className="text-[14px] font-base">Back To Home</span>
            </Link>

            <div className="text-[12px] font-base text-slate-200">
              © {new Date().getFullYear()} BrandSync Architecture
            </div>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="lg:col-span-7 p-5 sm:p-8 md:p-12   flex items-center justify-center">
          <div className="max-w-sm mx-auto w-full">
            
            <div className="block lg:hidden text-center mb-6">
              <img 
                src="/assets/logobrandsync.png" 
                alt="BrandSync" 
                className="h-15 mx-auto mb-3 object-contain"
              />
              <h1 className="text-lg font-semibold text-slate-900 px-2">
                {mode === "signup" ? "Scale your reputation." : "System Access Entry"}
              </h1>
            </div>

            <button 
              onClick={handleGoogleLogin} 
              disabled={loading}
              className="w-full flex items-center justify-center gap-3   py-3 md:py-3.5 rounded-2xl hover:bg-slate-50 transition-all active:scale-[0.98] disabled:opacity-50"
            >
              <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-5 h-5" alt="Google" />
              <span className="text-[14px] font-[600] text-slate-700">Continue with Google</span>
            </button>

            <div className="relative my-6 md:my-8">
              <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-slate-100"></span></div>
              <div className="relative flex justify-center text-[13px] md:text-[14px] font-base"><span className="bg-white px-4 text-slate-300">Or use email empire</span></div>
            </div>

            <div className="flex gap-6 mb-5 md:mb-6 border-b border-slate-50">
              {["signin", "signup"].map(m => (
                <button key={m} onClick={() => setMode(m)}
                  className={`text-[14px] font-[500] cursor-pointer transition-all pb-2 ${mode === m ? "text-[#3956BC] border-b-2 border-[#3956BC]" : "text-slate-400"}`}>
                  {m === "signin" ? "Sign In" : "Register"}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="space-y-3 md:space-y-4">
              {mode === "signup" && (
                <div className="space-y-1">
                  <label className="text-[13px] font-[450] text-slate-400">Full Name</label>
                  <input type="text" value={name} onChange={e => setName(e.target.value)} required className="w-full px-4 py-3.5 md:px-5 md:py-4 rounded-2xl bg-slate-50 border border-slate-100 outline-none focus:border-[#3956BC] transition-all text-sm font-base" placeholder="John Doe" />
                </div>
              )}

              <div className="space-y-1">
                <label className="text-[13px] font-[450] text-slate-400">Email Address</label>
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} required className="w-full px-4 py-3.5 md:px-5 md:py-4 rounded-2xl bg-slate-50 border border-slate-100 outline-none focus:border-[#3956BC] transition-all text-sm font-base" placeholder="ceo@company.com" />
              </div>

              <div className="space-y-1">
                <label className="text-[13px] font-[450] text-slate-400">Password</label>
                <input type="password" value={password} onChange={e => setPassword(e.target.value)} required className="w-full px-4 py-3.5 md:px-5 md:py-4 rounded-2xl bg-slate-50 border border-slate-100 outline-none focus:border-[#3956BC] transition-all text-sm font-base" placeholder="••••••••" />
              </div>

              <button 
                disabled={loading} 
                className="w-full py-3.5 md:py-4 mt-2 rounded-2xl text-[14px] font-[500] text-white bg-[#3956BC] shadow-xl shadow-blue-900/10 hover:bg-black cursor-pointer transition-all active:scale-[0.98] disabled:opacity-50"
              >
                {loading ? "Synchronizing..." : mode === 'signin' ? "Enter Console" : "Establish Identity"}
              </button>
            </form>

            <div className="flex items-center justify-between mt-8 pt-4 border-t border-slate-100 lg:hidden">
              <Link href="/" className="flex items-center gap-2 text-sky-400 text-xs">
                <ArrowLeft size={11} /> Back Home
              </Link>
              <span className="text-[11px] text-slate-300">
                © {new Date().getFullYear()} BrandSync
              </span>
            </div>

          </div>
        </div>
      </div>
    </main>
  );
}

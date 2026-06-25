// import Navbar from "../components/common/Navbar.server";
// import Footer from "../components/common/Footer";
// import { Toaster } from "react-hot-toast";

// export default function MarketingLayout({ children }) {
//   return (
//     <>
//       <Navbar />

//       {children}

//       <Toaster
//         position="top-right"
//         toastOptions={{
//           duration: 3500,
//           style: {
//             borderRadius: "14px",
//             background: "#0f172a", // slate-900
//             color: "#ffffff",
//             fontSize: "13px",
//             boxShadow: "0 10px 30px rgba(15,23,42,.35)",
//           },
//           success: {
//             iconTheme: {
//               primary: "#3957BB",
//               secondary: "#ffffff",
//             },
//           },
//           error: {
//             iconTheme: {
//               primary: "#ef4444",
//               secondary: "#ffffff",
//             },
//           },
//         }}
//       />

//       <Footer />
//     </>
//   );
// }




import Navbar from "../components/common/Navbar.server";
import Footer from "../components/common/Footer";
import { Toaster } from "react-hot-toast";
import { SessionProvider } from "next-auth/react"; // 1. Import this


export default function MarketingLayout({ children }) {
  return (
    <SessionProvider> {/* 2. Wrap everything in SessionProvider */}
      <Navbar />
      {children}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3500,
          style: {
            borderRadius: "14px",
            background: "#0f172a",
            color: "#ffffff",
            fontSize: "13px",
            boxShadow: "0 10px 30px rgba(15,23,42,.35)",
          },
          success: {
            iconTheme: { primary: "#3957BB", secondary: "#ffffff" },
          },
          error: {
            iconTheme: { primary: "#ef4444", secondary: "#ffffff" },
          },
        }}
      />
      <Footer />
    </SessionProvider>
  );
}
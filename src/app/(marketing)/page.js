// import { auth } from "../../auth"; // Ensure this matches your Auth.js path
// import HeroSection from "./components/HeroSection";
// import PricingSection from "./components/PricingSection";
// import FeaturesSection from "./components/FeaturesSection";
// import ProductSection from "./components/ProductSection";
// import HomeCTASection from "./components/HomeCTASection"

// export default async function MarketingHomePage() {
//   const session = await auth();
//   const user = session?.user;

//   return (
//     <div className="w-full bg-white font-['Poppins',sans-serif] overflow-x-hidden">
//       <main>
      
//         <HeroSection user={user} />
//         <FeaturesSection/>
//         {/* <ProductSection/> */}
//         <PricingSection />
//         <HomeCTASection/>
//       </main>
//     </div>
//   );
// }


import { auth } from "../../auth";
import { redirect } from "next/navigation";

import HeroSection from "./components/HeroSection";
import PricingSection from "./components/PricingSection";
import FeaturesSection from "./components/FeaturesSection";
import ProductSection from "./components/ProductSection";
import HomeCTASection from "./components/HomeCTASection";

export default async function MarketingHomePage() {
  const session = await auth();
  const user = session?.user;

  // User already has a valid login session
  if (user?.id) {
    redirect("/auth/gateway");
  }

  return (
    <div className="w-full bg-white font-['Poppins',sans-serif] overflow-x-hidden">
      <main>
        <HeroSection user={user} />

        <FeaturesSection />

        {/* <ProductSection /> */}

        <PricingSection />

        <HomeCTASection />
      </main>
    </div>
  );
}
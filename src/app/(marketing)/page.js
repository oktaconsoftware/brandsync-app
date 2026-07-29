import { auth } from "../../auth"; // Ensure this matches your Auth.js path
import HeroSection from "./components/HeroSection";
import MarketingContent from "./components/MarketingContent";

export default async function MarketingHomePage() {
  const session = await auth();
  const user = session?.user;

  return (
    <div className="w-full bg-white font-['Poppins',sans-serif] overflow-x-hidden">
      <main>
        {/* Pass the user prop for the merged Navbar inside HeroSection */}
        <HeroSection user={user} />
        
        {/* Render the rest of the interactive marketing content */}
        <MarketingContent />
      </main>
    </div>
  );
}
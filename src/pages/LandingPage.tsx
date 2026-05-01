import Footer from "../components/layout/Footer";
import LandingHeader from "./landingpage/LandingHeader";
import LandingHero from "./landingpage/LandingHero";
import LandingFeatures from "./landingpage/LandingFeatures";
import LandingReviews from "./landingpage/LandingReviews";

export default function LandingPage() {
  return (
    <div className="min-h-screen text-gray-900 bg-gradient-to-br from-gray-50 to-white dark:from-dark dark:to-black dark:text-white">
      <LandingHeader />

      {/* content spacing for fixed header */}
      <div className="pt-24">
        <LandingHero />
        <LandingFeatures />
        <LandingReviews />
      </div>

      <Footer />
    </div>
  );
}

import Hero from "../components/Hero";
import DashboardStats from "../components/DashboardStats";
import LanguageCards from "../components/LanguageCards";
import FeatureCards from "../components/FeatureCards";
import ProgressSection from "../components/ProgressSection";

function Home() {
  return (
    <div className="space-y-8">
      <Hero />
      <DashboardStats />
      <LanguageCards />
      <FeatureCards />
      <ProgressSection />
    </div>
  );
}

export default Home;
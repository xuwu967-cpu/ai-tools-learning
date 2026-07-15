import HeroSection from '../components/home/HeroSection';
import RecommendedPaths from '../components/home/RecommendedPaths';
import FeaturedTools from '../components/home/FeaturedTools';

export default function HomePage() {
  return (
    <div className="animate-fade-in">
      <HeroSection />
      <RecommendedPaths />
      <FeaturedTools />
    </div>
  );
}

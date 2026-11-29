import { Container } from 'react-bootstrap';
import HeroSection from '../components/home/HeroSection';
import CategoryCards from '../components/home/CategoryCards';
import TrendingCarousel from '../components/home/TrendingCarousel';

const HomePage = () => {
  return (
    <div>
      <HeroSection />
      <CategoryCards />
      <TrendingCarousel />
    </div>
  );
};

export default HomePage;

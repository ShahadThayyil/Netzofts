import Hero from '../components/sections/Hero';
import Vision from '../components/sections/Vision'; // New
import Services from '../components/sections/Services'; // You have this
import Projects from '../components/sections/Projects'; // New
import TechStack from '../components/sections/TechStack';
import Marquee from '../components/sections/Marquee';

const Home = () => {
  return (
    <div className="bg-black text-white selection:bg-purple-500 selection:text-white">
      {/* 1. Hero Section */}
      <Hero />
      
      {/* 2. Vision & Stats */}
      <Marquee />
      <Vision />
      <TechStack />
      
      {/* 3. Services Grid */}
      <Services />
      
      {/* 4. Portfolio / Projects */}
      <Projects />
      
      {/* Next would be: Team, Blog, or Contact CTA */}
    </div>
  );
};

export default Home;    
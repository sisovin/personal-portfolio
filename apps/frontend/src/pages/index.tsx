import Hero from '../components/sections/Hero';
import ProjectsGrid from '../components/sections/ProjectsGrid';
import SkillsChart from '../components/sections/SkillsChart';
import { Testimonials, type Testimonial } from '../components/sections/Testimonials';

const testimonials: readonly Testimonial[] = [];

const HomePage = () => {
  return (
    <div>
      <Hero />
      <SkillsChart />
      <ProjectsGrid />
      <Testimonials testimonials={testimonials} />
    </div>
  );
};

export default HomePage;

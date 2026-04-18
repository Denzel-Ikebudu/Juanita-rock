import Hero from "../src/components/Hero/Hero";
import About from '../src/components/About/About';
import BookSection from '../src/components/BookSection/BookSection';
import Services from "../src/components/Services/Services";
import Testimonials from "../src/components/Testimonials/Testimonials";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <BookSection />
      <Services />
      <Testimonials />
    </>
  );
}
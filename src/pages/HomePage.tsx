import Hero from "../components/Hero";
import Services from "../components/Services";
import Industries from "../components/Industries";
import Projects from "../components/Projects";
import Contact from "../components/Contact";

export default function HomePage() {
  return (
    <div>
      <Hero />
      <Services />
      <Industries />
      <Projects />
      <Contact />
    </div>
  );
}
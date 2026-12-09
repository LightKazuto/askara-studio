import Hero from "../components/sections/Hero";
import Features from "../components/sections/Features";
import Products from "../components/sections/Products";
import Process from "../components/sections/Process";
import About from "../components/sections/About";
import Contact from "../components/sections/Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Features />
      <Products />
      <Process />
      <About />
      <Contact />
    </>
  );
}

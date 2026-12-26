import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import About from "./sections/About";
import Contact from "./sections/Contact";
import Education from "./sections/Education";
import Hero from "./sections/Hero";
import Projects from "./sections/Projects";
import Skills from "./sections/Skills";

export default function App() {
  return (
    <div className="min-h-screen bg-bg-dark text-white">
      <Navbar />
      <main>
        <Hero />
        <About/>
        <Skills/>
        <Projects/>
        <Education/>
        <Contact/>
      </main>
      <Footer/>
    </div>
  );
}
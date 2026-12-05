import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Offerings from "./components/Offerings";
import Gallery from "./components/Gallery";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-neutral-950 font-sans text-neutral-200">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Offerings />
        <Gallery />
      </main>
      <Footer />
    </div>
  );
}

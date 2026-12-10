import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Offerings from "./components/Offerings";
import Gallery from "./components/Gallery";
import Footer from "./components/Footer";
import Contact from "./components/Contact";

export default function App() {
  return (
    <div className="min-h-screen bg-neutral-950 font-sans text-neutral-200">
      <Navbar />
      <main>
        <Hero />
        <About />
        <section className="relative h-64 w-full overflow-hidden md:h-96">
          <img src="/media/barra-copas.jpeg" alt="Barra con copas en HEAT Madrid" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-neutral-950/40" />
        </section>
        <Offerings />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

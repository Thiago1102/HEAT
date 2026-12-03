import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import EventsSection from "./components/EventsSection";
import VipBooking from "./components/VipBooking";
import Gallery from "./components/Gallery";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-neutral-950 font-sans text-neutral-200">
      <Navbar />
      <main>
        <Hero />
        <EventsSection />
        <VipBooking />
        <Gallery />
      </main>
      <Footer />
    </div>
  );
}

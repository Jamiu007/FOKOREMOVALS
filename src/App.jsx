import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Banner from "./components/Banner";
import About from "./components/About";
import WhyChoose from "./components/WhyChoose";
import CTA from "./components/CTA";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Banner />
        <About />
        <WhyChoose />
        <CTA />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

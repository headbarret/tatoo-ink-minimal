import "./styles.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutStrip from "./components/AboutStrip";
import StylesSection from "./components/StylesSection";
import MastersSection from "./components/MastersSection";
import TimelineSection from "./components/TimelineSection";
import ContactsSection from "./components/ContactsSection";
import Footer from "./components/Footer";
import { useEffect } from "react";
import { useScrollReveal } from "./hooks/useScrollReveal";

export default function App() {
  // Global scroll reveal for all sections
  useEffect(() => {
    const elements = document.querySelectorAll(".scroll-reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="app">
      <Navbar />
      <Hero />
      <AboutStrip />
      <StylesSection />
      <MastersSection />
      <TimelineSection />
      <ContactsSection />
      <Footer />
    </div>
  );
}

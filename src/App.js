import React, { useRef, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./sections/Home";
// import Gallary from "./sections/Gallary";
import Services from "./sections/Services";
import Testimonials from "./sections/Testimonials";
import About from "./sections/About";
import Contact from "./sections/Contact";
import Footer from "./components/Footer";

function useSectionFade(ref) {
  useEffect(() => {
    const handleScroll = () => {
      if (!ref.current) return;
      const top = ref.current.getBoundingClientRect().top;
      const visible = top < window.innerHeight - 80;
      if (visible) {
        ref.current.classList.add("fade-in");
      }
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [ref]);
}

function App() {
  const heroRef = useRef(null);
  const servicesRef = useRef(null);
  const testimonialsRef = useRef(null);
  const aboutRef = useRef(null);
  const contactRef = useRef(null);

  useSectionFade(servicesRef);
  useSectionFade(testimonialsRef);
  useSectionFade(aboutRef);
  useSectionFade(contactRef);

  return (
    <div className="bg-blue-50 min-h-screen text-blue-900 font-sans">
      <Navbar refs={{ heroRef, servicesRef, testimonialsRef, aboutRef, contactRef }} />
      <div ref={heroRef}><Hero /></div>
      <div ref={servicesRef} className="opacity-0 transition-all duration-700"><Services /></div>
      <div ref={testimonialsRef} className="opacity-0 transition-all duration-700"><Testimonials /></div>
      <div ref={aboutRef} className="opacity-0 transition-all duration-700"><About /></div>
      <div ref={contactRef} className="opacity-0 transition-all duration-700"><Contact /></div>
      <Footer />
    </div>
  );
}

export default App;
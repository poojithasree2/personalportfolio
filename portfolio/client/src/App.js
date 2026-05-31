// client/src/App.js
import React, { useEffect, useRef } from "react";
import Navbar   from "./components/Navbar";
import Hero     from "./components/Hero";
import About    from "./components/About";
import Skills   from "./components/Skills";
import Projects from "./components/Projects";
import Certs    from "./components/Certs";
import Experience from "./components/Experience";
import Contact  from "./components/Contact";
import Footer   from "./components/Footer";
import Cursor   from "./components/Cursor";

function App() {
  // Scroll-reveal observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Cursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Certs />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;

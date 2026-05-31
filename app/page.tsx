"use client";
import { useEffect } from "react";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import AboutOverview from "@/components/AboutOverview";
import SkillsMarquee from "@/components/SkillsMarquee";
import ProductRoad from "@/components/ProductRoad";
import Strategy from "@/components/Strategy";
import Work from "@/components/Work";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Writing from "@/components/Writing";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );

    const elements = document.querySelectorAll(".section-reveal");
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <main>
      <Nav />
      <Hero />
      <AboutOverview />
      <SkillsMarquee />
      <ProductRoad />
      <Strategy />
      <Work />
      <About />
      <Skills />
      <Writing />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}

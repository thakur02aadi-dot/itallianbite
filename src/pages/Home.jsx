import React from "react";
import Hero from "../components/Hero";
import About from "../components/About";
import Specialties from "../components/Specialties";
import WhyChooseUs from "../components/WhyChooseUs";
import Testimonials from "../components/Testimonials";
import CTASection from "../components/CTASection";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Specialties />
      <WhyChooseUs />
      <Testimonials />
      <CTASection />
    </>
  );
}

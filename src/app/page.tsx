"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollSmoother } from "gsap/all";
import { useRef, useState } from "react";
import HeroSection from "./components/layout/sections/HeroSection";
import Navbar from "./components/layout/Navbar";
import ProjectSection from "./components/layout/sections/ProjectSection";
import AboutSection from "./components/layout/sections/AboutSection";
import ContactSection from "./components/layout/sections/ContactSection";
import { Footer } from "./components/layout/Footer";
import { setSmoother } from "./utils/smoother";

import TransitionOverlay from "./components/ui/TransitionOverlay";
import { getSmoother } from "./utils/smoother";

export default function Home() {
  const scrollWrapper = useRef(null);
  const scrollContent = useRef(null);
  const overlayRef = useRef(null);
  const [targetSection, setTargetSection] = useState("");

  useGSAP(() => {
    gsap.registerPlugin(ScrollSmoother);

    const smoother = ScrollSmoother.create({
      wrapper: scrollWrapper.current,
      content: scrollContent.current,
      smooth: 1,
      normalizeScroll: true,
      effects: true,
      speed: 0.3,
    });

    setSmoother(smoother);
  });

  const handleNavigate = (id: string) => {
    const smoother = getSmoother();
    if (!smoother || !overlayRef.current) return;

    setTargetSection(id);

    const tl = gsap.timeline();

    // Wipe In
    tl.to(overlayRef.current, {
      y: "0%",
      duration: 0.6,
      ease: "power4.inOut",
      onComplete: () => {
        // Instant Jump
        smoother.scrollTo(`#${id}`, false, "top top");
      },
    })
      // Wipe Out (upwards)
      .to(overlayRef.current, {
        y: "-100%",
        duration: 0.6,
        ease: "power4.inOut",
        delay: 0.1,
      })
      // Reset position (instantly)
      .set(overlayRef.current, {
        y: "100%",
      });
  };

  return (
    <div className="font-body">
      <TransitionOverlay ref={overlayRef} sectionName={targetSection} />
      <Navbar onNavigate={handleNavigate} />
      <div ref={scrollWrapper} id="scroll-wrapper" className="mx-auto">
        <div ref={scrollContent} id="scroll-content">
          <main className="overflow-x-hidden">
            <div className="wrapper">
              <HeroSection onNavigate={handleNavigate} />
              <AboutSection />
              <ProjectSection />
              <ContactSection />
            </div>
          </main>
          <Footer />
        </div>
      </div>
    </div>
  );
}

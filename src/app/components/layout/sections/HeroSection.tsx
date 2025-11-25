"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollSmoother, ScrollTrigger, SplitText } from "gsap/all";
import React, { useRef } from "react";
import Marquee from "../../ui/Marquee";
import LinkButton from "../../ui/LinkButton";
import Button from "../../ui/Button";
import Magnetic from "../../ui/Magnetic";
import { getSmoother } from "@/app/utils/smoother";

gsap.registerPlugin(SplitText, ScrollTrigger, ScrollSmoother);

interface HeroSectionProps {
  onNavigate: (id: string) => void;
}

const HeroSection = ({ onNavigate }: HeroSectionProps) => {
  const title = useRef(null);
  const sectionRef = useRef(null);
  const buttonWrapper = useRef(null);

  useGSAP(() => {
    const split = SplitText.create(title.current, {
      type: "lines",
    });

    // Initial reveal animation
    gsap.from(split.lines, {
      duration: 1.5,
      y: 100,
      opacity: 0,
      stagger: 0.2,
      ease: "power4.out",
      delay: 0.5,
    });

    gsap.from(buttonWrapper.current, {
      duration: 1.5,
      y: 50,
      opacity: 0,
      ease: "power4.out",
      delay: 1.2,
    });

    // Scroll parallax effect
    gsap.to(title.current, {
      y: -100,
      opacity: 0,
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });
  });

  return (
    <section
      ref={sectionRef}
      className="h-[100vh] flex w-full lg:px-25 relative flex-col items-center justify-center pt-[96px]"
    >
      <h1
        ref={title}
        className="text-5xl lg:text-8xl uppercase font-title tracking-widest lg:leading-[1.1] text-center overflow-hidden"
      >
        Crafting polished <br /> digital experiences.
      </h1>
      <div
        ref={buttonWrapper}
        className="flex gap-4 mt-12 items-center justify-center z-20"
      >
        <Magnetic>
          <div className="inline-block">
            <Button
              text="Say Hi!"
              styleType="primary"
              onClick={() => onNavigate("contact")}
            />
          </div>
        </Magnetic>
        <Magnetic>
          <div className="inline-block">
            <LinkButton
              text="Download CV"
              styleType="secondary"
              link="/assets/resume_WF.pdf"
              type="file"
            />
          </div>
        </Magnetic>
      </div>
      <div aria-hidden={true}>
        <Marquee />
      </div>
    </section>
  );
};

export default HeroSection;

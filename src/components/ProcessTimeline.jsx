import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  {
    num: "01",
    title: "Send Photo or Customize",
    desc: "Upload your artwork in our Print Studio or send it directly on WhatsApp.",
  },
  {
    num: "02",
    title: "Digital Alignment Proof",
    desc: "We verify DPI resolution and send a clean mockup before a single drop of ink is pressed.",
  },
  {
    num: "03",
    title: "In-House Heat Press",
    desc: "Cured at 195°C using archival DTF and sublimation inks for wash-proof clarity.",
  },
  {
    num: "04",
    title: "24-Hour Dispatch",
    desc: "Packed in rigid kraft boxes and shipped across India with live tracking.",
  },
];

export default function ProcessTimeline() {
  const sectionRef = useRef(null);
  const lineRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleX: 0, transformOrigin: "left center" },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 75%",
              end: "bottom 65%",
              scrub: 0.6,
            },
          }
        );
      }

      gsap.from(".process-step", {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="py-16 sm:py-24 border-b border-[#E5E0D8]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <p className="font-mono text-xs uppercase tracking-widest text-[#121212]/55">
            04 / Production Workflow
          </p>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-[#121212] mt-2">
            From file to{" "}
            <span className="font-serif italic font-normal">doorstep.</span>
          </h2>
        </div>

        <div className="relative">
          <div className="hidden lg:block h-[1px] bg-[#E5E0D8] mb-8">
            <div ref={lineRef} className="h-full bg-[#121212]" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {STEPS.map((step) => (
              <div
                key={step.num}
                className="process-step border-t lg:border-t-0 border-[#E5E0D8] pt-5 lg:pt-0"
              >
                <span className="font-mono text-xs text-[#121212]/45">
                  {step.num}
                </span>
                <h3 className="font-display font-bold text-lg tracking-tight text-[#121212] mt-2">
                  {step.title}
                </h3>
                <p className="text-sm text-[#121212]/70 mt-2 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

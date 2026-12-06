import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { UploadCloud, Eye, Flame, PackageCheck } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  {
    num: "01",
    title: "Send Photo / Customize",
    desc: "Upload your memory or pick a studio graphic in our Live Print Studio.",
    icon: UploadCloud,
    accent: "#E63B2E",
  },
  {
    num: "02",
    title: "Free Digital Mockup",
    desc: "We check resolution & send a crisp alignment proof on WhatsApp before printing.",
    icon: Eye,
    accent: "#1D4ED8",
  },
  {
    num: "03",
    title: "HD Heat-Press Print",
    desc: "Pressed at 195°C using archival DTF & sublimation inks for wash-proof durability.",
    icon: Flame,
    accent: "#F59E0B",
  },
  {
    num: "04",
    title: "Fast Doorstep Delivery",
    desc: "24-hour studio dispatch in crush-proof kraft packaging across India.",
    icon: PackageCheck,
    accent: "#16A34A",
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

      gsap.from(".process-card", {
        y: 28,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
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
      className="relative py-16 sm:py-24 border-b border-[#E7E0D5]"
    >
      <span className="reg-mark absolute top-5 left-5 text-[#141311]/30" />
      <span className="reg-mark absolute top-5 right-5 text-[#141311]/30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <span className="font-mono text-xs uppercase tracking-widest text-[#E63B2E] font-semibold">
            04 / From Photo to Doorstep
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#141311] mt-2">
            HOW YOUR{" "}
            <span className="font-serif italic font-normal text-[#E63B2E]">
              Print
            </span>{" "}
            COMES ALIVE
          </h2>
        </div>

        <div className="relative">
          {/* Desktop Animated Connecting Line */}
          <div className="hidden lg:block absolute top-11 left-8 right-8 h-[2px] bg-[#E7E0D5]">
            <div
              ref={lineRef}
              className="h-full bg-gradient-to-r from-[#E63B2E] via-[#1D4ED8] to-[#16A34A]"
            />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
            {STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.num}
                  className="process-card bg-white rounded-3xl border border-[#E7E0D5] p-6 flex flex-col justify-between shadow-xs"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div
                        className="w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-sm"
                        style={{ backgroundColor: step.accent }}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-mono text-2xl font-bold text-[#141311]/20">
                        {step.num}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-lg text-[#141311]">
                      {step.title}
                    </h3>
                    <p className="text-sm text-[#141311]/70 mt-2 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

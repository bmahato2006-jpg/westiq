import React from "react";
import { STUDIO_SPECS } from "../data/products";

export default function InsideOurStudio() {
  return (
    <section id="studio-specs" className="py-16 sm:py-24 border-b border-[#E5E0D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#E5E0D8]">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#121212]/55">
              05 / Material Standards
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-[#121212] mt-2">
              Inside our{" "}
              <span className="font-serif italic font-normal">print studio.</span>
            </h2>
          </div>
          <p className="text-sm text-[#121212]/65 max-w-sm">
            Every blank is tested in-house for fabric weight, ceramic glaze
            uniformity, and ink adhesion before dispatch.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E5E0D8] border-b border-[#E5E0D8]">
          {STUDIO_SPECS.map((spec) => (
            <div key={spec.num} className="py-8 sm:px-6 first:sm:pl-0 last:sm:pr-0">
              <span className="font-mono text-xs text-[#121212]/45">
                {spec.num}
              </span>
              <h3 className="font-display font-bold text-lg tracking-tight text-[#121212] mt-3">
                {spec.title}
              </h3>
              <p className="text-sm text-[#121212]/70 mt-2.5 leading-relaxed">
                {spec.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

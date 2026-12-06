import React, { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [mounted, setMounted] = useState(false);
  const [inWindow, setInWindow] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [mode, setMode] = useState("default"); // "default" | "invert" | "pill"
  const [pillText, setPillText] = useState("");

  useEffect(() => {
    const isDesktopPointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    if (!isDesktopPointer) return;

    setMounted(true);
    document.body.classList.add("custom-cursor-active");

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let rafId = null;

    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setInWindow(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }

      const target = e.target;
      const interactiveEl = target.closest(
        'a, button, [role="button"], label, input[type="range"]'
      );
      const pillEl = target.closest("[data-cursor]");

      if (pillEl && !interactiveEl) {
        setMode("pill");
        setPillText(pillEl.getAttribute("data-cursor") || "VIEW");
      } else if (interactiveEl) {
        // If it's a primary studio/print trigger with explicit PRINT cue, show pill; otherwise 46px difference invert
        const explicitCue = interactiveEl.getAttribute("data-cursor");
        if (explicitCue === "PRINT") {
          setMode("pill");
          setPillText("PRINT");
        } else {
          setMode("invert");
          setPillText("");
        }
      } else {
        setMode("default");
        setPillText("");
      }

      // Magnetic pull on [data-magnetic] buttons
      const magTarget = target.closest("[data-magnetic]");
      if (magTarget) {
        const rect = magTarget.getBoundingClientRect();
        const relX = (e.clientX - (rect.left + rect.width / 2)) * 0.2;
        const relY = (e.clientY - (rect.top + rect.height / 2)) * 0.2;
        magTarget.style.transform = `translate3d(${relX}px, ${relY}px, 0)`;
      }
    };

    const handleMouseOut = (e) => {
      const magTarget = e.target.closest("[data-magnetic]");
      if (magTarget) {
        magTarget.style.transform = "translate3d(0, 0, 0)";
      }
    };

    const handleMouseDown = () => setIsPressed(true);
    const handleMouseUp = () => setIsPressed(false);
    const handleMouseLeaveWindow = () => setInWindow(false);
    const handleMouseEnterWindow = () => setInWindow(true);

    const lerp = (a, b, n) => a + (b - a) * n;

    const animate = () => {
      ringX = lerp(ringX, mouseX, 0.15);
      ringY = lerp(ringY, mouseY, 0.15);
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseout", handleMouseOut, { passive: true });
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    document.documentElement.addEventListener("mouseleave", handleMouseLeaveWindow);
    document.documentElement.addEventListener("mouseenter", handleMouseEnterWindow);
    rafId = requestAnimationFrame(animate);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseout", handleMouseOut);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.documentElement.removeEventListener("mouseleave", handleMouseLeaveWindow);
      document.documentElement.removeEventListener("mouseenter", handleMouseEnterWindow);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  if (!mounted) return null;

  const scaleClass = isPressed ? "scale-[0.8]" : "scale-100";
  const opacityClass = inWindow ? "opacity-100" : "opacity-0";

  return (
    <div className={`custom-cursor-layer ${opacityClass} transition-opacity duration-200`}>
      {/* 7px Crisp Solid Ink Dot (tracks instantly, hidden on invert/pill) */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 z-[96] pointer-events-none will-change-transform"
      >
        <div
          className={`w-[7px] h-[7px] rounded-full bg-[#141311] transition-transform duration-150 ${
            mode === "default" ? scaleClass : "scale-0"
          }`}
        />
      </div>

      {/* Outer Ring / Difference Inverter / Monochrome Pill */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 z-[95] pointer-events-none will-change-transform ${
          mode === "invert" ? "mix-blend-difference" : ""
        }`}
      >
        <div
          className={`flex items-center justify-center rounded-full transition-[width,height,background-color,border-color,transform] duration-200 ease-out ${scaleClass} ${
            mode === "invert"
              ? "w-[46px] h-[46px] bg-[#FFFFFF] border-transparent"
              : mode === "pill"
                ? "px-3 h-7 bg-[#141311] text-[#F7F3EC] border border-[#141311] shadow-md"
                : "w-[28px] h-[28px] bg-transparent border border-[#141311]/25"
          }`}
        >
          {mode === "pill" && (
            <span className="font-mono text-[10px] font-semibold tracking-[0.14em] uppercase whitespace-nowrap">
              {pillText}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

import React, { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Preloader from "./components/Preloader";
import CustomCursor from "./components/CustomCursor";
import Navbar from "./components/Navbar";
import HeroStage from "./components/HeroStage";
import Marquee from "./components/Marquee";
import BeforeAfterSlider from "./components/BeforeAfterSlider";
import ProductCatalog from "./components/ProductCatalog";
import LivePrintStudio from "./components/LivePrintStudio";
import ProcessTimeline from "./components/ProcessTimeline";
import InsideOurStudio from "./components/InsideOurStudio";
import CartDrawer from "./components/CartDrawer";
import WhatsAppFloat from "./components/WhatsAppFloat";
import Footer from "./components/Footer";
import MobileBottomBar from "./components/MobileBottomBar";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [studioProductType, setStudioProductType] = useState("tshirt");
  const [activeMobileTab, setActiveMobileTab] = useState("hero");
  const lenisRef = useRef(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const tickerFn = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerFn);
      lenis.destroy();
    };
  }, []);

  const scrollToSection = (id) => {
    setActiveMobileTab(id);
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -56 });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleStartCustomizing = (productType) => {
    if (productType) setStudioProductType(productType);
    scrollToSection("studio");
  };

  const handleAddToCart = (newItem) => {
    setCartItems((prev) => {
      const existing = prev.find(
        (i) =>
          i.id === newItem.id &&
          i.color === newItem.color &&
          i.size === newItem.size &&
          i.customText === newItem.customText
      );
      if (existing) {
        return prev.map((i) =>
          i === existing ? { ...i, quantity: i.quantity + newItem.quantity } : i
        );
      }
      return [...prev, newItem];
    });
    setCartOpen(true);
  };

  const handleUpdateQty = (id, qty) => {
    if (qty <= 0) {
      setCartItems((prev) => prev.filter((i) => i.id !== id));
      return;
    }
    setCartItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, quantity: qty } : i))
    );
  };

  const handleRemoveItem = (id) => {
    setCartItems((prev) => prev.filter((i) => i.id !== id));
  };

  const totalBagCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-[100dvh] bg-[#F6F4EF] text-[#121212] relative overflow-x-hidden pb-24 md:pb-0">
      {!preloaderDone && <Preloader onComplete={() => setPreloaderDone(true)} />}

      <CustomCursor />

      <Navbar
        cartCount={totalBagCount}
        onOpenCart={() => setCartOpen(true)}
        onScrollTo={scrollToSection}
      />

      <main>
        <HeroStage
          onStartCustomizing={handleStartCustomizing}
          onExploreCatalog={() => scrollToSection("catalog")}
        />
        <Marquee />
        <BeforeAfterSlider />
        <ProductCatalog
          onCustomizeProduct={handleStartCustomizing}
          onAddToCart={handleAddToCart}
        />
        <LivePrintStudio
          selectedProductType={studioProductType}
          onAddToCart={handleAddToCart}
        />
        <ProcessTimeline />
        <InsideOurStudio />
      </main>

      <Footer onScrollTo={scrollToSection} />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
      />

      <WhatsAppFloat />

      <MobileBottomBar
        activeTab={activeMobileTab}
        cartCount={totalBagCount}
        onScrollTo={scrollToSection}
        onOpenCart={() => setCartOpen(true)}
      />
    </div>
  );
}

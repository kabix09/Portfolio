"use client";
import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { HamburgerButton } from "./HamburgerButton";
import { MobileMenu } from "./MobileMenu";

/** Górny pasek z menu — tylko na telefonach (poniżej md) */
export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const getBackground = () => {
    if (isOpen) return "bg-primary";
    return isScrolled ? "bg-primary/80 backdrop-blur-md shadow-lg" : "bg-transparent";
  };

  return (
    <nav
      onKeyDown={(event) => event.key === "Escape" && setIsOpen(false)}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 px-6 py-4 md:hidden ${getBackground()}`}
    >
      <div className="flex justify-between items-center max-w-7xl mx-auto">
        <div className="text-accent font-bold text-xl uppercase tracking-widest">
          Portfolio
        </div>

        <HamburgerButton isOpen={isOpen} onClick={() => setIsOpen((prev) => !prev)} />
      </div>

      <AnimatePresence>
        {isOpen && <MobileMenu onClose={() => setIsOpen(false)} />}
      </AnimatePresence>
    </nav>
  );
};

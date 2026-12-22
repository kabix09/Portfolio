"use client";
import { useEffect, useState } from "react";

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`
      fixed top-0 left-0 w-full z-50 transition-all duration-300 px-6 py-4
      ${isScrolled ? "bg-primary/80 backdrop-blur-md shadow-lg" : "bg-transparent"}
      md:hidden /* Ukrywamy na desktopie zgodnie z Twoim App.jsx logic */
    `}>
      <div className="flex justify-between items-center max-w-7xl mx-auto">
        <div className="text-accent font-bold text-xl uppercase tracking-widest">
          Portfolio
        </div>
        
        <button className="text-accent text-2xl p-2 focus:outline-none">
          <div className="w-6 h-0.5 bg-accent mb-1.5"></div>
          <div className="w-6 h-0.5 bg-accent mb-1.5"></div>
          <div className="w-6 h-0.5 bg-accent"></div>
        </button>
      </div>
    </nav>
  );
};
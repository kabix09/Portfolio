"use client";
import { useMemo } from "react";
import { navLinks } from "@/constants/navigation";
import { useAppContext } from "@/context/AppContext";
import { useActiveSection } from "@/hooks/useActiveSection";
import { isSectionVisible } from "@/lib/profile";
import type { SectionId } from "@/types";

export const VerticalNavbar = () => {
  const { activeSection, setActiveSection, activeProfile } = useAppContext();

  const links = useMemo(
    () => navLinks.filter(({ section }) => isSectionVisible(section, activeProfile)),
    [activeProfile]
  );

  // Extract only the section IDs for the scroll observer hook
  const sectionIds = useMemo(() => links.map(({ section }) => section), [links]);

  // Run a hook that will "push" changes to the Context
  useActiveSection(sectionIds, setActiveSection);

  const handleScroll = (section: SectionId) => {
    setActiveSection(section);
    document.getElementById(section)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="fixed left-[calc(458px+12px)] top-1/2 -translate-y-1/2 z-[2] p-[30px_15px] block">
      {/* Tło paska */}
      <div className="absolute inset-y-0 left-0 w-[100%] bg-primary rounded-[25px] -z-10" />

      <ul className="list-none flex flex-col items-center gap-[30px]">
        {links.map(({ section, icon: Icon }) => {
          const isActive = activeSection === section;

          return (
            <li key={`${activeProfile}-${section}`} className="group relative">
              <button
                onClick={() => handleScroll(section)}
                className={`
                  transition-all duration-300 flex items-center justify-center
                  ${isActive ? "text-accent scale-125" : "text-gray-400 hover:text-accent"}
                `}
              >
                <Icon size={28} />
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

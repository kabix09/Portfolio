"use client";
import { useAppContext } from "@/context/AppContext";
import { useSectionNavigation } from "@/hooks/useSectionNavigation";

export const VerticalNavbar = () => {
  const { activeProfile } = useAppContext();
  const { links, activeSection, scrollToSection } = useSectionNavigation();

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
                onClick={() => scrollToSection(section)}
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

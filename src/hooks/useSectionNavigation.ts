import { useMemo } from "react";
import { navLinks } from "@/constants/navigation";
import { useAppContext } from "@/context/AppContext";
import { useActiveSection } from "@/hooks/useActiveSection";
import { isSectionVisible } from "@/lib/profile";
import type { SectionId } from "@/types";

/** Linki do sekcji widocznych w profilu, aktywna sekcja i przewijanie — wspólne dla obu menu */
export const useSectionNavigation = () => {
  const { activeSection, setActiveSection, activeProfile } = useAppContext();

  const links = useMemo(
    () => navLinks.filter(({ section }) => isSectionVisible(section, activeProfile)),
    [activeProfile]
  );

  // Extract only the section IDs for the scroll observer hook
  const sectionIds = useMemo(() => links.map(({ section }) => section), [links]);

  // Run a hook that will "push" changes to the Context
  useActiveSection(sectionIds, setActiveSection);

  const scrollToSection = (section: SectionId) => {
    setActiveSection(section);
    document.getElementById(section)?.scrollIntoView({ behavior: "smooth" });
  };

  return { links, activeSection, scrollToSection };
};

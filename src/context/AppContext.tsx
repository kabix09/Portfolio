"use client";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { parseProfile } from "@/lib/profile";
import type { ColorAccent, Profile, SectionId, Theme } from "@/types";

const COLOR_ACCENTS: readonly ColorAccent[] = ["orange", "yellow", "blue", "red", "purple", "green", "pink"];

interface AppContextValue {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  selectedColor: ColorAccent;
  setSelectedColor: (color: ColorAccent) => void;
  activeSection: SectionId;
  setActiveSection: (section: SectionId) => void;
  showAsideContact: boolean;
  setShowAsideContact: (show: boolean) => void;
  activeProfile: Profile;
  setActiveProfile: (profile: Profile) => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

/** Dostęp do stanu aplikacji; działa tylko wewnątrz AppContextProvider */
export const useAppContext = (): AppContextValue => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppContext must be used within AppContextProvider");
  }
  return context;
};

export const AppContextProvider = ({ children }: { children: ReactNode }) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [theme, setTheme] = useState<Theme>("dark");
  const [selectedColor, setSelectedColor] = useState<ColorAccent>("green");
  const [activeSection, setActiveSection] = useState<SectionId>("home");
  const [showAsideContact, setShowAsideContact] = useState(true);

  // --- LOGIKA PROFILU ZSYNCHRONIZOWANA Z URL ---
  // Odczytujemy profil z URL (?profile=data_engineer) lub ustawiamy domyślny
  const activeProfile = parseProfile(searchParams.get("profile"));

  const setActiveProfile = (profile: Profile) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("profile", profile);
    // Używamy scroll: false, aby nie skakać na górę strony przy zmianie profilu
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  useEffect(() => {
    const body = document.body;
    if (theme === "dark") body.classList.add("dark");
    else body.classList.remove("dark");

    body.classList.remove(...COLOR_ACCENTS);
    body.classList.add(selectedColor);
  }, [theme, selectedColor]);

  useEffect(() => {
    // 'xl' breakpoint w Tailwind CSS to 1280px, więc ustawiamy media query na min-width: 1280px
    const mediaQuery = window.matchMedia("(min-width: 1280px)");

    const handleChange = (e: MediaQueryListEvent) => {
      setShowAsideContact(e.matches);
    };

    // check beginning state
    setShowAsideContact(mediaQuery.matches);

    // add listener for changes
    mediaQuery.addEventListener("change", handleChange);

    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  return (
    <AppContext.Provider
      value={{
        theme, setTheme,
        selectedColor, setSelectedColor,
        activeSection, setActiveSection,
        showAsideContact, setShowAsideContact,
        activeProfile, setActiveProfile,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

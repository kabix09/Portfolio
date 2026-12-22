"use client";
import { useState, type PointerEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLocale } from "next-intl";
import { useSearchParams } from "next/navigation";
import { useRouter, usePathname } from "@/navigation";
import { routing, type Locale } from "@/routing";
import { LanguageButton } from "./LanguageButton";

export const LanguageSwitcher = () => {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Myszka otwiera listę najechaniem, dotyk i klawiatura — kliknięciem
  const [isHovered, setIsHovered] = useState(false);
  const [isToggled, setIsToggled] = useState(false);
  const isOpen = isHovered || isToggled;

  const otherLocales = routing.locales.filter((item) => item !== locale);

  const close = () => {
    setIsHovered(false);
    setIsToggled(false);
  };

  const handlePointerEnter = (event: PointerEvent) => {
    if (event.pointerType === "mouse") setIsHovered(true);
  };

  const handlePointerLeave = (event: PointerEvent) => {
    if (event.pointerType === "mouse") close();
  };

  const changeLanguage = (nextLocale: Locale) => {
    close();

    const currentHash = window.location.hash;
    const currentParams = searchParams.toString();
    const queryString = currentParams ? `?${currentParams}` : "";

    router.replace(`${pathname}${queryString}${currentHash}`, {
      locale: nextLocale,
      scroll: false,
    });
  };

  return (
    <div
      className="relative"
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onKeyDown={(event) => event.key === "Escape" && close()}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsToggled(false);
      }}
    >
      <AnimatePresence>
        {isOpen && (
          // pb zamiast marginesu: kursor nie opuszcza listy w drodze do flag
          <motion.ul
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
            className="absolute bottom-full left-0 z-10 w-full flex flex-col items-center gap-[10px] pb-[10px]"
          >
            {otherLocales.map((item) => (
              <li key={item}>
                <LanguageButton language={item} size="small" onClick={() => changeLanguage(item)} />
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>

      <LanguageButton
        language={locale}
        aria-expanded={isOpen}
        onClick={() => setIsToggled((prev) => !prev)}
      />
    </div>
  );
};

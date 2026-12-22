import { useTranslations } from "next-intl";

interface HamburgerButtonProps {
  isOpen: boolean;
  onClick: () => void;
}

const BAR = "w-6 h-0.5 bg-accent transition-all duration-300";

/** Trzy kreski, które po otwarciu menu układają się w X */
export const HamburgerButton = ({ isOpen, onClick }: HamburgerButtonProps) => {
  const t = useTranslations("nav");

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={t(isOpen ? "closeMenu" : "openMenu")}
      aria-expanded={isOpen}
      className="text-accent text-2xl p-2 cursor-pointer"
    >
      <div className={`${BAR} mb-1.5 ${isOpen ? "translate-y-2 rotate-45" : ""}`} />
      <div className={`${BAR} mb-1.5 ${isOpen ? "opacity-0" : ""}`} />
      <div className={`${BAR} ${isOpen ? "-translate-y-2 -rotate-45" : ""}`} />
    </button>
  );
};

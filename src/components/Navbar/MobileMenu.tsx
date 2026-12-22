import { motion, Variants } from "framer-motion";
import { useTranslations } from "next-intl";
import { LanguageSwitcher } from "@/container/Contact/LanguageSwitcher";
import { ProfileToggle } from "@/container/Contact/ProfileToggle";
import { useSectionNavigation } from "@/hooks/useSectionNavigation";
import type { SectionId } from "@/types";

const backdropVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const panelVariants: Variants = {
  hidden: { opacity: 0, y: -16, transition: { duration: 0.2 } },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.25, staggerChildren: 0.05, delayChildren: 0.05 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, x: -16 },
  visible: { opacity: 1, x: 0 },
};

interface MobileMenuProps {
  onClose: () => void;
}

export const MobileMenu = ({ onClose }: MobileMenuProps) => {
  const t = useTranslations("nav.sections");
  const { links, activeSection, scrollToSection } = useSectionNavigation();

  const handleSelect = (section: SectionId) => {
    onClose();
    scrollToSection(section);
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      exit="hidden"
      className="absolute top-full left-0 w-full h-dvh"
    >
      {/* Kliknięcie w tło zamyka menu */}
      <motion.div
        variants={backdropVariants}
        onClick={onClose}
        className="absolute inset-0 bg-black/50"
      />

      <motion.div
        variants={panelVariants}
        className="relative max-h-[calc(100dvh-6rem)] overflow-y-auto px-6 pt-2 pb-6 bg-primary border-b border-white/10 rounded-b-[25px] shadow-lg"
      >
        <ul className="flex flex-col">
          {links.map(({ section, icon: Icon }) => {
            const isActive = activeSection === section;

            return (
              <motion.li key={section} variants={itemVariants}>
                <button
                  type="button"
                  onClick={() => handleSelect(section)}
                  aria-current={isActive ? "true" : undefined}
                  className={`w-full flex items-center gap-4 py-3 text-left text-[1.8rem] transition-colors cursor-pointer ${
                    isActive ? "text-accent font-semibold" : "text-font-third hover:text-accent"
                  }`}
                >
                  <Icon size={24} />
                  {t(section)}
                </button>
              </motion.li>
            );
          })}
        </ul>

        <motion.div
          variants={itemVariants}
          className="flex items-center gap-[15px] mt-4 pt-5 border-t border-white/10"
        >
          <div className="flex-1">
            <ProfileToggle />
          </div>
          <LanguageSwitcher />
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

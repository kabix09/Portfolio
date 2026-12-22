"use client";
import { motion, Variants } from "framer-motion";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { owner } from "@/constants/owner";
import { useAppContext } from "@/context/AppContext";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ProfileToggle } from "./ProfileToggle";
import { SocialLinks } from "./SocialLinks";

const COPYRIGHT_START_YEAR = 2025;

const container: Variants = {
  visible: {
    opacity: 1,
    y: 0,
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
  hidden: { opacity: 0, y: -20 },
};

const child: Variants = {
  visible: { opacity: 1, y: 0 },
  hidden: { opacity: 0, y: 20 },
};

const buttonContainer: Variants = {
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
  hidden: { opacity: 0 },
};

const buttonChild: Variants = {
  visible: { opacity: 1, y: 0 },
  hidden: { opacity: 0, y: 10 },
};

const getCopyrightYears = () => {
  const currentYear = new Date().getFullYear();
  return currentYear > COPYRIGHT_START_YEAR
    ? `${COPYRIGHT_START_YEAR}–${currentYear}`
    : `${COPYRIGHT_START_YEAR}`;
};

interface ContactProps {
  type: "aside" | "desktop" | "default";
}

export const Contact = ({ type }: ContactProps) => {
  const t = useTranslations();
  const { activeProfile } = useAppContext();
  const { firstName, surName } = owner;

  return (
    <motion.div
      id="contact"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className={`
        flex flex-col items-start justify-between gap-[30px] rounded-[50px] transition-all duration-300
        ${type === "aside" 
          ? "fixed left-[40px] top-[var(--top-padding)] h-[85%] w-[458px] z-[1] p-[30px_55px_30px_35px] bg-primary-lighter shadow-xl" 
          : "relative w-full p-[30px_0] mt-[30px] border-none"}
        min-h-[365px]
      `}
    >
      {type === "aside" ? (
        <motion.div variants={container} className="flex flex-col gap-[5px] text-[2.2rem]">
          <motion.h2 variants={child} className="font-bold text-font-main">
            {firstName} {surName}
          </motion.h2>
          <motion.p variants={child} className="text-[1.8rem] text-accent font-medium">
            {t(`sections.home.${activeProfile}.role`)}
          </motion.p>
        </motion.div>
      ) : (
        <motion.a 
          href="#contact" 
          className="flex items-center px-[15px] py-[8px] border border-accent rounded-[50px] text-accent font-bold no-underline"
        >
          {t(`nav.sections.contact`)}
        </motion.a>
      )}

      <div className="relative w-full max-w-[350px] aspect-[16/9] self-center overflow-hidden rounded-[25px] bg-primary transition-colors duration-200 shadow-inner">
        <Image
          src="/assets/profile.jpeg"
          alt="Profile photo"
          fill
          className="object-cover"
        />
      </div>

      <motion.div variants={container} className="self-stretch flex flex-col gap-[25px]">
        <motion.div variants={child} className="flex flex-row items-center justify-center text-[1.9rem] leading-[1.5] text-font-main">
          <p>
            {t(`sections.contact.location`)}: Poznań,{" "}
            <span className="text-accent font-semibold">{t(`sections.contact.relocation`)}</span>
          </p>
        </motion.div>

        <motion.div variants={child} className="flex justify-center gap-[20px]">
          <SocialLinks />
        </motion.div>
      </motion.div>

      <motion.div
        variants={buttonContainer}
        className="flex flex-col items-stretch self-stretch gap-[15px]"
      >
        <div className="flex flex-row items-center gap-[15px] w-full">
          <motion.div className="flex-1">
            <ProfileToggle />
          </motion.div>

          <motion.div variants={buttonChild} className="flex-shrink-0">
            <LanguageSwitcher />
          </motion.div>
        </div>
      </motion.div>

      <footer className="self-center text-[var(--font-third)] text-[1.4rem] opacity-70">
        © {getCopyrightYears()} {firstName} {surName}. {t(`sections.contact.copyrights`)}
      </footer>
    </motion.div>
  );
};

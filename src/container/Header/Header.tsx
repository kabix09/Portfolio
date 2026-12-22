"use client";
import { motion, Variants } from "framer-motion";
import { useTranslations } from 'next-intl';
import { owner } from "@/constants/owner";
import { useAppContext } from "@/context/AppContext";

const containerVariants: Variants = {
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.2 },
  },
  hidden: { opacity: 0 },
};

const childVariants: Variants = {
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3 },
  },
  hidden: { opacity: 0, y: 20 },
};

export const Header = () => {
  const t = useTranslations("sections.home");
  const { activeProfile } = useAppContext();

  return (
    <motion.div
      key={activeProfile}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="w-full flex flex-col items-start"
    >
      <motion.p variants={childVariants} className="text-accent mb-[2rem] text-[2rem] font-medium">
        {t(`${activeProfile}.header.p1`)}
      </motion.p>

      <motion.h1 
        variants={childVariants} 
        className="font-normal leading-[1.2] text-[4.4rem] min-[500px]:text-[6.2rem] md:text-[7.8rem] desktop:text-[8.8rem] 2xl:text-[10rem] mb-[1rem]"
      >
        {owner.firstName} <span className="text-accent">{owner.surName}</span>
      </motion.h1>

      <motion.h2 
        key={`title-${activeProfile}`}
        variants={childVariants} 
        className="font-normal leading-[1.2] text-[2.6rem] min-[500px]:text-[3rem] md:text-[4.8rem] mb-[3rem]"
      >
        {t(`${activeProfile}.role`)}
      </motion.h2>

      <motion.div 
        key={`desc-${activeProfile}`}
        variants={childVariants}
        className="text-[1.5rem] min-[500px]:text-[1.6rem] text-font-third flex flex-col gap-[1.5rem] tracking-[0.5px] max-w-[70rem] leading-[1.6]"
      >
        <p>{t(`${activeProfile}.header.p2`)}</p>
      </motion.div>
    </motion.div>
  );
};

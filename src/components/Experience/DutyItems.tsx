import { motion, Variants } from "framer-motion";
import { useTranslations } from "next-intl";
import { VscDebugBreakpointFunction } from "react-icons/vsc";
import type { MessageKey } from "@/types";

const textMotion: Variants = {
  rest: { x: 0, transition: { duration: 0.2, ease: "easeInOut" } },
  hover: { x: 8, transition: { duration: 0.2, ease: "easeInOut" } },
};

interface DutyItemsProps {
  dutyKeys: readonly MessageKey<"sections.experience">[];
}

/** Same elementy <li>; listę (<ul> lub <motion.ul>) dostarcza rodzic */
export const DutyItems = ({ dutyKeys }: DutyItemsProps) => {
  const t = useTranslations("sections.experience");

  return dutyKeys.map((dutyKey) => (
    <li key={dutyKey} className="flex items-start gap-3.5 group">
      <VscDebugBreakpointFunction
        className="text-accent mt-1.5 shrink-0"
        size={17}
      />
      <motion.p
        variants={textMotion}
        initial="rest"
        whileHover="hover"
        className="text-[1.5rem] text-font-third leading-[1.45] cursor-default"
      >
        {t(dutyKey)}
      </motion.p>
    </li>
  ));
};

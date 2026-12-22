import { motion, AnimatePresence, Variants } from "framer-motion";
import { useTranslations } from "next-intl";
import { getDutyKeys } from "@/lib/experience";
import type { Job } from "@/types";
import { DutyItems } from "./DutyItems";

const PREVIEW_DUTIES_COUNT = 2;

const listVariants: Variants = {
  hidden: { opacity: 0, y: 6 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.2, ease: "easeOut" },
  },
  exit: {
    opacity: 0,
    y: -4,
    transition: { duration: 0.15, ease: "easeIn" },
  },
};

interface RoleDutiesProps {
  role: Job;
  isExpanded: boolean;
  onToggle: () => void;
}

export const RoleDuties = ({ role, isExpanded, onToggle }: RoleDutiesProps) => {
  const t = useTranslations("sections.experience");
  const dutyKeys = getDutyKeys(role);
  const previewKeys = dutyKeys.slice(0, PREVIEW_DUTIES_COUNT);
  const remainingKeys = dutyKeys.slice(PREVIEW_DUTIES_COUNT);
  const hasMoreDuties = remainingKeys.length > 0;

  return (
    <div className="mt-1 flex flex-col items-start gap-3">
      <ul className="flex flex-col gap-3 w-full">
        <DutyItems dutyKeys={previewKeys} />
      </ul>

      <AnimatePresence initial={false}>
        {isExpanded && hasMoreDuties && (
          <motion.ul
            variants={listVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="flex flex-col gap-3 w-full"
          >
            <DutyItems dutyKeys={remainingKeys} />
          </motion.ul>
        )}
      </AnimatePresence>

      {hasMoreDuties && (
        <button
          type="button"
          onClick={onToggle}
          className="text-[1.4rem] font-medium text-accent hover:underline mt-1 cursor-pointer"
        >
          {t(isExpanded ? "labels.showLess" : "labels.showMore")}
        </button>
      )}
    </div>
  );
};

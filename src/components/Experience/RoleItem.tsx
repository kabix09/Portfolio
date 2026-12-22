import { useTranslations } from "next-intl";
import type { Job } from "@/types";
import { RoleDuties } from "./RoleDuties";
import { RoleTechStack } from "./RoleTechStack";

interface RoleItemProps {
  role: Job;
  isExpanded: boolean;
  onToggle: () => void;
}

export const RoleItem = ({ role, isExpanded, onToggle }: RoleItemProps) => {
  const t = useTranslations("sections.experience");

  return (
    <div className="relative flex flex-col gap-[1.2rem]">
      {/* Kropka na osi czasu */}
      <span
        aria-hidden="true"
        className="w-[1.2rem] h-[1.2rem] rounded-full bg-accent ring-4 ring-accent/20 absolute -left-[3.45rem] top-[0.65rem]"
      />

      {/* Tytuł stanowiska i metadane */}
      <div>
        <h4 className="text-[1.85rem] font-semibold text-font-main leading-snug">
          {t(`${role.id}.position`)}
        </h4>

        {role.employmentType && (
          <p className="text-[1.4rem] text-font-third">
            {role.employmentType}
          </p>
        )}

        <p className="text-font-third font-mono text-[1.35rem] mt-0.5 italic">
          {t(`${role.id}.from`)} – {t(`${role.id}.to`)}
        </p>

        {role.location && (
          <p className="text-[1.35rem] text-font-third/80 mt-0.5">
            {role.location}
          </p>
        )}
      </div>

      {role.duties > 0 && (
        <RoleDuties role={role} isExpanded={isExpanded} onToggle={onToggle} />
      )}

      {role.techStack && <RoleTechStack columns={role.techStack} />}
    </div>
  );
};

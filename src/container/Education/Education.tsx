"use client";
import { useTranslations } from 'next-intl';
import { SectionHeader } from "@/components/SectionHeader/SectionHeader";
import { educationData } from "@/constants/education";
import { EducationTimeline } from "@/components/Timeline/EducationTimeline";

export const Education = () => {
  const t = useTranslations("sections.education");

  return (
    <div className="w-full flex flex-col items-center">
      <SectionHeader title={t("headers.education")} className="mb-[5rem]" />

      <EducationTimeline items={educationData} />
    </div>
  );
};

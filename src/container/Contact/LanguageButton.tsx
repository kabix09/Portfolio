import type { ComponentProps } from "react";
import Image from "next/image";
import { languages } from "@/constants/languages";
import type { Locale } from "@/routing";

const SIZES = {
  default: "w-[45px] h-[45px]",
  small: "w-[35px] h-[35px]", // 70% domyślnego
};

interface LanguageButtonProps extends ComponentProps<"button"> {
  language: Locale;
  size?: keyof typeof SIZES;
}

/** Okrągły przycisk z flagą języka */
export const LanguageButton = ({ language, size = "default", ...buttonProps }: LanguageButtonProps) => {
  const { label, flagSrc } = languages[language];

  return (
    <button
      type="button"
      className={`group relative ${SIZES[size]} rounded-full border-2 border-accent overflow-hidden flex items-center justify-center transition-all duration-300 active:scale-90 shadow-md cursor-pointer`}
      title={label}
      {...buttonProps}
    >
      <Image
        src={flagSrc}
        alt={label}
        fill
        className="object-cover transition-transform duration-500 group-hover:scale-110"
        sizes="50px"
      />
      <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/5 transition-colors" />
    </button>
  );
};

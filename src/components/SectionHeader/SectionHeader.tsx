interface SectionHeaderProps {
  title: string;
  /** Odstęp pod nagłówkiem, np. "mb-[2rem]" */
  className: string;
}

export const SectionHeader = ({ title, className }: SectionHeaderProps) => (
  <div className={`w-full text-left ${className}`}>
    <h2 className="text-[3.5rem] md:text-[3.5rem] font-bold">
      {title}
    </h2>
    <div className="w-[6rem] h-[4px] bg-accent mt-2 rounded-full" />
  </div>
);

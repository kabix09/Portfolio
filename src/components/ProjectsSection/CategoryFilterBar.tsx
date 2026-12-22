import type { CategoryFilter } from "@/types";

interface CategoryFilterBarProps {
  filters: readonly CategoryFilter[];
  activeFilter: CategoryFilter;
  onSelect: (filter: CategoryFilter) => void;
}

export const CategoryFilterBar = ({ filters, activeFilter, onSelect }: CategoryFilterBarProps) => (
  <div className="flex flex-wrap justify-center gap-[1.5rem] mb-[3rem]">
    {filters.map((filter) => (
      <button
        key={filter}
        onClick={() => onSelect(filter)}
        className={`
              text-[1.5rem] font-medium px-[2.5rem] py-[0.5rem] rounded-full transition-all duration-300
              ${activeFilter === filter
                ? "bg-accent text-primary shadow-lg shadow-accent/20"
                : "bg-primary-lighter text-font-third hover:text-accent hover:bg-accent/10 border border-white/5"}
            `}
      >
        {filter}
      </button>
    ))}
  </div>
);

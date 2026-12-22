"use client";
import { motion } from "framer-motion";
import { profileTabs } from "@/constants/profiles";
import { useAppContext } from "@/context/AppContext";

export const ProfileToggle = () => {
  const { activeProfile, setActiveProfile } = useAppContext();

  return (
    <div
      className="relative flex p-1 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 shadow-lg h-[50px]"
      role="tablist"
    >
      {profileTabs.map((tab) => {
        const isActive = activeProfile === tab.id;

        return (
          <button
            key={tab.id}
            role="tab"
            aria-selected={isActive}
            onClick={() => setActiveProfile(tab.id)}
            className={`
              relative flex-1 py-1 px-3 text-[1.2rem] font-medium rounded-full transition-all duration-500
              ${isActive ? "text-white" : "text-gray-400 hover:text-gray-200"}
              outline-none select-none
            `}
          >
            <span className="relative z-20 tracking-wide uppercase">
              {tab.label}
            </span>

            {isActive && (
              <motion.div
                layoutId="profile-pill-enhanced"
                className="absolute inset-0 z-10 rounded-full bg-accent"
                transition={{ 
                  type: "spring", 
                  stiffness: 300, 
                  damping: 30 
                }}
              />
            )}
          </button>
        );
      })}
    </div>
  );
};

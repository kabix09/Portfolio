import { socialLinks } from "@/constants/navigation";

export const SocialLinks = () =>
  socialLinks.map(({ icon: Icon, url }, idx) => (
    <a
      key={idx}
      href={url}
      target="_blank"
      rel="noreferrer"
      className="
                w-[50px] h-[50px] text-[var(--font-third)] text-[2.4rem] 
                border border-[var(--font-third)] 
                rounded-full 
                flex items-center justify-center 
                transition-all duration-300 
                hover:border-accent hover:text-accent hover:scale-110"
    >
      <Icon />
    </a>
  ));

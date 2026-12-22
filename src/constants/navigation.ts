import { AiOutlineHome } from "react-icons/ai";
import {
  IoBriefcaseOutline,
  IoCodeSlashOutline,
  IoGridOutline,
  IoSchoolOutline,
} from "react-icons/io5";
import { RiGithubFill, RiLinkedinFill } from "react-icons/ri";
import { RxPerson } from "react-icons/rx";
import { owner } from "@/constants/owner";
import type { NavLink, SocialLink } from "@/types";

export const navLinks: readonly NavLink[] = [
  { section: "home", icon: AiOutlineHome },
  { section: "about", icon: RxPerson },
  { section: "education", icon: IoSchoolOutline },
  { section: "experience", icon: IoBriefcaseOutline },
  { section: "projects", icon: IoCodeSlashOutline },
  { section: "small_projects", icon: IoGridOutline },
];

export const socialLinks: readonly SocialLink[] = [
  { icon: RiLinkedinFill, url: owner.linkedinUrl },
  { icon: RiGithubFill, url: owner.githubUrl },
];

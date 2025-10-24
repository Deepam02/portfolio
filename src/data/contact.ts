import { LucideIcon } from "lucide-react";
import { Github, Linkedin, Twitter, Mail } from "lucide-react";

export interface SocialLink {
  icon: LucideIcon;
  href: string;
  label: string;
}

export const socialLinks: SocialLink[] = [
  { icon: Github, href: "https://github.com/Deepam02/", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/deepam-goyal/", label: "LinkedIn" },
  { icon: Twitter, href: "https://x.com/deepam02goyal", label: "X (Twitter)" },
  { icon: Mail, href: "mailto:deepam02goyal@gmail.com", label: "Email" },
];

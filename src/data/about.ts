import { LucideIcon } from "lucide-react";
import { Code, Server, LayoutDashboard, GitBranch } from "lucide-react";

export interface AboutContent {
  heading: string;
  subtitle: string;
  paragraphs: {
    main: string;
    secondary: string;
  };
}

export interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const aboutContent: AboutContent = {
  heading: "About Me",
  subtitle: "Full-Stack & Backend Engineer building impactful digital experiences",
  paragraphs: {
    main: "I'm Deepam Goyal, a full-stack and backend developer specializing in Go, Java, and Python. I focus on building scalable backend systems while also crafting polished frontend interfaces using modern frameworks like React.",
    secondary: "I am an open-source contributor, passionate about writing clean, maintainable code and continuously learning new technologies. My approach combines performance, elegance, and usability in all my projects.",
  },
};

export const features: Feature[] = [
  {
    icon: Code,
    title: "Clean & Efficient Code",
    description: "Writing maintainable, optimized, and readable solutions",
  },
  {
    icon: Server,
    title: "Backend Systems",
    description: "Go, Java, Python, APIs, Microservices, and Databases",
  },
  {
    icon: LayoutDashboard,
    title: "Frontend Development",
    description: "React, HTML, CSS, and modern UI/UX practices",
  },
  {
    icon: GitBranch,
    title: "Open-Source Contributions",
    description: "Active contributor to projects across multiple organizations",
  },
];

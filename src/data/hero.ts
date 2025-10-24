export interface HeroContent {
  name: string;
  tagline: string;
  buttons: {
    primary: {
      text: string;
      href: string;
    };
    secondary: {
      text: string;
      href: string;
    };
  };
}

export const heroContent: HeroContent = {
  name: "Deepam Goyal",
  tagline: "Full Stack & Backend Developer | Open Source Contributor",
  buttons: {
    primary: {
      text: "View Work",
      href: "#projects",
    },
    secondary: {
      text: "Get in Touch",
      href: "#contact",
    },
  },
};

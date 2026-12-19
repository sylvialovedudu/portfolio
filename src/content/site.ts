export const site = {
  name: "Sylvia Leung",
  title: "Sylvia Leung — UI/UX Designer",
  description:
    "I design products that feel simple, even when they are not. UI/UX designer working on complex B2B finance platforms and AI.",
  resumeUrl: "https://drive.google.com/file/d/1P1q4h9hVQZ8YHX3aF9w6ayaXWMVhrgeQ/view?usp=sharing",
  email: "sylvialeung1994@gmail.com",
};

export const navLinks = [
  { label: "Work", href: "/#selected-work" },
  { label: "Playground", href: "/playground" },
  { label: "About me", href: "/about-me" },
  { label: "Resume", href: site.resumeUrl, external: true },
] as const;

export const socials = [
  { label: "Instagram", href: "https://www.instagram.com/sylvialovedudu/", icon: "instagram" },
  { label: "Email", href: `mailto:${site.email}`, icon: "mail" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/sylvia-leung", icon: "linkedin" },
] as const;

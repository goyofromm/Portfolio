export const SITE = {
  brand: "FlowerDev",
  name: "Gregorio Gonzalez Fromm",
  title: "Backend / Full Stack Developer",
  email: "goyofromm@gmail.com",
  linkedin: "https://www.linkedin.com/in/gregorio-gonzalez-fromm-768046289/",
  whatsapp: "https://wa.me/541150433118",
  github: "https://github.com/goyofromm",
  githubUsername: process.env.GITHUB_USERNAME ?? "goyofromm",
  location: "Remote · UTC-3",
  availability: "Open to remote opportunities",
} as const;

export const SECTION_IDS = {
  hero: "hero",
  about: "about",
  experience: "experience",
  projects: "projects",
  github: "github",
  tech: "tech",
  contact: "contact",
} as const;

export type SectionId = (typeof SECTION_IDS)[keyof typeof SECTION_IDS];

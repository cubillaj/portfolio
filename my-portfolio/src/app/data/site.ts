const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? (productionHost ? `https://${productionHost}` : "http://localhost:3000");

export const site = {
  name: "Joshua Cubilla",
  role: "Full-Stack Developer",
  headline: "I build the systems behind payments, records and real-time operations, where a bug costs money or trust.",
  description:
    "Full-stack developer building payment flows, real-time apps and records systems for businesses, a state university and public-sector teams.",
  availability: "Open to remote and hybrid full-stack roles",
  github: "https://github.com/cubillaj",
  linkedin: "https://www.linkedin.com/in/joshua-cubilla-44829a364/",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL,
  resumeUrl: process.env.NEXT_PUBLIC_RESUME_URL,
};

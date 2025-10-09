export const SOCIALS = {
  linkedIn: "https://www.linkedin.com/in/mohammed-imtiyaz2104/",
  github: "https://github.com/IMTIYAZ2104",
  email: "mailto:imtiyaz.mohammed2104@gmail.com",
  phone: "tel:+15612294465",
  resumeView: "/Imtiyaz_updated_resume.pdf",
  resumeDownload: "/Imtiyaz_updated_resume.pdf",
} as const;


// ✅ Dummies so work-section doesn't crash
export const PROJECTS = {
  contactForm: { demo: "#", github: "" },
  sprintBoard: { demo: "#", github: "" },
  eduFun: { demo: "#", github: "" },
} as const;

// ultra-safe helpers
export function assertLink(name: keyof typeof SOCIALS): string {
  const v = SOCIALS[name];
  return typeof v === "string" ? v : "";
}
export function openResume(): void {
  const href = SOCIALS.resumeDownload || SOCIALS.resumeView || "/Imtiyaz_updated_resume.pdf";
  window.open(href, "_blank", "noopener,noreferrer");
}

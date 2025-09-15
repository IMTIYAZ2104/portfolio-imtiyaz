/**
 * Centralized Social Links Configuration
 * All social media and external links for Akshith Macharla's portfolio
 */

export const SOCIALS = {
  linkedIn: "https://www.linkedin.com/in/macharlaakshith13/",
  github: "https://github.com/Akshith-0413",
  email: "mailto:macharlaakshith0413@gmail.com",
  resumeView: "https://drive.google.com/file/d/1as260_2yHTI3cgv4xpJ1Fe8g3ej-u7DP/view?usp=drive_link",
  resumeDownload: "https://drive.google.com/uc?export=download&id=1as260_2yHTI3cgv4xpJ1Fe8g3ej-u7DP",
} as const;

/**
 * Project Links Configuration
 */
export const PROJECTS = {
  contactForm: {
    demo: "https://contact-form-akshith.netlify.app/",
    github: "https://github.com/Akshith-0413/contact-form-project",
  },
  sprintBoard: {
    demo: "https://sprintboard-project.netlify.app/",
    github: "https://github.com/Akshith-0413/sprintboard",
  },
  eduFun: {
    demo: "https://akshith-0413.github.io/edufun-project/",
    github: "https://github.com/Akshith-0413/edufun-project",
  },
} as const;

/**
 * Validates that a social link is defined and not empty
 * @param name - The key name of the social link
 * @throws Error if link is missing or invalid
 */
export function assertLink(name: keyof typeof SOCIALS): string {
  const href = SOCIALS[name];
  if (!href || href.trim() === "") {
    throw new Error(`[SOCIALS] Missing or invalid link: ${name}. Value: ${href}`);
  }
  return href;
}

/**
 * Validates project link
 * @param projectName - The project name
 * @param linkType - The type of link (demo or github)
 */
export function assertProjectLink(
  projectName: keyof typeof PROJECTS,
  linkType: keyof typeof PROJECTS[keyof typeof PROJECTS]
): string {
  const project = PROJECTS[projectName];
  const href = project[linkType];
  if (!href || href.trim() === "") {
    throw new Error(`[PROJECTS] Missing or invalid ${linkType} link for ${projectName}. Value: ${href}`);
  }
  return href;
}

/**
 * Resume download utility with fallback
 */
export function openResume(): void {
  try {
    // Create download link
    const a = document.createElement("a");
    a.href = assertLink("resumeDownload");
    a.setAttribute("download", "Akshith_Macharla_Resume.pdf");
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    document.body.appendChild(a);
    a.click();
    a.remove();

    // Fallback to view after short delay
    setTimeout(() => {
      window.open(assertLink("resumeView"), "_blank", "noopener,noreferrer");
    }, 400);
  } catch (error) {
    console.error("Resume download failed:", error);
    // Last resort fallback
    window.open(assertLink("resumeView"), "_blank", "noopener,noreferrer");
  }
}

// Validate all links at module load
Object.keys(SOCIALS).forEach((key) => {
  assertLink(key as keyof typeof SOCIALS);
});

Object.keys(PROJECTS).forEach((projectKey) => {
  const project = PROJECTS[projectKey as keyof typeof PROJECTS];
  Object.keys(project).forEach((linkType) => {
    assertProjectLink(
      projectKey as keyof typeof PROJECTS,
      linkType as keyof typeof PROJECTS[keyof typeof PROJECTS]
    );
  });
});
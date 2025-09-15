/**
 * Utility to ensure all social links are properly defined
 * Throws error if any required link is missing or invalid
 */
export function assertLink(name: string, href: string): void {
  if (!href || href === '#' || href.trim() === '') {
    throw new Error(`${name} link is missing or invalid. Href: ${href}`)
  }
}

/**
 * Validates all social links at build time
 */
export const SOCIAL_LINKS = {
  linkedin: 'https://www.linkedin.com/in/macharlaakshith13/',
  github: 'https://github.com/Akshith-0413',
  email: 'mailto:macharlaakshith0413@gmail.com',
  resumeView: 'https://drive.google.com/file/d/1as260_2yHTI3cgv4xpJ1Fe8g3ej-u7DP/view?usp=drive_link',
  resumeDownload: 'https://drive.google.com/uc?export=download&id=1as260_2yHTI3cgv4xpJ1Fe8g3ej-u7DP'
} as const

/**
 * Validates all social links on module load
 */
Object.entries(SOCIAL_LINKS).forEach(([name, href]) => {
  assertLink(name, href)
})

/**
 * Project links with validation
 */
export const PROJECT_LINKS = {
  contactForm: {
    demo: 'https://contact-form-akshith.netlify.app/',
    github: 'https://github.com/Akshith-0413/contact-form-project'
  },
  sprintBoard: {
    demo: 'https://sprintboard-project.netlify.app/',
    github: 'https://github.com/Akshith-0413/sprintboard'
  },
  eduFun: {
    demo: 'https://akshith-0413.github.io/edufun-project/',
    github: 'https://github.com/Akshith-0413/edufun-project'
  }
} as const

/**
 * Validate project links
 */
Object.entries(PROJECT_LINKS).forEach(([projectName, links]) => {
  Object.entries(links).forEach(([linkType, href]) => {
    assertLink(`${projectName}.${linkType}`, href)
  })
})
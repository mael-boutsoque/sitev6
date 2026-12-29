import { generatedContent } from '@/data/content.generated'
import { resolveMarks, type Mark } from '@/data/marks'
import { badgeClassName } from '@/data/palette'

export type Skill = {
  name: string
  category: string
  marks: Mark[]
}

export type Category = {
  name: string
  className: string
}

export type Experience = {
  role: string
  org: string
  location: string
  period: string
  type: string
  typeClassName: string
  description: string
  tags: string[]
  logo: string
  logoAlt: string
}

export type CarouselSlide = {
  title: string
  subtitle: string
  badge: string
  description: string
  button: string
  href: string
  image: string
  imageAlt: string
}

export type FooterLink = {
  name: string
  href: string
}

export type FooterSection = {
  title: string
  links: FooterLink[]
}

/** All texts, keyed as in the « Textes » sheet of the workbook. */
export const texts: Record<string, string> = generatedContent.texts

/** Returns a text from the workbook, or the given fallback when absent. */
export function getText(key: string, fallback = ''): string {
  const value = texts[key]
  return value !== undefined && value !== '' ? value : fallback
}

export const siteTitle = getText('site.title', 'Portfolio')

export const categories: Category[] = generatedContent.categories.map((category) => ({
  name: category.name,
  className: badgeClassName(category.style),
}))

/**
 * Turns a path inside public/ (e.g. "CV_mael.pdf" or "/experiences/x.webp")
 * into a URL served under the deployment base: "/" locally, "/sitev6/" on a
 * GitHub Pages project site (see vite.config.ts).
 */
export function publicUrl(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`
}

export function categoryClassName(name: string): string {
  const category = categories.find((item) => item.name === name)
  return category ? category.className : badgeClassName('slate')
}

export const skills: Skill[] = generatedContent.skills.map((skill) => ({
  name: skill.name,
  category: skill.category,
  marks: resolveMarks(skill.marks),
}))

function resolveImage(image: string): string {
  const value = image.trim()
  if (!value) return ''
  // External images (https://…, //…) and data URLs are used as-is; anything
  // else is a file in public/ (a bare name such as "quandela.webp" lives in
  // public/experiences/).
  if (/^(https?:)?\/\//.test(value) || value.startsWith('data:')) {
    return value
  }
  if (value.startsWith('/')) return publicUrl(value)
  return publicUrl(`experiences/${encodeURIComponent(value)}`)
}

export const experiences: Experience[] = generatedContent.experiences.map((experience) => ({
  role: experience.role,
  org: experience.org,
  location: experience.location,
  period: experience.period,
  type: experience.type,
  typeClassName: badgeClassName(experience.typeStyle),
  description: experience.description,
  tags: experience.tags,
  logo: resolveImage(experience.image),
  logoAlt: `Logo ${experience.org}`,
}))

/** Slides of the « Parcours en images » carousel, from the « Carrousel » sheet. */
export const carouselSlides: CarouselSlide[] = generatedContent.carousel.map((slide) => ({
  title: slide.title,
  subtitle: slide.subtitle,
  badge: slide.badge,
  description: slide.description,
  button: slide.button,
  href: slide.href,
  image: resolveImage(slide.image),
  imageAlt: slide.alt || slide.title,
}))

export type ContactLink = {
  /** `cv`, `mail`, `linkedin` or `github` (the « Type » column of the Liens sheet). */
  kind: string
  name: string
  href: string
}

const CONTACT_KINDS = new Set(['cv', 'mail', 'linkedin', 'github'])

/** Contact entries of the sidebar, in workbook order (Liens sheet). */
export const contactLinks: ContactLink[] = generatedContent.links
  .filter((link) => CONTACT_KINDS.has(link.kind) && link.href !== '')
  .map((link) => ({ kind: link.kind, name: link.name, href: link.href }))

const sectionLinks = generatedContent.links.filter((link) => link.kind === 'section')

export const footerSections: FooterSection[] = sectionLinks.reduce<FooterSection[]>(
  (sections, link) => {
    let section = sections.find((item) => item.title === link.group)
    if (!section) {
      section = { title: link.group, links: [] }
      sections.push(section)
    }
    section.links.push({ name: link.name, href: link.href })
    return sections
  },
  [],
)

export const footerLegalLinks: FooterLink[] = generatedContent.links
  .filter((link) => link.kind === 'legal')
  .map((link) => ({ name: link.name, href: link.href }))

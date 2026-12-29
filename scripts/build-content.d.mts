export interface ContentLink {
  group: string
  kind: string
  name: string
  href: string
}

export interface ContentCarouselSlide {
  title: string
  subtitle: string
  badge: string
  description: string
  button: string
  href: string
  image: string
  alt: string
}

export interface Content {
  texts: Record<string, string>
  categories: { name: string; style: string }[]
  skills: { name: string; category: string; marks: string[] }[]
  experiences: {
    role: string
    org: string
    location: string
    period: string
    type: string
    typeStyle: string
    description: string
    tags: string[]
    image: string
  }[]
  carousel: ContentCarouselSlide[]
  links: ContentLink[]
}

export declare const WORKBOOK_PATH: string
export declare function readContent(): Content
export declare function upgradeWorkbook(): boolean
export declare function build(): Content

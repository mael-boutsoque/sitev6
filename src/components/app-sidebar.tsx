import { useEffect, useRef, useState, type ComponentType } from 'react'
import {
  Check,
  Cpu,
  Download,
  GraduationCap,
  House,
  Image as ImageIcon,
  Link2,
  Mail,
  type LucideIcon,
} from 'lucide-react'

import { AnimatedLogo } from '@/components/animated-logo'
import { GithubIcon, LinkedinIcon } from '@/components/brand-icons'
import { Separator } from '@/components/ui/separator'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarTrigger,
  useSidebar,
} from '@/components/ui/sidebar'
import { ThemeToggle } from '@/components/theme-toggle'
import { contactLinks, getText, siteTitle } from '@/data/content'

type NavItem = {
  href: string
  label: string
  icon: LucideIcon
}

/** Navigation entries: same anchors as the page sections; labels come from the workbook. */
const navItems: NavItem[] = [
  {
    href: '#top',
    label: 'Accueil',
    icon: House,
  },
  {
    href: '#skills',
    label: getText('skills.eyebrow', 'Compétences'),
    icon: Cpu,
  },
  {
    href: '#parcours-en-images',
    label: getText('carousel.label', 'Parcours en images'),
    icon: ImageIcon,
  },
  {
    href: '#experiences',
    label: getText('experiences.title', 'Expériences & formation'),
    icon: GraduationCap,
  },
]

const sectionIds = navItems
  .filter((item) => item.href.startsWith('#') && item.href.length > 1)
  .map((item) => item.href.slice(1))

/** Relative URL of the section currently crossing the top of the viewport. */
function useActiveSection(): string {
  const [active, setActive] = useState(sectionIds[0] ?? '')

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      let current = sectionIds[0] ?? ''
      for (const id of sectionIds) {
        const element = document.getElementById(id)
        if (element && element.getBoundingClientRect().top <= 32) {
          current = id
        }
      }
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      if (atBottom && sectionIds.length > 0) {
        current = sectionIds[sectionIds.length - 1]
      }
      setActive(current)
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      if (frame) cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return active
}

type IconComponent = ComponentType<{ className?: string }>

/** Icon of each contact entry (Liens sheet, Type column). */
const contactIcons: Record<string, IconComponent> = {
  cv: Download,
  mail: Mail,
  linkedin: LinkedinIcon,
  github: GithubIcon,
}

/** Copies text to the clipboard; falls back to a hidden textarea on plain HTTP. */
async function copyText(value: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(value)
      return true
    }
  } catch {
    // Permission denied or insecure context: try the legacy path below.
  }
  try {
    const area = document.createElement('textarea')
    area.value = value
    area.setAttribute('readonly', '')
    area.style.position = 'fixed'
    area.style.top = '-1000px'
    area.style.opacity = '0'
    document.body.appendChild(area)
    area.select()
    const ok = document.execCommand('copy')
    area.remove()
    return ok
  } catch {
    return false
  }
}

/**
 * Separator + contact entries of the sidebar (from the « Liens » sheet of the
 * workbook, types cv / mail / linkedin / github): download the CV, copy the
 * e-mail address (with a short confirmation), open LinkedIn / GitHub.
 */
function ContactLinks({ onNavigate }: { onNavigate: () => void }) {
  const [copiedKind, setCopiedKind] = useState<string | null>(null)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const copyMail = async (link: { kind: string; name: string; href: string }) => {
    const ok = await copyText(link.href)
    if (!ok) return
    setCopiedKind(link.kind)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopiedKind(null), 2000)
  }

  if (contactLinks.length === 0) return null

  return (
    <>
      {/* Padded wrapper: the separator keeps its own full width, so it lines up
          with the labels of the menu buttons below (8px inset on both sides). */}
      <div className="px-2 py-1" data-slot="contact-separator">
        <Separator />
      </div>
      <SidebarGroup>
        <SidebarGroupContent>
          <SidebarMenu>
            {contactLinks.map((link) => {
              const Icon = contactIcons[link.kind] ?? Link2
              if (link.kind === 'mail') {
                const copied = copiedKind === link.kind
                return (
                  <SidebarMenuItem key={link.kind}>
                    <SidebarMenuButton
                      type="button"
                      tooltip={copied ? 'Adresse copiée' : link.name}
                      aria-label={link.name}
                      onClick={() => void copyMail(link)}
                    >
                      {copied ? <Check /> : <Icon />}
                      <span>{copied ? 'Mail copié' : link.name}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              }
              const isFile = link.kind === 'cv'
              return (
                <SidebarMenuItem key={link.kind}>
                  <SidebarMenuButton
                    tooltip={link.name}
                    render={
                      <a
                        href={link.href}
                        {...(isFile
                          ? { download: '', target: '_blank', rel: 'noreferrer' }
                          : { target: '_blank', rel: 'noreferrer' })}
                      />
                    }
                    onClick={onNavigate}
                  >
                    <Icon />
                    <span>{link.name}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              )
            })}
          </SidebarMenu>
          <span className="sr-only" role="status" aria-live="polite">
            {copiedKind === 'mail' ? 'Adresse mail copiée dans le presse-papiers' : ''}
          </span>
        </SidebarGroupContent>
      </SidebarGroup>
    </>
  )
}

export function AppSidebar() {
  const { isMobile, setOpenMobile } = useSidebar()
  const active = useActiveSection()
  const brand = siteTitle.split('—')[0].trim() || siteTitle

  const closeMobile = () => {
    if (isMobile) setOpenMobile(false)
  }

  return (
    <Sidebar collapsible="icon" aria-label="Navigation principale">
      <SidebarHeader className="border-b border-sidebar-border">
        <div className="flex items-center gap-2">
          <SidebarTrigger className="shrink-0" />
          <a
            href="#top"
            onClick={closeMobile}
            className="grid min-w-0 flex-1 leading-tight group-data-[collapsible=icon]:hidden"
          >
            <span className="truncate font-semibold">{brand}</span>
            <span className="truncate text-xs text-muted-foreground">
              Électronique embarquée
            </span>
          </a>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Sections</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => {
                const Icon = item.icon
                const id = item.href.startsWith('#') ? item.href.slice(1) : ''
                return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      tooltip={item.label}
                      isActive={id !== '' && active === id}
                      render={<a href={item.href} />}
                      onClick={closeMobile}
                    >
                      <Icon />
                      <span>{item.label}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
              {navItems.length === 0 ? (
                <SidebarMenuItem>
                  <SidebarMenuButton disabled>
                    <Link2 />
                    <span>Aucune section</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ) : null}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <ContactLinks onNavigate={closeMobile} />

        <SidebarGroup className="mt-auto">
          <SidebarGroupLabel>Apparence</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <ThemeToggle />
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border">
        <p className="px-2 pb-1 text-xs leading-relaxed text-muted-foreground group-data-[collapsible=icon]:hidden">
          {getText('footer.copyright')}
        </p>
        <a
          href="#top"
          onClick={closeMobile}
          aria-label={siteTitle}
          title={siteTitle}
          className="flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-lg border bg-background text-foreground"
        >
          <AnimatedLogo className="size-7" />
        </a>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  )
}

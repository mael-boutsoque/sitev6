import type { ReactNode } from "react";
import { cn } from "cn";
import { publicUrl } from "@/data/content";

interface FooterLink {
  name: string;
  href: string;
}
interface FooterSection {
  title: string;
  links: FooterLink[];
}
interface FooterLogo {
  url: string;
  src: string;
  alt: string;
  title: string;
}

interface FooterBasicProps {
  logo?: FooterLogo;
  /** Custom logo node (e.g. an animated inline SVG); rendered instead of `logo.src`. */
  logoNode?: ReactNode;
  description?: string;
  sections?: FooterSection[];
  copyright?: string;
  legalLinks?: FooterLink[];
  className?: string;
}

interface Footer2Props extends FooterBasicProps {
  logoClassName?: string;
}
type Props = Partial<Footer2Props>;

const defaultProps: Footer2Props = {
  logo: {
    url: "#top",
    src: publicUrl("logo_no_bg.svg"),
    alt: "Portfolio — Électronique embarquée",
    title: "Portfolio — Électronique embarquée",
  },
  description:
    "Ingénieur en électronique embarquée — compétences, expériences et formation, de la porte logique au tableau de bord.",
  sections: [
    {
      title: "Sections",
      links: [
        { name: "Compétences", href: "#skills" },
        { name: "Expériences & formation", href: "#experiences" },
      ],
    },
  ],
  copyright: "© 2026 Portfolio — Électronique embarquée. Tous droits réservés.",
  legalLinks: [
    { name: "Mentions légales", href: "#" },
    { name: "Politique de confidentialité", href: "#" },
  ],
};

const MAX_SECTIONS = 4;

const Footer2 = (props: Props) => {
  const { logo, logoNode, description, sections, copyright, legalLinks, className } = {
    ...defaultProps,
    ...props,
  };

  const visibleSections = (sections ?? []).slice(0, MAX_SECTIONS);

  return (
    <section className={cn("py-32", className)}>
      <div className="container mx-auto max-w-4xl px-6">
        <footer>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-[1fr_auto] sm:gap-16">
            <div>
              <div className="flex items-center lg:justify-start">
                <a
                  href={logo?.url}
                  aria-label={logo?.title}
                  title={logo?.title}
                  className="inline-flex size-10 items-center justify-center text-foreground"
                >
                  {logoNode ?? (
                    <img
                      src={logo?.src}
                      alt={logo?.alt}
                      title={logo?.title}
                      className="size-[76px] max-w-none shrink-0 dark:invert"
                    />
                  )}
                </a>
              </div>
              <p className="mt-4 text-sm font-medium text-muted-foreground">
                {description}
              </p>
            </div>
            {visibleSections.map((section, sectionIdx) => (
              <div key={sectionIdx}>
                <h3 className="mb-4 text-sm font-semibold tracking-tight">
                  {section.title}
                </h3>
                <ul className="space-y-4 text-sm text-muted-foreground">
                  {section.links.map((link, linkIdx) => (
                    <li
                      key={linkIdx}
                      className="font-medium hover:text-primary"
                    >
                      <a href={link.href}>{link.name}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-col justify-between gap-4 border-t border-border pt-8 text-xs font-medium text-muted-foreground md:flex-row md:items-center">
            <p>{copyright}</p>
            <ul className="flex flex-wrap gap-4">
              {legalLinks?.map((link, linkIdx) => (
                <li key={linkIdx} className="underline hover:text-primary">
                  <a href={link.href}>{link.name}</a>
                </li>
              ))}
            </ul>
          </div>
        </footer>
      </div>
    </section>
  );
};

export { Footer2 };

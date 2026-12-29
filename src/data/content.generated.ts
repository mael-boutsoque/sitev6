// AUTO-GENERATED FILE — do not edit by hand.
// Source: content/portfolio.xlsx (run `pnpm content` or restart `pnpm dev`).
export type GeneratedLink = {
  group: string
  kind: string
  name: string
  href: string
}

export type GeneratedContent = {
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
  carousel: {
    title: string
    subtitle: string
    badge: string
    description: string
    button: string
    href: string
    image: string
    alt: string
  }[]
  links: GeneratedLink[]
}

export const generatedContent: GeneratedContent = {
  "texts": {
    "site.title": "Portfolio — Compétences",
    "skills.eyebrow": "Compétences",
    "skills.title": "De la porte logique au tableau de bord",
    "experiences.eyebrow": "Parcours",
    "experiences.title": "Expériences & formation",
    "experiences.intro": "Stages, diplômes et mobilité internationale — les étapes qui ont construit ma pratique de l’électronique et du logiciel embarqué.",
    "carousel.label": "Parcours en images",
    "carousel.button": "Voir l’étape",
    "footer.description": "Ingénieur en électronique embarquée — compétences, expériences et formation, de la porte logique au tableau de bord.",
    "footer.copyright": "© 2026 Portfolio — Électronique embarquée. Tous droits réservés.",
    "hero.title": "{role} engineer",
    "hero.roles": "Hardware, Embedded, Software",
    "hero.description": "Ingénieur en électronique embarquée — compétences, expériences et formation, de la porte logique au tableau de bord.",
    "hero.cta": "Télécharger le CV",
    "hero.cta.href": "CV_mael.pdf",
    "hero.cta.secondary": "Voir mon parcours",
    "hero.cta.secondary.href": "#experiences",
    "hero.scroll": "Faire défiler",
    "hero.subtitle": "Boutsoque Maël"
  },
  "categories": [
    {
      "name": "Bas niveau",
      "style": "sky"
    },
    {
      "name": "Software",
      "style": "violet"
    },
    {
      "name": "Embarqué",
      "style": "amber"
    },
    {
      "name": "PCB",
      "style": "emerald"
    },
    {
      "name": "Données",
      "style": "blue"
    },
    {
      "name": "Outils",
      "style": "rose"
    },
    {
      "name": "Rédaction",
      "style": "teal"
    }
  ],
  "skills": [
    {
      "name": "C / C++",
      "category": "Bas niveau",
      "marks": [
        "c",
        "cpp"
      ]
    },
    {
      "name": "Assembly",
      "category": "Bas niveau",
      "marks": [
        "binary"
      ]
    },
    {
      "name": "Python",
      "category": "Software",
      "marks": [
        "python"
      ]
    },
    {
      "name": "Java",
      "category": "Software",
      "marks": [
        "java"
      ]
    },
    {
      "name": "Matlab",
      "category": "Software",
      "marks": [
        "square-function"
      ]
    },
    {
      "name": "Git",
      "category": "Software",
      "marks": [
        "git"
      ]
    },
    {
      "name": "CI/CD",
      "category": "Software",
      "marks": [
        "github-actions"
      ]
    },
    {
      "name": "CMake",
      "category": "Software",
      "marks": [
        "hammer"
      ]
    },
    {
      "name": "Arduino",
      "category": "Embarqué",
      "marks": [
        "arduino"
      ]
    },
    {
      "name": "HAL",
      "category": "Embarqué",
      "marks": [
        "layers"
      ]
    },
    {
      "name": "Bare metal",
      "category": "Embarqué",
      "marks": [
        "microchip"
      ]
    },
    {
      "name": "RTOS",
      "category": "Embarqué",
      "marks": [
        "timer"
      ]
    },
    {
      "name": "Altium",
      "category": "PCB",
      "marks": [
        "pen-tool"
      ]
    },
    {
      "name": "KiCad",
      "category": "PCB",
      "marks": [
        "circuit-board"
      ]
    },
    {
      "name": "Fusion 360",
      "category": "PCB",
      "marks": [
        "boxes"
      ]
    },
    {
      "name": "Eurocircuit",
      "category": "PCB",
      "marks": [
        "factory"
      ]
    },
    {
      "name": "SQL",
      "category": "Données",
      "marks": [
        "database"
      ]
    },
    {
      "name": "JSON",
      "category": "Données",
      "marks": [
        "json"
      ]
    },
    {
      "name": "AI dataset",
      "category": "Données",
      "marks": [
        "table-2"
      ]
    },
    {
      "name": "AI training",
      "category": "Données",
      "marks": [
        "brain-circuit"
      ]
    },
    {
      "name": "VS Code",
      "category": "Outils",
      "marks": [
        "vscode"
      ]
    },
    {
      "name": "Eclipse",
      "category": "Outils",
      "marks": [
        "eclipse"
      ]
    },
    {
      "name": "STM32 suite",
      "category": "Outils",
      "marks": [
        "cpu"
      ]
    },
    {
      "name": "Microsoft Office Suite",
      "category": "Outils",
      "marks": [
        "microsoft"
      ]
    },
    {
      "name": "LaTeX",
      "category": "Rédaction",
      "marks": [
        "sigma"
      ]
    }
  ],
  "experiences": [
    {
      "role": "Stage ingénieur — Électronique embarquée",
      "org": "Quandela",
      "location": "Palaiseau, France",
      "period": "2026 — aujourd'hui",
      "type": "Stage",
      "typeStyle": "sky",
      "description": "Développement de l'électronique de contrôle et de lecture pour les sources de photons uniques : conception de cartes, firmware STM32 et caractérisation au banc.",
      "tags": [
        "Altium",
        "STM32",
        "C/C++",
        "Python",
        "PCB"
      ],
      "image": "quandela.webp"
    },
    {
      "role": "Diplôme d’ingénieur — Génie électrique & informatique industrielle",
      "org": "ENSEM — Lorraine INP",
      "location": "Nancy, France",
      "period": "2023 — 2026",
      "type": "Formation",
      "typeStyle": "violet",
      "description": "Électronique analogique et numérique, systèmes embarqués, automatique et traitement du signal. Projets en C/C++ sur STM32, RTOS et conception de cartes.",
      "tags": [
        "C/C++",
        "Embarqué",
        "RTOS",
        "PCB",
        "Matlab"
      ],
      "image": "ensem.webp"
    },
    {
      "role": "Semestre d’échange — Ingénierie industrielle",
      "org": "ETSEIB — UPC",
      "location": "Barcelone, Espagne",
      "period": "2024 — 2025",
      "type": "Échange",
      "typeStyle": "emerald",
      "description": "Mobilité internationale à l’Escola Tècnica Superior d’Enginyeria Industrial de Barcelona : électronique de puissance, contrôle de systèmes et projets en équipe.",
      "tags": [
        "Électronique de puissance",
        "Automatique",
        "Projet"
      ],
      "image": "etseib.webp"
    },
    {
      "role": "Classes préparatoires — PTSI / PT",
      "org": "Prépa Troyes",
      "location": "Troyes, France",
      "period": "2021 — 2023",
      "type": "CPGE",
      "typeStyle": "amber",
      "description": "Formation intensive en mathématiques, physique et sciences de l’ingénieur, avec travaux pratiques d’électronique, de mécanique et de CAO.",
      "tags": [
        "Mathématiques",
        "Physique",
        "Sciences de l’ingénieur"
      ],
      "image": "prepa-troyes.webp"
    }
  ],
  "carousel": [
    {
      "title": "Stage ingénieur — Électronique embarquée",
      "subtitle": "Quandela · Palaiseau, France · 2026 — aujourd'hui",
      "badge": "Stage",
      "description": "Développement de l'électronique de contrôle et de lecture pour les sources de photons uniques : conception de cartes, firmware STM32 et caractérisation au banc.",
      "button": "Voir l’étape",
      "href": "#etape-1",
      "image": "quandela.webp",
      "alt": "Logo Quandela"
    },
    {
      "title": "Diplôme d’ingénieur — Génie électrique & informatique industrielle",
      "subtitle": "ENSEM — Lorraine INP · Nancy, France · 2023 — 2026",
      "badge": "Formation",
      "description": "Électronique analogique et numérique, systèmes embarqués, automatique et traitement du signal. Projets en C/C++ sur STM32, RTOS et conception de cartes.",
      "button": "Voir l’étape",
      "href": "#etape-2",
      "image": "ensem.webp",
      "alt": "Logo ENSEM — Lorraine INP"
    },
    {
      "title": "Semestre d’échange — Ingénierie industrielle",
      "subtitle": "ETSEIB — UPC · Barcelone, Espagne · 2024 — 2025",
      "badge": "Échange",
      "description": "Mobilité internationale à l’Escola Tècnica Superior d’Enginyeria Industrial de Barcelona : électronique de puissance, contrôle de systèmes et projets en équipe.",
      "button": "Voir l’étape",
      "href": "#etape-3",
      "image": "etseib.webp",
      "alt": "Logo ETSEIB — UPC"
    },
    {
      "title": "Classes préparatoires — PTSI / PT",
      "subtitle": "Prépa Troyes · Troyes, France · 2021 — 2023",
      "badge": "CPGE",
      "description": "Formation intensive en mathématiques, physique et sciences de l’ingénieur, avec travaux pratiques d’électronique, de mécanique et de CAO.",
      "button": "Voir l’étape",
      "href": "#etape-4",
      "image": "prepa-troyes.webp",
      "alt": "Logo Prépa Troyes"
    }
  ],
  "links": [
    {
      "group": "Sections",
      "kind": "section",
      "name": "Compétences",
      "href": "#skills"
    },
    {
      "group": "Sections",
      "kind": "section",
      "name": "Expériences & formation",
      "href": "#experiences"
    },
    {
      "group": "Légal",
      "kind": "legal",
      "name": "Mentions légales",
      "href": "#"
    },
    {
      "group": "Légal",
      "kind": "legal",
      "name": "Politique de confidentialité",
      "href": "#"
    },
    {
      "group": "Contact",
      "kind": "cv",
      "name": "Télécharger le CV",
      "href": "CV_mael.pdf"
    },
    {
      "group": "Contact",
      "kind": "mail",
      "name": "Copier le mail",
      "href": "mael.boutsoque@gmail.com"
    },
    {
      "group": "Contact",
      "kind": "linkedin",
      "name": "LinkedIn",
      "href": "https://www.linkedin.com/in/mael-boutsoque"
    },
    {
      "group": "Contact",
      "kind": "github",
      "name": "GitHub",
      "href": "https://github.com/mael-boutsoque"
    }
  ]
}

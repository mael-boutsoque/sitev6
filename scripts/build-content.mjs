// Build-time sync: content/portfolio.xlsx is the single source of truth for
// the site's texts, categories, skills, experiences, carousel slides and
// footer links.
// Reading the workbook produces src/data/content.generated.ts.
// Usage: node scripts/build-content.mjs (also called by `pnpm dev` / `pnpm build`
// and by the Vite plugin in vite.config.ts when the workbook is saved).

import { existsSync, mkdirSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import XLSX from 'xlsx'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

export const WORKBOOK_PATH = path.join(root, 'content', 'portfolio.xlsx')
const OUTPUT_PATH = path.join(root, 'src', 'data', 'content.generated.ts')

/* ------------------------------------------------------------------ */
/* Seed content (used only to create the workbook the first time)       */
/* ------------------------------------------------------------------ */

const STYLES = [
  'sky',
  'violet',
  'amber',
  'emerald',
  'blue',
  'rose',
  'teal',
  'slate',
  'red',
  'orange',
  'green',
  'cyan',
  'indigo',
  'pink',
  'fuchsia',
  'lime',
  'yellow',
]

const LOGO_KEYS = [
  'arduino',
  'c',
  'cpp',
  'eclipse',
  'git',
  'github-actions',
  'java',
  'json',
  'microsoft',
  'python',
  'vscode',
  'binary',
  'boxes',
  'brain-circuit',
  'circuit-board',
  'cpu',
  'database',
  'factory',
  'hammer',
  'layers',
  'microchip',
  'pen-tool',
  'sigma',
  'square-function',
  'table-2',
  'timer',
]

const SEED = {
  categories: [
    ['Bas niveau', 'sky'],
    ['Software', 'violet'],
    ['Embarqué', 'amber'],
    ['PCB', 'emerald'],
    ['Données', 'blue'],
    ['Outils', 'rose'],
    ['Rédaction', 'teal'],
  ],
  skills: [
    ['C / C++', 'Bas niveau', 'c, cpp'],
    ['Assembly', 'Bas niveau', 'binary'],
    ['Python', 'Software', 'python'],
    ['Java', 'Software', 'java'],
    ['Matlab', 'Software', 'square-function'],
    ['Git', 'Software', 'git'],
    ['CI/CD', 'Software', 'github-actions'],
    ['CMake', 'Software', 'hammer'],
    ['Arduino', 'Embarqué', 'arduino'],
    ['HAL', 'Embarqué', 'layers'],
    ['Bare metal', 'Embarqué', 'microchip'],
    ['RTOS', 'Embarqué', 'timer'],
    ['Altium', 'PCB', 'pen-tool'],
    ['KiCad', 'PCB', 'circuit-board'],
    ['Fusion 360', 'PCB', 'boxes'],
    ['Eurocircuit', 'PCB', 'factory'],
    ['SQL', 'Données', 'database'],
    ['JSON', 'Données', 'json'],
    ['AI dataset', 'Données', 'table-2'],
    ['AI training', 'Données', 'brain-circuit'],
    ['VS Code', 'Outils', 'vscode'],
    ['Eclipse', 'Outils', 'eclipse'],
    ['STM32 suite', 'Outils', 'cpu'],
    ['Microsoft Office Suite', 'Outils', 'microsoft'],
    ['LaTeX', 'Rédaction', 'sigma'],
  ],
  experiences: [
    [
      'Stage ingénieur — Électronique embarquée',
      'Quandela',
      'Palaiseau, France',
      "2026 — aujourd'hui",
      'Stage',
      'sky',
      "Développement de l'électronique de contrôle et de lecture pour les sources de photons uniques : conception de cartes, firmware STM32 et caractérisation au banc.",
      'Altium, STM32, C/C++, Python, PCB',
      'quandela.webp',
    ],
    [
      'Diplôme d’ingénieur — Génie électrique & informatique industrielle',
      'ENSEM — Lorraine INP',
      'Nancy, France',
      '2023 — 2026',
      'Formation',
      'violet',
      "Électronique analogique et numérique, systèmes embarqués, automatique et traitement du signal. Projets en C/C++ sur STM32, RTOS et conception de cartes.",
      'C/C++, Embarqué, RTOS, PCB, Matlab',
      'ensem.webp',
    ],
    [
      'Semestre d’échange — Ingénierie industrielle',
      'ETSEIB — UPC',
      'Barcelone, Espagne',
      '2024 — 2025',
      'Échange',
      'emerald',
      'Mobilité internationale à l’Escola Tècnica Superior d’Enginyeria Industrial de Barcelona : électronique de puissance, contrôle de systèmes et projets en équipe.',
      'Électronique de puissance, Automatique, Projet',
      'etseib.webp',
    ],
    [
      'Classes préparatoires — PTSI / PT',
      'Prépa Troyes',
      'Troyes, France',
      '2021 — 2023',
      'CPGE',
      'amber',
      'Formation intensive en mathématiques, physique et sciences de l’ingénieur, avec travaux pratiques d’électronique, de mécanique et de CAO.',
      'Mathématiques, Physique, Sciences de l’ingénieur',
      'prepa-troyes.webp',
    ],
  ],
  texts: [
    ['site.title', 'Portfolio — Compétences'],
    ['hero.title', '{role} engineer'],
    ['hero.subtitle', 'Boutsoque Maël'],
    ['hero.roles', 'Hardware, Embedded, Software'],
    [
      'hero.description',
      'Ingénieur en électronique embarquée — compétences, expériences et formation, de la porte logique au tableau de bord.',
    ],
    ['hero.cta', 'Télécharger le CV'],
    ['hero.cta.href', 'CV_mael.pdf'],
    ['hero.cta.secondary', 'Voir mon parcours'],
    ['hero.cta.secondary.href', '#experiences'],
    ['hero.scroll', 'Faire défiler'],
    ['skills.eyebrow', 'Compétences'],
    ['skills.title', 'De la porte logique au tableau de bord'],
    ['experiences.eyebrow', 'Parcours'],
    ['experiences.title', 'Expériences & formation'],
    [
      'experiences.intro',
      'Stages, diplômes et mobilité internationale — les étapes qui ont construit ma pratique de l’électronique et du logiciel embarqué.',
    ],
    ['carousel.label', 'Parcours en images'],
    ['carousel.button', 'Voir l’étape'],
    [
      'footer.description',
      'Ingénieur en électronique embarquée — compétences, expériences et formation, de la porte logique au tableau de bord.',
    ],
    [
      'footer.copyright',
      '© 2026 Portfolio — Électronique embarquée. Tous droits réservés.',
    ],
  ],
  links: [
    ['Sections', 'section', 'Compétences', '#skills'],
    ['Sections', 'section', 'Expériences & formation', '#experiences'],
    ['Légal', 'legal', 'Mentions légales', '#'],
    ['Légal', 'legal', 'Politique de confidentialité', '#'],
    ['Contact', 'cv', 'Télécharger le CV', 'CV_mael.pdf'],
    ['Contact', 'mail', 'Copier le mail', 'mael.boutsoque@gmail.com'],
    [
      'Contact',
      'linkedin',
      'LinkedIn',
      'https://www.linkedin.com/in/mael-boutsoque',
    ],
    ['Contact', 'github', 'GitHub', 'https://github.com/mael-boutsoque'],
  ],
}

// The carousel has its own sheet: these seed rows are only the initial
// content, built from the experiences so the first workbook looks complete.
SEED.carousel = SEED.experiences.map(([, org, location, period, type, , description, , image], index) => [
  image,
  `Logo ${org}`,
  type,
  SEED.experiences[index][0],
  `${org} · ${location} · ${period}`,
  description,
  'Voir l’étape',
  `#etape-${index + 1}`,
])

const CAROUSEL_HEADERS = [
  'Image',
  'Texte alternatif',
  'Badge',
  'Titre',
  'Sous-titre',
  'Description',
  'Bouton',
  'Lien',
]

const CAROUSEL_WIDTHS = [20, 24, 12, 44, 44, 70, 16, 16]

const AIDE = [
  ['PORTFOLIO — CONTENU DU SITE'],
  [''],
  ['Ce classeur est la source unique du contenu du site. Modifiez une cellule, enregistrez, et le site se met à jour (relancez « pnpm dev » ou rechargez la page).'],
  ['Ne renommez pas les feuilles ni les en-têtes de colonnes. Les lignes vides sont ignorées et l’ordre des lignes est l’ordre d’affichage.'],
  [''],
  ['Compétences — Compétence | Catégorie | Logos'],
  ['  • Catégorie : doit exister dans la feuille « Catégories » (sinon elle est ajoutée automatiquement en gris).'],
  ['  • Logos : une ou plusieurs clés séparées par des virgules (voir la liste des logos ci-dessous).'],
  [''],
  ['Catégories — Catégorie | Style'],
  ['  • L’ordre des lignes donne l’ordre des onglets de filtre.'],
  ['  • Style : clé de couleur parmi la liste des styles ci-dessous.'],
  [''],
  ['Expériences — Titre | Organisme | Lieu | Période | Type | Style du type | Description | Tags | Image'],
  ['  • L’ordre des lignes donne l’ordre de la timeline et des cartes « Expériences & formation ».'],
  ['  • Cette feuille n’alimente pas le carrousel (voir la feuille « Carrousel »).'],
  ['  • Style du type : clé de couleur du badge (liste des styles ci-dessous).'],
  ['  • Tags : séparés par des virgules.'],
  ['  • Image : nom du fichier placé dans public/experiences/ (ex. quandela.webp) ou URL complète (https://…).'],
  [''],
  ['Carrousel — Image | Texte alternatif | Badge | Titre | Sous-titre | Description | Bouton | Lien'],
  ['  • Feuille indépendante de « Expériences » : une ligne = une carte, dans l’ordre du carrousel.'],
  ['  • Badge : texte libre affiché en haut de la carte (laisser vide pour le masquer).'],
  ['  • Sous-titre : texte libre, ex. « Organisme · Lieu · Période ».'],
  ['  • Bouton : libellé du bouton (si vide, le texte carousel.button de la feuille « Textes » est utilisé).'],
  ['  • Lien : ancre (ex. #etape-1) ou URL ; laisser vide pour masquer le bouton.'],
  ['  • Image : nom du fichier placé dans public/experiences/ (ex. quandela.webp) ou URL complète (https://…).'],
  [''],
  ['Textes — Clé | Valeur'],
  ['  • Textes affichés sur le site : titre de l’onglet, section d’accueil (hero), titres de sections, pied de page…'],
  ['  • Hero : hero.title, hero.description, hero.cta + hero.cta.href, hero.cta.secondary + hero.cta.secondary.href,'],
  ['    hero.scroll. Un bouton dont le libellé ou le lien est vide est masqué.'],
  ['  • Lien d’un bouton : ancre (#skills), URL, ou fichier placé dans public/ (ex. CV_mael.pdf, proposé au téléchargement).'],
  ['  • Titre : hero.subtitle (titre secondaire, affiché au-dessus du titre) et hero.title (titre principal) acceptent des retours à la ligne.'],
  ['    Dans hero.title, le jeton {role} est remplacé par le mot qui tourne, choisi dans hero.roles (mots séparés par des virgules).'],
  ['  • Clés disponibles : site.title, hero.title, hero.subtitle, hero.roles, hero.description, hero.cta, hero.cta.href,'],
  ['    hero.cta.secondary, hero.cta.secondary.href, hero.scroll, skills.eyebrow, skills.title,'],
  ['    experiences.eyebrow, experiences.title, experiences.intro,'],
  ['    carousel.label, carousel.button (libellé de secours du bouton du carrousel), footer.description, footer.copyright.'],
  [''],
  ['Liens — Groupe | Type | Nom | URL'],
  ['  • Type « section » : liens regroupés par Groupe en colonnes du pied de page (ex. Groupe = Sections).'],
  ['  • Type « legal » : liens légaux affichés en bas du pied de page.'],
  ['  • Types « cv », « mail », « linkedin », « github » : entrées de contact de la barre latérale (sous un séparateur), dans l’ordre des lignes.'],
  ['    cv = fichier placé dans public/ (ex. CV_mael.pdf), proposé au téléchargement ; mail = l’adresse elle-même, copiée au clic ;'],
  ['    linkedin / github = URL complète du profil, ouverte dans un nouvel onglet. Nom = libellé affiché.'],
  [''],
  [`Styles disponibles : ${STYLES.join(', ')}`],
  [''],
  [`Logos disponibles : ${LOGO_KEYS.join(', ')}`],
]

/* ------------------------------------------------------------------ */
/* Workbook creation                                                   */
/* ------------------------------------------------------------------ */

function seedWorkbook() {
  const wb = XLSX.utils.book_new()
  const addSheet = (name, rows, widths) => {
    const ws = XLSX.utils.aoa_to_sheet(rows)
    ws['!cols'] = widths.map((wch) => ({ wch }))
    XLSX.utils.book_append_sheet(wb, ws, name)
  }

  addSheet('Compétences', [['Compétence', 'Catégorie', 'Logos'], ...SEED.skills], [28, 16, 24])
  addSheet('Catégories', [['Catégorie', 'Style'], ...SEED.categories], [18, 12])
  addSheet(
    'Expériences',
    [
      [
        'Titre',
        'Organisme',
        'Lieu',
        'Période',
        'Type',
        'Style du type',
        'Description',
        'Tags',
        'Image',
      ],
      ...SEED.experiences,
    ],
    [44, 24, 20, 20, 12, 14, 70, 38, 18],
  )
  addSheet('Carrousel', [CAROUSEL_HEADERS, ...SEED.carousel], CAROUSEL_WIDTHS)
  addSheet('Textes', [['Clé', 'Valeur'], ...SEED.texts], [24, 90])
  addSheet('Liens', [['Groupe', 'Type', 'Nom', 'URL'], ...SEED.links], [14, 10, 28, 16])
  addSheet('Aide', AIDE, [150])

  mkdirSync(path.dirname(WORKBOOK_PATH), { recursive: true })
  XLSX.writeFile(wb, WORKBOOK_PATH)
}

function aideSheet() {
  const ws = XLSX.utils.aoa_to_sheet(AIDE)
  ws['!cols'] = [{ wch: 150 }]
  return ws
}

/**
 * Upgrades an existing workbook in place, without touching values the user
 * already edited:
 * - adds the independent « Carrousel » sheet (seeded once) when it is missing;
 * - appends the seed « Textes » keys that are not in the sheet yet (e.g. the
 *   hero texts added after the workbook was created);
 * - refreshes the help sheet when its text changed.
 * Returns true when the file was rewritten.
 */
export function upgradeWorkbook(workbookPath = WORKBOOK_PATH) {
  const wb = XLSX.readFile(workbookPath)
  let changed = false

  if (!wb.Sheets['Carrousel']) {
    const ws = XLSX.utils.aoa_to_sheet([CAROUSEL_HEADERS, ...SEED.carousel])
    ws['!cols'] = CAROUSEL_WIDTHS.map((wch) => ({ wch }))
    wb.Sheets['Carrousel'] = ws
    const names = wb.SheetNames.filter((name) => name !== 'Carrousel')
    const at = names.indexOf('Textes')
    names.splice(at === -1 ? names.length : at, 0, 'Carrousel')
    wb.SheetNames = names
    changed = true
  }

  const textsSheet = wb.Sheets['Textes']
  if (textsSheet) {
    const rows = XLSX.utils.sheet_to_json(textsSheet, {
      header: 1,
      defval: '',
      blankrows: true,
      raw: false,
    })
    const existingKeys = new Set(rows.slice(1).map((row) => clean(row[0])).filter(Boolean))
    const missing = SEED.texts.filter(([key]) => !existingKeys.has(key))
    if (missing.length > 0) {
      const ws = XLSX.utils.aoa_to_sheet([...rows, ...missing])
      ws['!cols'] = [{ wch: 24 }, { wch: 90 }]
      wb.Sheets['Textes'] = ws
      changed = true
    }
  }

  const aideRows = wb.Sheets['Aide']
    ? XLSX.utils.sheet_to_json(wb.Sheets['Aide'], { header: 1, defval: '', blankrows: true, raw: false })
    : []
  const aideLines = aideRows.map((row) => clean(row[0]))
  const expectedLines = AIDE.map((row) => clean(row[0]))
  if (JSON.stringify(aideLines) !== JSON.stringify(expectedLines)) {
    wb.Sheets['Aide'] = aideSheet()
    if (!wb.SheetNames.includes('Aide')) wb.SheetNames.push('Aide')
    changed = true
  }

  if (!changed) return false
  try {
    XLSX.writeFile(wb, workbookPath)
  } catch (error) {
    // The workbook may be open in Excel / OnlyOffice: skip the upgrade now,
    // the site still builds from the values already in the file and the
    // upgrade will run at the next save once the file is writable again.
    const code = error && typeof error === 'object' ? error.code : undefined
    if (code === 'EBUSY' || code === 'EPERM' || code === 'EACCES') {
      console.warn(
        `[content] classeur ouvert dans une autre application (${code}) : ajout des nouvelles clés reporté`,
      )
      return false
    }
    throw error
  }
  return true
}

/* ------------------------------------------------------------------ */
/* Workbook reading                                                    */
/* ------------------------------------------------------------------ */

function clean(value) {
  return String(value ?? '')
    .replace(/\u00a0/g, ' ')
    .trim()
}

function splitList(value) {
  return clean(value)
    .split(/[,;\n]/)
    .map((part) => part.trim())
    .filter(Boolean)
}

/** Returns the sheet rows as objects keyed by (trimmed) header names. */
function readSheet(wb, name) {
  const ws = wb.Sheets[name]
  if (!ws) {
    throw new Error(`Feuille « ${name} » introuvable dans ${WORKBOOK_PATH}`)
  }
  const grid = XLSX.utils.sheet_to_json(ws, {
    header: 1,
    defval: '',
    blankrows: false,
    raw: false,
  })
  if (grid.length === 0) return []
  const headers = grid[0].map((header) => clean(header))
  return grid
    .slice(1)
    .map((cells) =>
      Object.fromEntries(headers.map((header, index) => [header, cells[index] ?? ''])),
    )
    .filter((row) => Object.values(row).some((value) => clean(value) !== ''))
}

function requireColumns(rows, sheetName, required) {
  if (rows.length === 0) return
  const headers = Object.keys(rows[0])
  const missing = required.filter((column) => !headers.includes(column))
  if (missing.length > 0) {
    throw new Error(
      `Feuille « ${sheetName} » : colonne(s) manquante(s) : ${missing.join(', ')} (attendu : ${required.join(' | ')})`,
    )
  }
}

/** Parses the workbook into the plain data structure consumed by the site. */
export function readContent() {
  const wb = XLSX.readFile(WORKBOOK_PATH)

  // Categories
  const categoryRows = readSheet(wb, 'Catégories')
  requireColumns(categoryRows, 'Catégories', ['Catégorie', 'Style'])
  const categories = []
  for (const row of categoryRows) {
    const name = clean(row['Catégorie'])
    if (!name || categories.some((category) => category.name === name)) continue
    categories.push({ name, style: clean(row['Style']).toLowerCase() || 'slate' })
  }

  // Skills
  const skillRows = readSheet(wb, 'Compétences')
  requireColumns(skillRows, 'Compétences', ['Compétence', 'Catégorie', 'Logos'])
  const skills = []
  for (const row of skillRows) {
    const name = clean(row['Compétence'])
    if (!name) continue
    const category = clean(row['Catégorie'])
    if (category && !categories.some((item) => item.name === category)) {
      categories.push({ name: category, style: 'slate' })
    }
    skills.push({ name, category, marks: splitList(row['Logos']) })
  }

  // Experiences
  const experienceRows = readSheet(wb, 'Expériences')
  requireColumns(experienceRows, 'Expériences', [
    'Titre',
    'Organisme',
    'Lieu',
    'Période',
    'Type',
    'Style du type',
    'Description',
    'Tags',
    'Image',
  ])
  const experiences = []
  for (const row of experienceRows) {
    const role = clean(row['Titre'])
    if (!role) continue
    experiences.push({
      role,
      org: clean(row['Organisme']),
      location: clean(row['Lieu']),
      period: clean(row['Période']),
      type: clean(row['Type']),
      typeStyle: clean(row['Style du type']).toLowerCase() || 'slate',
      description: clean(row['Description']),
      tags: splitList(row['Tags']),
      image: clean(row['Image']),
    })
  }

  // Carousel slides (independent from the experiences sheet)
  const slideRows = readSheet(wb, 'Carrousel')
  requireColumns(slideRows, 'Carrousel', CAROUSEL_HEADERS)
  const carousel = []
  for (const row of slideRows) {
    const title = clean(row['Titre'])
    if (!title) continue
    carousel.push({
      title,
      subtitle: clean(row['Sous-titre']),
      badge: clean(row['Badge']),
      description: clean(row['Description']),
      button: clean(row['Bouton']),
      href: clean(row['Lien']),
      image: clean(row['Image']),
      alt: clean(row['Texte alternatif']),
    })
  }

  // Texts
  const textRows = readSheet(wb, 'Textes')
  requireColumns(textRows, 'Textes', ['Clé', 'Valeur'])
  const texts = {}
  for (const row of textRows) {
    const key = clean(row['Clé'])
    if (!key) continue
    texts[key] = clean(row['Valeur'])
  }

  // Links
  const linkRows = readSheet(wb, 'Liens')
  requireColumns(linkRows, 'Liens', ['Groupe', 'Type', 'Nom', 'URL'])
  const links = []
  for (const row of linkRows) {
    const name = clean(row['Nom'])
    if (!name) continue
    links.push({
      group: clean(row['Groupe']) || 'Sections',
      kind: (clean(row['Type']) || 'section').toLowerCase(),
      name,
      href: clean(row['URL']),
    })
  }

  return { texts, categories, skills, experiences, carousel, links }
}

/* ------------------------------------------------------------------ */
/* Output                                                              */
/* ------------------------------------------------------------------ */

const HEADER = `// AUTO-GENERATED FILE — do not edit by hand.
// Source: content/portfolio.xlsx (run \`pnpm content\` or restart \`pnpm dev\`).
`

export function build() {
  if (!existsSync(WORKBOOK_PATH)) {
    seedWorkbook()
  } else {
    upgradeWorkbook()
  }
  const content = readContent()
  const types = `export type GeneratedLink = {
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
`
  const output = `${HEADER}${types}
export const generatedContent: GeneratedContent = ${JSON.stringify(content, null, 2)}
`
  writeFileSync(OUTPUT_PATH, output, 'utf8')
  return content
}

const isCli = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
if (isCli) {
  try {
    const content = build()
    console.log(
      `[content] ${content.skills.length} compétences, ${content.categories.length} catégories, ${content.experiences.length} expériences, ${content.carousel.length} cartes de carrousel, ${Object.keys(content.texts).length} textes, ${content.links.length} liens → src/data/content.generated.ts`,
    )
  } catch (error) {
    console.error(`[content] ${error instanceof Error ? error.message : String(error)}`)
    process.exitCode = 1
  }
}

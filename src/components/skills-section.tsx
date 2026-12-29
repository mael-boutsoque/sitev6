import { useState } from 'react'

import {
  Item,
  ItemContent,
  ItemGroup,
  ItemHeader,
  ItemMedia,
  ItemTitle,
} from '@/components/ui/item'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { categories, categoryClassName, getText, skills } from '@/data/content'
import type { Mark } from '@/data/marks'
import { cn } from '@/lib/utils'

const ALL = 'Toutes'

const filters = [ALL, ...categories.map((category) => category.name)]

function countByFilter(filter: string) {
  return filter === ALL
    ? skills.length
    : skills.filter((skill) => skill.category === filter).length
}

function CategoryBadge({ category, className }: { category: string; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap',
        categoryClassName(category),
        className,
      )}
    >
      {category}
    </span>
  )
}

/**
 * Logo tile of a skill card: a large header area (like the cover image of a
 * card item) with one mark, or two side by side (e.g. C / C++).
 */
function SkillMark({ marks }: { marks: Mark[] }) {
  return (
    <ItemMedia className="h-32 w-full gap-3 rounded-xl border bg-muted/40">
      {marks.map((Mark, index) => (
        <Mark
          key={index}
          className={marks.length > 1 ? 'size-12' : 'size-16'}
        />
      ))}
    </ItemMedia>
  )
}

export function SkillsSection() {
  const [selected, setSelected] = useState<string>(ALL)

  const visibleSkills =
    selected === ALL
      ? skills
      : skills.filter((skill) => skill.category === selected)

  const status =
    selected === ALL
      ? `${skills.length} compétences · ${categories.length} catégories`
      : `${visibleSkills.length} ${visibleSkills.length > 1 ? 'compétences' : 'compétence'} · catégorie ${selected}`

  return (
    <section id="skills" className="mx-auto w-full max-w-4xl px-6 py-20 sm:py-28">
      <header className="mb-10 max-w-2xl">
        <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
          {getText('skills.eyebrow', 'Compétences')}
        </p>
        <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          {getText('skills.title', 'Compétences')}
        </h2>
      </header>

      <Tabs
        value={selected}
        onValueChange={(value) => setSelected(value as string)}
        className="mb-6 gap-4"
      >
        <TabsList
          variant="line"
          aria-label="Filtrer les compétences par catégorie"
          className="h-auto! w-full flex-wrap justify-start gap-x-1 gap-y-3"
        >
          {filters.map((filter) => (
            <TabsTrigger
              key={filter}
              value={filter}
              className="group/trigger h-9 flex-none px-3"
            >
              {filter}
              <span className="rounded-full bg-muted px-1.5 py-px text-[11px] font-medium text-muted-foreground tabular-nums transition-colors group-data-active/trigger:bg-foreground/10 group-data-active/trigger:text-foreground">
                {countByFilter(filter)}
              </span>
            </TabsTrigger>
          ))}
        </TabsList>

        <ItemGroup
          aria-label="Compétences"
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {visibleSkills.map((skill, index) => (
            <Item
              key={`${skill.name}-${index}`}
              role="listitem"
              variant="outline"
              className="gap-3 rounded-xl bg-card p-3"
            >
              <ItemHeader>
                <SkillMark marks={skill.marks} />
              </ItemHeader>
              <ItemContent className="flex-row items-center justify-between gap-2 px-1 pb-0.5">
                <ItemTitle className="min-w-0 text-base">{skill.name}</ItemTitle>
                <CategoryBadge category={skill.category} className="shrink-0" />
              </ItemContent>
            </Item>
          ))}
        </ItemGroup>
      </Tabs>

      <p className="mt-4 text-xs text-muted-foreground">
        <span role="status" aria-live="polite" className="text-foreground/70">
          {status}
        </span>
      </p>
    </section>
  )
}

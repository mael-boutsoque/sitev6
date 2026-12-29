import type { ComponentType } from 'react'
import {
  Binary,
  Boxes,
  BrainCircuit,
  CircuitBoard,
  Cpu,
  Database,
  Factory,
  Hammer,
  Layers,
  Microchip,
  PenTool,
  Sigma,
  Sparkles,
  SquareFunction,
  Table2,
  Timer,
} from 'lucide-react'

import { ArduinoLogo } from '@/components/logos/arduino'
import { CLogo } from '@/components/logos/c'
import { CppLogo } from '@/components/logos/cpp'
import { EclipseLogo } from '@/components/logos/eclipse'
import { GitLogo } from '@/components/logos/git'
import { GithubActionsLogo } from '@/components/logos/github-actions'
import { JavaLogo } from '@/components/logos/java'
import { JsonLogo } from '@/components/logos/json'
import { MicrosoftLogo } from '@/components/logos/microsoft'
import { PythonLogo } from '@/components/logos/python'
import { VscodeLogo } from '@/components/logos/vscode'

export type Mark = ComponentType<{ className?: string }>

/**
 * Logo keys usable in the workbook (sheet « Compétences », column « Logos »).
 * Keys are the file names of the @logoforge components or the Lucide icon names.
 */
const marks: Record<string, Mark> = {
  arduino: ArduinoLogo,
  c: CLogo,
  cpp: CppLogo,
  eclipse: EclipseLogo,
  git: GitLogo,
  'github-actions': GithubActionsLogo,
  java: JavaLogo,
  json: JsonLogo,
  microsoft: MicrosoftLogo,
  python: PythonLogo,
  vscode: VscodeLogo,
  binary: Binary,
  boxes: Boxes,
  'brain-circuit': BrainCircuit,
  'circuit-board': CircuitBoard,
  cpu: Cpu,
  database: Database,
  factory: Factory,
  hammer: Hammer,
  layers: Layers,
  microchip: Microchip,
  'pen-tool': PenTool,
  sigma: Sigma,
  'square-function': SquareFunction,
  'table-2': Table2,
  timer: Timer,
}

/** Turns workbook logo keys into components; unknown keys are skipped. */
export function resolveMarks(keys: string[]): Mark[] {
  const resolved = keys
    .map((key) => marks[key.trim().toLowerCase()])
    .filter((mark): mark is Mark => Boolean(mark))
  return resolved.length > 0 ? resolved : [Sparkles]
}

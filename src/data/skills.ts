import { marketplace, projects, sistemaPos } from './projects'
import type { TechId } from './tech'

/** Niveles orientativos de dominio de una tecnología. */
export type SkillLevel = 'Básico' | 'Intermedio' | 'Avanzado'

export type Skill = {
  tech: TechId
  level: SkillLevel
  /** Dónde la he usado, si no aparece en la lista de proyectos. */
  usedIn?: string[]
}

export type SkillGroup = { id: string; title: string; skills: Skill[] }

const HERE = 'este portafolio'

/** Tecnologías agrupadas por categoría. */
export const skillGroups: SkillGroup[] = [
  {
    id: 'backend',
    title: 'Backend y datos',
    skills: [
      { tech: 'node', level: 'Intermedio' },
      { tech: 'express', level: 'Intermedio' },
      { tech: 'mysql', level: 'Intermedio' },
      { tech: 'knex', level: 'Intermedio', usedIn: ['Práctica fullstack'] },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    skills: [
      { tech: 'html', level: 'Avanzado', usedIn: ['Todos los proyectos web'] },
      { tech: 'css', level: 'Avanzado', usedIn: ['Todos los proyectos web'] },
      { tech: 'javascript', level: 'Intermedio' },
      { tech: 'react', level: 'Intermedio', usedIn: [HERE] },
      { tech: 'vite', level: 'Intermedio', usedIn: [HERE] },
      { tech: 'ejs', level: 'Intermedio' },
    ],
  },
  {
    id: 'herramientas',
    title: 'Escritorio y herramientas',
    skills: [
      { tech: 'python', level: 'Intermedio' },
      { tech: 'flet', level: 'Intermedio' },
      { tech: 'git', level: 'Intermedio', usedIn: ['Todos los proyectos'] },
      { tech: 'github', level: 'Intermedio', usedIn: ['Todos los proyectos'] },
    ],
  },
  {
    id: 'aprendiendo',
    title: 'Aprendiendo ahora',
    skills: [
      { tech: 'typescript', level: 'Básico', usedIn: [HERE] },
      { tech: 'reactRouter', level: 'Básico', usedIn: [HERE] },
      { tech: 'atomic', level: 'Básico', usedIn: [HERE] },
      { tech: 'jwt', level: 'Básico', usedIn: ['En práctica'] },
      { tech: 'bcrypt', level: 'Básico', usedIn: ['En práctica'] },
    ],
  },
]

/**
 * Proyectos donde se usó una tecnología. Sale de `projects.ts`, así que al
 * agregar un proyecto esta sección se actualiza sola.
 */
export function usedIn({ tech, usedIn: extra = [] }: Skill): string {
  const names = extra[0]?.startsWith('Todos')
    ? []
    : [marketplace, sistemaPos, ...projects]
        .filter((project) => project.tech.includes(tech))
        .map((project) => project.title)
  const text = [...names, ...extra].join(', ')
  return text.charAt(0).toUpperCase() + text.slice(1)
}

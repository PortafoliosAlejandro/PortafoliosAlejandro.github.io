import type { TechId } from './tech'

/** Niveles orientativos de dominio de una tecnología. */
export type SkillLevel = 'Básico' | 'Intermedio' | 'Avanzado'

export type Skill = { tech: TechId; level: SkillLevel }

export type SkillGroup = { id: string; title: string; skills: Skill[] }

/** Tecnologías agrupadas por categoría. */
export const skillGroups: SkillGroup[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    skills: [
      { tech: 'html', level: 'Avanzado' },
      { tech: 'css', level: 'Avanzado' },
      { tech: 'javascript', level: 'Intermedio' },
      { tech: 'react', level: 'Intermedio' },
      { tech: 'vite', level: 'Intermedio' },
      { tech: 'ejs', level: 'Intermedio' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend y datos',
    skills: [
      { tech: 'node', level: 'Intermedio' },
      { tech: 'express', level: 'Intermedio' },
      { tech: 'mysql', level: 'Intermedio' },
      { tech: 'knex', level: 'Intermedio' },
    ],
  },
  {
    id: 'herramientas',
    title: 'Escritorio y herramientas',
    skills: [
      { tech: 'python', level: 'Intermedio' },
      { tech: 'flet', level: 'Intermedio' },
      { tech: 'git', level: 'Intermedio' },
      { tech: 'github', level: 'Intermedio' },
    ],
  },
  {
    id: 'aprendiendo',
    title: 'Aprendiendo ahora',
    skills: [
      { tech: 'typescript', level: 'Básico' },
      { tech: 'jwt', level: 'Básico' },
      { tech: 'bcrypt', level: 'Básico' },
      { tech: 'reactRouter', level: 'Básico' },
      { tech: 'atomic', level: 'Básico' },
    ],
  },
]

/** Número de segmentos encendidos (de 3) para cada nivel. */
export const levelSteps: Record<SkillLevel, number> = {
  Básico: 1,
  Intermedio: 2,
  Avanzado: 3,
}

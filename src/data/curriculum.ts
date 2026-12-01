import { UNITS_1_TO_5 } from './units1to5';
import { UNITS_6_TO_10 } from './units6to10';
import { CODING_PROJECTS } from './projects';
import type { CodingProject, Unit } from '../types/game';

export const ALL_UNITS: Unit[] = [...UNITS_1_TO_5, ...UNITS_6_TO_10];
export const ALL_PROJECTS: CodingProject[] = CODING_PROJECTS;

export function getProjectById(id: string): CodingProject | undefined {
  return ALL_PROJECTS.find((p) => p.id === id);
}

export function getTotalLessonsCount(): number {
  return ALL_UNITS.reduce((acc, u) => acc + u.lessons.length, 0);
}

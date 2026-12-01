import { UNITS_1_TO_5 } from './units1to5';
import { UNITS_6_TO_10 } from './units6to10';
import { CODING_PROJECTS } from './projects';
import { EXTRA_LESSONS_BY_UNIT, EXTRA_QUESTIONS_BY_LESSON } from './extraLessons';
import { EXTRA_LESSONS_2 } from './extraLessons2';
import { EXTRA_PROJECTS_TA, EXTRA_UNITS_TA } from './extraUnitsTA';
import type { CodingProject, Unit } from '../types/game';

const BASE_UNITS: Unit[] = [...UNITS_1_TO_5, ...UNITS_6_TO_10, ...EXTRA_UNITS_TA];

export const ALL_UNITS: Unit[] = BASE_UNITS.map((unit) => {
  const mergedLessons = [
    ...unit.lessons.map((lesson) => ({
      ...lesson,
      questions: [
        ...lesson.questions,
        ...(EXTRA_QUESTIONS_BY_LESSON[lesson.id] || []),
      ],
    })),
    ...(EXTRA_LESSONS_BY_UNIT[unit.id] || []),
    ...(EXTRA_LESSONS_2[unit.id] || []),
  ];

  return {
    ...unit,
    lessons: mergedLessons,
  };
});

export const ALL_PROJECTS: CodingProject[] = [...CODING_PROJECTS, ...EXTRA_PROJECTS_TA];

export function getProjectById(id: string): CodingProject | undefined {
  return ALL_PROJECTS.find((p) => p.id === id);
}

export function getTotalLessonsCount(): number {
  return ALL_UNITS.reduce((acc, u) => acc + u.lessons.length, 0);
}

export type QuestionType = 'multiple-choice' | 'code-order' | 'fill-blank' | 'bug-hunt';

export interface QuizQuestion {
  id: string;
  type: QuestionType;
  prompt: string;
  codeSnippet?: string;
  /** For multiple-choice and bug-hunt */
  options?: string[];
  correctIndex?: number;
  /** For code-order: tokens in correct order */
  tokens?: string[];
  distractorTokens?: string[];
  /** For fill-blank: code template with ___ placeholder */
  blankTemplate?: string;
  blankAnswer?: string;
  blankChoices?: string[];
  /** Explanation shown after answering */
  explanation: string;
  docsRef: string;
}

export interface Lesson {
  id: string;
  title: string;
  subtitle: string;
  xpReward: number;
  questions: QuizQuestion[];
}

export interface ProjectTestCase {
  id: string;
  description: string;
  /** Checked against simulated runtime result or AST/code patterns */
  checkType: 'output-contains' | 'status-code' | 'db-count' | 'code-pattern' | 'response-json';
  expected: string | number;
  tableName?: string;
  jsonKey?: string;
}

export interface CodingProject {
  id: string;
  unitId: string;
  title: string;
  difficulty: 'Pemula' | 'Menengah' | 'Mahir' | 'Tugas Akhir';
  description: string;
  scenario: string;
  xpReward: number;
  starterCode: string;
  solutionCode: string;
  hints: string[];
  docsTopics: string[];
  /** Simulated HTTP request to test against user's code (if applicable) */
  simulatedRequest?: {
    method: 'GET' | 'POST' | 'PUT' | 'DELETE';
    path: string;
    body?: Record<string, unknown>;
  };
  tests: ProjectTestCase[];
}

export interface GuidebookSection {
  heading: string;
  body: string;
  code?: string;
  tip?: string;
}

export interface Unit {
  id: string;
  number: number;
  title: string;
  description: string;
  color: string;
  shadowColor: string;
  iconName: string;
  docsChapters: string[];
  guidebook: GuidebookSection[];
  lessons: Lesson[];
  projectId: string;
}

export interface UserProgress {
  xp: number;
  streak: number;
  lastActiveDate: string;
  hearts: number;
  maxHearts: number;
  dailyXp: number;
  dailyGoal: number;
  completedLessons: string[];
  completedProjects: string[];
  savedProjectCode: Record<string, string>;
  collectedStickers?: Record<string, number>;
  darkMode: boolean;
}

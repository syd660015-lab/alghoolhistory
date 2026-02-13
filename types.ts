
export interface Lesson {
  id: string;
  title: string;
  content: string;
  unit: string;
}

export interface Ruler {
  id: string;
  name: string;
  dynasty: string;
  period: string;
  achievements: string[];
}

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export enum AppSection {
  HOME = 'home',
  GEOGRAPHY = 'geography',
  HISTORY = 'history',
  QUIZ = 'quiz',
  GAMES = 'games'
}

export interface GameState {
  score: number;
  currentLevel: number;
}

export type UnitType = 'population' | 'economics' | 'independent' | 'modern' | 'asiaEuropeEconomy' | null;

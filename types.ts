
export enum Difficulty {
  Beginner = 'Débutant',
  Intermediate = 'Intermédiaire',
  Advanced = 'Avancé'
}

export enum Goal {
  LoseWeight = 'Perdre du poids',
  GainMuscle = 'Prendre du muscle',
  Tone = 'S\'affiner',
  Endurance = 'Gagner en endurance',
  General = 'Renforcement général'
}

export enum Category {
  FullBody = 'Full body',
  UpperBody = 'Haut du corps',
  LowerBody = 'Bas du corps',
  Abs = 'Abdos & gainage',
  Cardio = 'Cardio maison'
}

export interface Exercise {
  id: string;
  name: string;
  muscleGroup: string;
  instructions: string[];
  postureTips: string;
  commonMistakes: string;
  duration: number; // in seconds or reps
  isReps: boolean;
  difficulty: Difficulty;
  category: Category;
  caloriesPerMin: number;
}

export interface Workout {
  id: string;
  title: string;
  description: string;
  difficulty: Difficulty;
  category: Category;
  exercises: string[]; // Exercise IDs
  estimatedDuration: number; // minutes
}

export interface UserProfile {
  name: string;
  gender: 'M' | 'F' | 'O';
  age: number;
  weight: number;
  fitnessLevel: Difficulty;
  goal: Goal;
  completedWorkouts: string[];
  streak: number;
}

export interface ProgramDay {
  day: number;
  workoutId: string | 'REST';
}

export interface Program {
  id: string;
  title: string;
  durationDays: 7 | 14 | 30;
  days: ProgramDay[];
}

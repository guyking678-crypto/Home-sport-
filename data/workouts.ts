
import { Workout, Difficulty, Category } from '../types';

export const WORKOUTS: Workout[] = [
  {
    id: 'full_body_start',
    title: 'Découverte Full Body',
    description: 'Une séance complète pour réveiller tous les muscles du corps.',
    difficulty: Difficulty.Beginner,
    category: Category.FullBody,
    exercises: ['jumping_jacks', 'squats', 'pushups', 'plank', 'glute_bridge', 'butt_kicks'],
    estimatedDuration: 15
  },
  {
    id: 'abs_cardio_burn',
    title: 'Brûle-graisse & Abdos',
    description: 'Session intense pour le cœur et la sangle abdominale.',
    difficulty: Difficulty.Intermediate,
    category: Category.Cardio,
    exercises: ['high_knees', 'mountain_climbers', 'bicycle_crunch', 'plank_jacks', 'leg_raises', 'burpees'],
    estimatedDuration: 20
  },
  {
    id: 'upper_body_strength',
    title: 'Force Haut du Corps',
    description: 'Focus sur les bras, les pectoraux et le dos.',
    difficulty: Difficulty.Intermediate,
    category: Category.UpperBody,
    exercises: ['pushups', 'triceps_pushups', 'dips', 'superman', 'diamond_pushups', 'shadow_boxing'],
    estimatedDuration: 18
  },
  {
    id: 'lower_body_tone',
    title: 'Jambes & Fessiers Toniques',
    description: 'Pour des jambes galbées et des fessiers en acier.',
    difficulty: Difficulty.Beginner,
    category: Category.LowerBody,
    exercises: ['squats', 'lunges', 'glute_bridge', 'wall_sit', 'squat_jump', 'reverse_lunges'],
    estimatedDuration: 15
  }
];

export const PROGRAM_7_DAYS = {
  id: 'starter_7',
  title: 'Programme Starter 7 Jours',
  durationDays: 7,
  days: [
    { day: 1, workoutId: 'full_body_start' },
    { day: 2, workoutId: 'abs_cardio_burn' },
    { day: 3, workoutId: 'REST' },
    { day: 4, workoutId: 'lower_body_tone' },
    { day: 5, workoutId: 'upper_body_strength' },
    { day: 6, workoutId: 'abs_cardio_burn' },
    { day: 7, workoutId: 'REST' },
  ]
};

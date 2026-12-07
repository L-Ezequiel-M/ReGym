export type RecordSource = 'demo' | 'user';

export type Exercise = {
  id: string;
  name: string;
  source: RecordSource;
  deletedAt?: string;
};

export type TrainingCategory = {
  id: string;
  name: string;
  exerciseIds: string[];
  source: RecordSource;
  deletedAt?: string;
  notes?: string;
  exerciseGoals?: Record<string, ExerciseGoal>;
};

export type ExerciseGoal = {
  sets: string;
  reps: string;
  notes: string;
};

export type TrainingSet = {
  id: string;
  reps: number | null;
  weight: number | null;
};

export type SessionExercise = {
  id: string;
  exerciseId: string;
  name: string;
  sets: TrainingSet[];
  routineGoal?: ExerciseGoal;
};

export type WorkoutSession = {
  id: string;
  date: string;
  categoryId: string | null;
  categoryName: string;
  startedAt: string;
  updatedAt: string;
  source: RecordSource;
  exercises: SessionExercise[];
};

export type ActiveWorkout = WorkoutSession;
export type HistoryEntry = WorkoutSession;

export type BodyMetric = {
  id: string;
  date: string;
  weight: number;
  bodyFat: number | null;
  source: RecordSource;
};

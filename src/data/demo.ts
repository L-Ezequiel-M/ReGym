import type { BodyMetric, Exercise, HistoryEntry, TrainingCategory } from '@/types';

export const demoExercises: Exercise[] = [
  { id: 'bench', name: 'Press en banco plano', source: 'demo' },
  { id: 'crossover', name: 'Crossover', source: 'demo' },
  { id: 'push-up', name: 'Flexiones', source: 'demo' },
  { id: 'lat-pulldown', name: 'Jalón al pecho', source: 'demo' },
  { id: 'cable-row', name: 'Remo en polea', source: 'demo' },
  { id: 'goblet-squat', name: 'Sentadilla goblet', source: 'demo' },
  { id: 'db-press', name: 'Press con mancuernas', source: 'demo' },
  { id: 'deadlift', name: 'Peso muerto', source: 'demo' },
  { id: 'lateral-raise', name: 'Elevaciones laterales', source: 'demo' },
];

export const demoCategories: TrainingCategory[] = [
  { id: 'chest', name: 'Pecho', exerciseIds: ['bench', 'crossover', 'push-up'], source: 'demo' },
  { id: 'back', name: 'Espalda', exerciseIds: ['lat-pulldown', 'cable-row', 'deadlift'], source: 'demo' },
  { id: 'full-body', name: 'Cuerpo completo', exerciseIds: ['goblet-squat', 'db-press', 'cable-row'], source: 'demo' },
];

function demoSession(
  id: string,
  date: string,
  categoryId: string,
  categoryName: string,
  exercises: HistoryEntry['exercises'],
): HistoryEntry {
  const timestamp = date + 'T18:00:00.000Z';
  return {
    id,
    date,
    categoryId,
    categoryName,
    startedAt: timestamp,
    updatedAt: timestamp,
    source: 'demo',
    exercises: exercises ?? [],
  };
}

export const demoHistory: HistoryEntry[] = [
  demoSession('demo-back-1', '2026-11-30', 'back', 'Espalda', [
    { id: 'demo-lat-1', exerciseId: 'lat-pulldown', name: 'Jalón al pecho', sets: [{ id: 'demo-ls1', reps: 10, weight: 45 }, { id: 'demo-ls2', reps: 9, weight: 50 }] },
    { id: 'demo-row-1', exerciseId: 'cable-row', name: 'Remo en polea', sets: [{ id: 'demo-rs1', reps: 12, weight: 40 }] },
  ]),
  demoSession('demo-chest-2', '2026-11-28', 'chest', 'Pecho', [
    { id: 'demo-bench-2', exerciseId: 'bench', name: 'Press en banco plano', sets: [{ id: 'demo-bs3', reps: 10, weight: 50 }, { id: 'demo-bs4', reps: 9, weight: 55 }, { id: 'demo-bs5', reps: 8, weight: 55 }] },
    { id: 'demo-cross-2', exerciseId: 'crossover', name: 'Crossover', sets: [{ id: 'demo-cs1', reps: 12, weight: 20 }] },
  ]),
  demoSession('demo-full-1', '2026-11-25', 'full-body', 'Cuerpo completo', [
    { id: 'demo-squat-1', exerciseId: 'goblet-squat', name: 'Sentadilla goblet', sets: [{ id: 'demo-gs1', reps: 10, weight: 22.5 }] },
  ]),
  demoSession('demo-chest-1', '2026-11-21', 'chest', 'Pecho', [
    { id: 'demo-bench-1', exerciseId: 'bench', name: 'Press en banco plano', sets: [{ id: 'demo-bs1', reps: 10, weight: 50 }, { id: 'demo-bs2', reps: 8, weight: 52.5 }] },
  ]),
];

export const demoMetrics: BodyMetric[] = [
  { id: 'metric-1', date: '2026-11-04', weight: 76.8, bodyFat: 18.6, source: 'demo' },
  { id: 'metric-2', date: '2026-11-11', weight: 76.2, bodyFat: 18.3, source: 'demo' },
  { id: 'metric-3', date: '2026-11-18', weight: 75.9, bodyFat: 18.1, source: 'demo' },
  { id: 'metric-4', date: '2026-11-25', weight: 75.6, bodyFat: 17.9, source: 'demo' },
];

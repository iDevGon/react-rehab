import { render } from '@testing-library/react';
import type { ReactElement } from 'react';
import { ExerciseLocale } from '../missions/exerciseLocale';

export function renderKorean(exercise: ReactElement) {
  return render(
    <ExerciseLocale.Provider value='ko'>{exercise}</ExerciseLocale.Provider>
  );
}

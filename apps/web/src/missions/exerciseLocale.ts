import type { Locale } from '@react-rehab/missions';
import { createContext, useContext } from 'react';

// Standalone English mission tests keep their original labels.
export const ExerciseLocale = createContext<Locale>('en');

export function useExerciseText() {
  const locale = useContext(ExerciseLocale);
  return (english: string, korean: string) =>
    locale === 'ko' ? korean : english;
}

import { getMissionBundle, type Locale } from "@react-rehab/missions";
import AnimationFrameExercise from "./animation-frame/Exercise";
import ApiErrorHandlingExercise from "./api-error-handling/Exercise";
import ConcurrentRenderingExercise from "./concurrent-rendering/Exercise";
import CrudBoardExercise from "./crud-board/Exercise";
import DebouncedSearchExercise from "./debounced-search/Exercise";
import DerivedStateExercise from "./derived-state/Exercise";
import FilterableListExercise from "./filterable-list/Exercise";
import PerformancePassExercise from "./performance-pass/Exercise";
import ThrottledScrollExercise from "./throttled-scroll/Exercise";
import type { Mission } from "./types";
import ValidatedModalFormExercise from "./validated-modal-form/Exercise";

const exerciseByMissionId: Record<string, Mission["Exercise"]> = {
  "filterable-list": FilterableListExercise,
  "validated-modal-form": ValidatedModalFormExercise,
  "derived-state": DerivedStateExercise,
  "api-error-handling": ApiErrorHandlingExercise,
  "crud-board": CrudBoardExercise,
  "debounced-search": DebouncedSearchExercise,
  "throttled-scroll": ThrottledScrollExercise,
  "animation-frame": AnimationFrameExercise,
  "concurrent-rendering": ConcurrentRenderingExercise,
  "performance-pass": PerformancePassExercise
};

export function getMissions(locale: Locale): Mission[] {
  return getMissionBundle(locale).missions.map((mission) => ({
    ...mission,
    Exercise: exerciseByMissionId[mission.id]
  }));
}

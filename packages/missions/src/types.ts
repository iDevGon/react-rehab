export type Locale = "en" | "ko";

export type MissionContent = {
  id: string;
  title: string;
  summary: string;
  targetFile: string;
  requirements: string[];
  uiLabels: string[];
  testCommand: string;
  verification: string[];
};

export type AppCopy = {
  appEyebrow: string;
  appTitle: string;
  appSummary: string;
  navLabel: string;
  currentMission: string;
  completed: string;
  markCompleted: string;
  undoCompleted: string;
  progressCompleted: string;
  requirements: string;
  manualVerification: string;
  uiLabels: string;
  uiLabelsDescription: string;
  referenceTitle: string;
  referenceDescription: string;
  testCommand: string;
  copyCommand: string;
  commandCopied: string;
  copyFailed: string;
  targetFile: string;
  missionWorkspace: string;
  missionDetails: string;
  livePreview: string;
  exerciseSurface: string;
  languageLabel: string;
  english: string;
  korean: string;
  noMissions: string;
};

export type MissionLocaleBundle = {
  app: AppCopy;
  missions: MissionContent[];
};

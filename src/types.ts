export interface HistoryEntry {
  id: string;
  timestamp: number;
  delta: number;
  newScore: number;
  note?: string;
}

export interface Counter {
  id: string;
  name: string;
  count: number;
  step: number;
  targetGoal: number | null;
  color: string;
  history: HistoryEntry[];
  createdAt: number;
}

export interface Settings {
  soundEnabled: boolean;
  vibrationEnabled: boolean;
  confirmReset: boolean;
  darkMode: boolean;
  autoSave: boolean;
}

export interface FloatingText {
  id: string;
  text: string;
  x: number;
  y: number;
}

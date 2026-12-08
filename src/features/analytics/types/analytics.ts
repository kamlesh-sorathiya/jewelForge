export type AnalyticsRange = 7 | 14 | 30;

export interface ProductionDay {
  date: string;
  actualUnits: number;
  targetUnits: number;
  downtimeMinutes: number;
  oee: number;
}

export interface ProductionLineSummary {
  line: string;
  actualUnits: number;
  targetUnits: number;
  downtimeMinutes: number;
}

export interface ProductionSummary {
  actualUnits: number;
  targetUnits: number;
  targetAttainment: number;
  downtimeHours: number;
  averageOee: number;
}

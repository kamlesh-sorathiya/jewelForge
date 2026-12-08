import type { AnalyticsRange, ProductionDay, ProductionLineSummary, ProductionSummary } from '../types/analytics';

// Fixed reference window keeps the exercise reproducible; values are illustrative, not live telemetry.
const productionHistory: ProductionDay[] = Array.from({ length: 30 }, (_, index) => {
  const day = new Date(Date.UTC(2026, 10, 9 + index));
  const date = day.toISOString().slice(0, 10);
  const variation = Math.round(Math.sin(index * 1.17) * 115 + Math.cos(index * 0.43) * 65);
  const targetUnits = 2400 + (index % 5) * 35;
  const actualUnits = Math.max(1700, targetUnits + variation - (index % 9 === 4 ? 260 : 0));
  const downtimeMinutes = Math.max(18, Math.round(54 + Math.cos(index * 0.81) * 27 + (index % 8 === 3 ? 72 : 0)));
  const oee = Math.min(96, Math.max(62, Math.round(78 + Math.sin(index * 0.62) * 8 - downtimeMinutes / 35)));

  return { date, actualUnits, targetUnits, downtimeMinutes, oee };
});

const lineSummaries: ProductionLineSummary[] = [
  { line: 'Line A', actualUnits: 18420, targetUnits: 19000, downtimeMinutes: 286 },
  { line: 'Line B', actualUnits: 16180, targetUnits: 17200, downtimeMinutes: 412 },
  { line: 'Line C', actualUnits: 14760, targetUnits: 15000, downtimeMinutes: 198 },
];

export function getProductionHistory(range: AnalyticsRange): ProductionDay[] {
  return productionHistory.slice(-range);
}

export function summarizeProduction(days: ProductionDay[]): ProductionSummary {
  const actualUnits = days.reduce((total, day) => total + day.actualUnits, 0);
  const targetUnits = days.reduce((total, day) => total + day.targetUnits, 0);
  const downtimeMinutes = days.reduce((total, day) => total + day.downtimeMinutes, 0);
  const averageOee = days.length
    ? Math.round(days.reduce((total, day) => total + day.oee, 0) / days.length)
    : 0;

  return {
    actualUnits,
    targetUnits,
    targetAttainment: targetUnits ? Math.round((actualUnits / targetUnits) * 1000) / 10 : 0,
    downtimeHours: Math.round((downtimeMinutes / 60) * 10) / 10,
    averageOee,
  };
}

export function getProductionLineSummaries(): ProductionLineSummary[] {
  return lineSummaries.map((line) => ({ ...line }));
}

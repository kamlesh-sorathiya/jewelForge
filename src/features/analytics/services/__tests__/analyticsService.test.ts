import { describe, expect, it } from 'vitest';
import { getProductionHistory, getProductionLineSummaries, summarizeProduction } from '../analyticsService';

describe('analyticsService', () => {
  it('returns the requested production window', () => {
    expect(getProductionHistory(7)).toHaveLength(7);
    expect(getProductionHistory(14)).toHaveLength(14);
    expect(getProductionHistory(30)).toHaveLength(30);
  });

  it('calculates production totals and weighted target attainment', () => {
    const summary = summarizeProduction([
      { date: '2026-12-01', actualUnits: 900, targetUnits: 1000, downtimeMinutes: 30, oee: 80 },
      { date: '2026-12-02', actualUnits: 1100, targetUnits: 1000, downtimeMinutes: 90, oee: 90 },
    ]);

    expect(summary).toEqual({
      actualUnits: 2000,
      targetUnits: 2000,
      targetAttainment: 100,
      downtimeHours: 2,
      averageOee: 85,
    });
  });

  it('returns no production line entries as mutable state', () => {
    const first = getProductionLineSummaries();
    const second = getProductionLineSummaries();
    expect(first).not.toBe(second);
    expect(first).toHaveLength(3);
  });
});

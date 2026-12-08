import { afterEach, describe, expect, it, vi } from 'vitest';
import { getEquipment, updateEquipmentStatus } from '../equipmentService';

describe('equipmentService', () => {
  afterEach(() => vi.useRealTimers());

  it('returns equipment from the simulated API', async () => {
    vi.useFakeTimers();
    const request = getEquipment();
    await vi.advanceTimersByTimeAsync(450);
    const result = await request;

    expect(result).toHaveLength(5);
    expect(result[0]).toMatchObject({ id: 'MCH-001', name: 'CNC cutting Machine' });
  });

  it('updates equipment status and appends an activity event', async () => {
    vi.useFakeTimers();
    const request = updateEquipmentStatus('MCH-002', 'Operational');
    await vi.advanceTimersByTimeAsync(450);
    const updated = await request;

    expect(updated.status).toBe('Operational');
    expect(updated.recentEvents[0].title).toBe('Status changed to Operational');
  });

  it('rejects updates for an unknown equipment identifier', async () => {
    vi.useFakeTimers();
    const request = updateEquipmentStatus('MCH-999', 'Operational');
    const assertion = expect(request).rejects.toThrow('Equipment MCH-999 could not be found.');
    await vi.advanceTimersByTimeAsync(450);
    await assertion;
  });
});

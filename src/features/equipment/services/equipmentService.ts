import { equipment as mockEquipment } from '../../../mocks/equipment';
import type { Equipment, EquipmentStatus } from '../types/equipment';

// Simulates a network request without requiring a backend.
const SIMULATED_LATENCY_MS = 450;
const wait = () => new Promise<void>((resolve) => window.setTimeout(resolve, SIMULATED_LATENCY_MS));
let equipmentStore: Equipment[] = mockEquipment.map((item) => ({ ...item, recentEvents: [...item.recentEvents] }));

// Dev-server middleware writes the change back into src/mocks/equipment.ts.
// Outside `vite dev` (preview/build) the endpoint does not exist and this is a no-op.
async function persistToMockFile(item: Equipment): Promise<void> {
  try {
    const response = await fetch('/api/mocks/equipment', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(item),
    });
    if (!response.ok) console.warn('Mock equipment file was not updated.', response.status);
  } catch {
    // Endpoint unavailable (e.g. production build); in-memory state still applies.
  }
}

export async function getEquipment(): Promise<Equipment[]> {
  await wait();
  return equipmentStore.map((item) => ({ ...item, recentEvents: [...item.recentEvents] }));
}

export async function updateEquipmentStatus(id: string, status: EquipmentStatus): Promise<Equipment> {
  await wait();
  const existing = equipmentStore.find((item) => item.id === id);
  if (!existing) throw new Error(`Equipment ${id} could not be found.`);

  const updated: Equipment = {
    ...existing,
    status,
    utilization: status === 'Operational' ? Math.max(existing.utilization, 70) : status === 'Maintenance' || status === 'Free' ? 0 : existing.utilization,
    recentEvents: [
      {
        date: new Date().toISOString().slice(0, 16).replace('T', ' '),
        title: `Status changed to ${status}`,
        description: 'Status updated by a plant supervisor in the operations workspace.',
        severity: status === 'Critical' || status === 'Error' ? 'error' : status === 'Operational' ? 'success' : 'info',
      },
      ...existing.recentEvents,
    ],
  };
  equipmentStore = equipmentStore.map((item) => item.id === id ? updated : item);
  void persistToMockFile(updated);
  return updated;
}

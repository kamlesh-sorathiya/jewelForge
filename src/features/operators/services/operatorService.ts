import { equipment as mockEquipment } from '../../../mocks/equipment';
import { mockOperators } from '../../../mocks/operators';
import { getEquipment, updateEquipmentStatus } from '../../equipment/services/equipmentService';
import type { Operator } from '../types/operator';

const SIMULATED_LATENCY_MS = 180;
const wait = () => new Promise<void>((resolve) => window.setTimeout(resolve, SIMULATED_LATENCY_MS));
let operators: Operator[] = mockOperators.map((operator) => ({ ...operator }));
const clone = (operator: Operator): Operator => ({ ...operator });

// Dev-server middleware writes the change back into src/mocks/operators.ts.
// Outside `vite dev` (preview/build) the endpoint does not exist and this is a no-op.
async function persistToMockFile(item: Operator): Promise<void> {
  try {
    const response = await fetch('/api/mocks/operators', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(item),
    });
    if (!response.ok) console.warn('Mock operators file was not updated.', response.status);
  } catch {
    // Endpoint unavailable (e.g. production build); in-memory state still applies.
  }
}

export async function getOperators(): Promise<Operator[]> {
  await wait();
  return operators.map(clone);
}

export async function assignOperator(id: string, equipmentId: string): Promise<Operator> {
  await wait();
  const existing = operators.find((operator) => operator.id === id);
  if (!existing) throw new Error(`Operator ${id} could not be found.`);
  const asset = mockEquipment.find((item) => item.id === equipmentId);
  if (!asset) throw new Error(`Equipment ${equipmentId} could not be found.`);

  const previousEquipmentId = existing.equipmentId;
  const updated: Operator = {
    ...existing,
    equipmentId: asset.id,
    equipmentName: asset.name,
    line: asset.line,
  };
  operators = operators.map((operator) => operator.id === id ? updated : operator);

  const liveEquipment = await getEquipment();

  // A machine that lost its last operator goes back to Free so another operator can take it.
  if (previousEquipmentId !== equipmentId) {
    const hasRemainingOperator = operators.some((operator) => operator.equipmentId === previousEquipmentId);
    const previous = liveEquipment.find((item) => item.id === previousEquipmentId);
    if (!hasRemainingOperator && previous?.status === 'Operational') {
      await updateEquipmentStatus(previousEquipmentId, 'Free');
    }
  }

  // Assigning an operator to a free machine takes it back into operation.
  const current = liveEquipment.find((item) => item.id === equipmentId);
  if (current?.status === 'Free') await updateEquipmentStatus(equipmentId, 'Operational');

  void persistToMockFile(updated);
  return clone(updated);
}

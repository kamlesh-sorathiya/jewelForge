import { useCallback, useEffect, useState } from 'react';
import { getEquipment, updateEquipmentStatus } from '../services/equipmentService';
import type { Equipment, EquipmentStatus } from '../types/equipment';

export function useEquipment() {
  const [items, setItems] = useState<Equipment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      setItems(await getEquipment());
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Unable to load equipment.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  const changeStatus = useCallback(async (id: string, status: EquipmentStatus) => {
    setIsUpdating(true);
    setError(null);
    try {
      const updated = await updateEquipmentStatus(id, status);
      setItems((current) => current.map((item) => item.id === id ? updated : item));
      return updated;
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Unable to update equipment status.');
      return null;
    } finally {
      setIsUpdating(false);
    }
  }, []);

  return { items, isLoading, isUpdating, error, reload: load, changeStatus };
}

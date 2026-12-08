import { useCallback, useEffect, useState } from 'react';
import { assignOperator, getOperators } from '../services/operatorService';
import type { Operator } from '../types/operator';

export function useOperators() {
  const [items, setItems] = useState<Operator[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      setItems(await getOperators());
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Unable to load operators.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => { void reload(); }, [reload]);

  const assign = useCallback(async (id: string, equipmentId: string) => {
    setIsSaving(true);
    setError(null);
    try {
      const updated = await assignOperator(id, equipmentId);
      setItems((current) => current.map((item) => item.id === updated.id ? updated : item));
      return updated;
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Unable to assign the operator.');
      return null;
    } finally {
      setIsSaving(false);
    }
  }, []);

  return { items, isLoading, isSaving, error, reload, assign };
}

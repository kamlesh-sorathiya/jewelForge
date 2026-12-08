import { useEffect, useState } from 'react';
import { Alert, Dialog, DialogActions, DialogContent, DialogTitle, FormControl, InputLabel, MenuItem, Select, Stack, Typography } from '@mui/material';
import type { SelectChangeEvent } from '@mui/material';
import { AppButton } from '../../../components/common/AppButton';
import { getEquipment } from '../../equipment/services/equipmentService';
import type { Equipment } from '../../equipment/types/equipment';
import type { Operator } from '../types/operator';

interface Props {
  operator: Operator | null;
  saving: boolean;
  error: string | null;
  onClose: () => void;
  onAssign: (operatorId: string, equipmentId: string) => Promise<Operator | null>;
}

export function AssignOperatorDialog({ operator, saving, error, onClose, onAssign }: Props) {
  const [equipment, setEquipment] = useState<Equipment[]>([]);
  const [equipmentId, setEquipmentId] = useState(operator?.equipmentId ?? '');

  useEffect(() => {
    setEquipmentId(operator?.equipmentId ?? '');
    void getEquipment().then(setEquipment).catch(() => setEquipment([]));
  }, [operator?.id, operator?.equipmentId]);

  if (!operator) return null;

  const handleAssign = async () => {
    const updated = await onAssign(operator.id, equipmentId);
    if (updated) onClose();
  };

  return (
    <Dialog open onClose={onClose} fullWidth maxWidth="xs" aria-labelledby="assign-operator-title">
      <DialogTitle id="assign-operator-title">Assign {operator.name}</DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ pt: 1 }}>
          {error && <Alert severity="error" role="alert">{error}</Alert>}
          <Typography variant="body2" color="text.secondary">
            Currently on <strong>{operator.equipmentName}</strong> · {operator.line}
          </Typography>
          <FormControl fullWidth size="small">
            <InputLabel id="assign-machine-label">Machine</InputLabel>
            <Select
              labelId="assign-machine-label"
              label="Machine"
              value={equipmentId}
              onChange={(event: SelectChangeEvent) => setEquipmentId(event.target.value)}
            >
              {equipment.map((item) => (
                <MenuItem key={item.id} value={item.id}>
                  {item.name} · {item.line} · {item.status}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <Typography variant="caption" color="text.secondary">
            Assigning to a Free machine brings it back into operation.
          </Typography>
        </Stack>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2 }}>
        <AppButton onClick={onClose} disabled={saving}>Cancel</AppButton>
        <AppButton variant="contained" onClick={() => void handleAssign()} loading={saving} disabled={!equipmentId || equipmentId === operator.equipmentId}>
          Assign machine
        </AppButton>
      </DialogActions>
    </Dialog>
  );
}

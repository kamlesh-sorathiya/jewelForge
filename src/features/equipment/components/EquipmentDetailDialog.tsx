import { useEffect, useState } from 'react';
import { Dialog, DialogContent, DialogTitle, Divider, Grid, Chip, Stack, Typography, IconButton, Box, FormControl, InputLabel, MenuItem, Select } from '@mui/material';
import type { SelectChangeEvent } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { AppButton } from '../../../components/common/AppButton';
import type { Equipment, EquipmentStatus } from '../types/equipment';

const statusColor: Record<EquipmentStatus, 'success' | 'warning' | 'error' | 'info' | 'default'> = {
  Free: 'info', Operational: 'success', Error: 'warning', Critical: 'error', Maintenance: 'default',
};
const allStatuses: EquipmentStatus[] = ['Free', 'Operational', 'Error', 'Critical', 'Maintenance'];

interface EquipmentDetailDialogProps {
  equipment: Equipment | null;
  saving?: boolean;
  onStatusChange?: (status: EquipmentStatus) => void | Promise<void>;
  onClose: () => void;
}

export function EquipmentDetailDialog({ equipment, saving = false, onStatusChange, onClose }: EquipmentDetailDialogProps) {
  const [draftStatus, setDraftStatus] = useState<EquipmentStatus>('Operational');
  useEffect(() => { setDraftStatus(equipment?.status ?? 'Operational'); }, [equipment?.id, equipment?.status]);

  return (
    <Dialog open={Boolean(equipment)} onClose={onClose} fullWidth maxWidth="md" aria-labelledby="equipment-detail-title">
      {equipment && <>
        <DialogTitle id="equipment-detail-title" sx={{ pr: 7 }}>
          <Stack direction="row" alignItems="center" justifyContent="space-between" gap={2}>
            <Box>
              <Typography variant="overline" color="primary" fontWeight={700}>{equipment.id} · {equipment.line}</Typography>
              <Typography variant="h5">{equipment.name}</Typography>
            </Box>
            <Stack direction="row" alignItems="center" gap={1}>
              <Chip label={equipment.status} color={statusColor[equipment.status]} size="small" />
              <IconButton aria-label="Close equipment details" onClick={onClose}><CloseIcon /></IconButton>
            </Stack>
          </Stack>
        </DialogTitle>
        <DialogContent dividers>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} alignItems={{ sm: 'center' }} sx={{ mb: 3 }}>
            <FormControl size="small" sx={{ minWidth: 180 }}>
              <InputLabel id="equipment-status-label">Change status</InputLabel>
              <Select
                labelId="equipment-status-label"
                label="Change status"
                value={draftStatus}
                onChange={(event: SelectChangeEvent) => setDraftStatus(event.target.value as EquipmentStatus)}
              >
                {allStatuses.map((value) => <MenuItem key={value} value={value}>{value}</MenuItem>)}
              </Select>
            </FormControl>
            <AppButton
              variant="outlined"
              disabled={saving || draftStatus === equipment.status || !onStatusChange}
              onClick={() => void onStatusChange?.(draftStatus)}
            >
              Update status
            </AppButton>
          </Stack>
          <Typography variant="subtitle1" fontWeight={700} gutterBottom>Equipment information</Typography>
          <Grid container spacing={2} sx={{ mb: 3 }}>
            {[
              ['Manufacturer', equipment.manufacturer], ['Model', equipment.model],
              ['Serial number', equipment.serialNumber], ['Installed on', equipment.installedOn],
              ['Last maintenance', equipment.lastMaintenance], ['Next maintenance', equipment.nextMaintenance],
              ['Current utilization', `${equipment.utilization}%`], ['Current temperature', `${equipment.temperatureC}°C`],
            ].map(([label, value]) => <Grid key={label} size={{ xs: 12, sm: 6 }}>
              <Typography variant="caption" color="text.secondary">{label}</Typography>
              <Typography fontWeight={600}>{value}</Typography>
            </Grid>)}
          </Grid>
          <Divider sx={{ mb: 2 }} />
          <Typography variant="subtitle1" fontWeight={700} gutterBottom>Maintenance notes</Typography>
          <Typography color="text.secondary" sx={{ mb: 3 }}>{equipment.maintenanceNotes}</Typography>
          <Divider sx={{ mb: 2 }} />
          <Typography variant="subtitle1" fontWeight={700} gutterBottom>Recent activity</Typography>
          <Stack spacing={2}>
            {equipment.recentEvents.map((event, index) => <Stack key={`${event.date}-${index}`} direction="row" spacing={1.5}>
              <Chip size="small" color={event.severity} label={event.severity.toUpperCase()} sx={{ minWidth: 76 }} />
              <Box>
                <Typography fontWeight={600}>{event.title}</Typography>
                <Typography variant="body2" color="text.secondary">{event.description}</Typography>
                <Typography variant="caption" color="text.secondary">{event.date}</Typography>
              </Box>
            </Stack>)}
          </Stack>
        </DialogContent>
      </>}
    </Dialog>
  );
}

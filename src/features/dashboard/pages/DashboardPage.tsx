import { useMemo, useState } from 'react';
import {
  Alert, Box, Card, CardContent, Chip, FormControl, Grid, InputLabel, MenuItem,
  Select, Skeleton, Stack, Table, TableBody, TableCell, TableContainer, TableHead,
  TableRow, TextField, Typography,
} from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import type { SelectChangeEvent } from '@mui/material';
import { AppButton } from '../../../components/common/AppButton';
import { EquipmentDetailDialog } from '../../equipment/components/EquipmentDetailDialog';
import { useEquipment } from '../../equipment/hooks/useEquipment';
import type { Equipment, EquipmentStatus } from '../../equipment/types/equipment';
import { ProductionAnalytics } from '../../../features/analytics/components/ProductionAnalytics';

const statusColor: Record<EquipmentStatus, 'success' | 'warning' | 'error' | 'info' | 'default'> = {
  Free: 'info', Operational: 'success', Error: 'warning', Critical: 'error', Maintenance: 'default',
};

export function DashboardPage() {
  const { items, isLoading, isUpdating, error, reload, changeStatus } = useEquipment();
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('All');
  const [selectedEquipment, setSelectedEquipment] = useState<Equipment | null>(null);

  const filteredRows = useMemo(() => items.filter((item) => {
    const normalizedQuery = query.trim().toLowerCase();
    const matchesQuery = `${item.id} ${item.name} ${item.line}`.toLowerCase().includes(normalizedQuery);
    return matchesQuery && (status === 'All' || item.status === status);
  }), [items, query, status]);

  const counts = useMemo(() => ({
    total: items.length,
    operational: items.filter((item) => item.status === 'Operational').length,
    attention: items.filter((item) => item.status === 'Error' || item.status === 'Critical').length,
    maintenance: items.filter((item) => item.status === 'Maintenance').length,
  }), [items]);

  const handleStatusChange = (event: SelectChangeEvent) => setStatus(event.target.value);

  const handleEquipmentStatusChange = async (status: EquipmentStatus) => {
    if (!selectedEquipment) return;
    const updated = await changeStatus(selectedEquipment.id, status);
    if (updated) setSelectedEquipment(updated);
  };

  return (
    <Stack spacing={3}>
      <Box>
        <Typography variant="h4" sx={{ mt: 0.5 }}>Machines Lines</Typography>
        <Typography color="text.secondary" sx={{ mt: 0.75 }}>Monitor production assets and identify equipment that needs attention.</Typography>
      </Box>



      <Grid container spacing={2}>
        {[
          { label: 'Total equipment', value: counts.total, note: 'Registered assets' },
          { label: 'Operational', value: counts.operational, note: 'Running normally' },
          { label: 'Needs attention', value: counts.attention, note: 'Error or critical' },
          { label: 'In maintenance', value: counts.maintenance, note: 'Currently unavailable' },
        ].map((metric) => (
          <Grid key={metric.label} size={{ xs: 12, sm: 6, lg: 3 }}>
            <Card><CardContent>
              <Typography color="text.secondary" variant="body2">{metric.label}</Typography>
              {isLoading ? <Skeleton variant="text" width={64} height={48} /> : <Typography variant="h4" sx={{ my: 1 }}>{metric.value}</Typography>}
              <Typography variant="caption" color="text.secondary">{metric.note}</Typography>
            </CardContent></Card>
          </Grid>
        ))}
      </Grid>

      {error && <Alert severity="error" action={<AppButton color="inherit" size="small" startIcon={<RefreshIcon />} onClick={() => void reload()}>Retry</AppButton>}>{error}</Alert>}

      <Card>
        <CardContent>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="space-between" sx={{ mb: 2 }}>
            <Box>
              <Typography variant="h6">Equipment status</Typography>
              <Typography variant="body2" color="text.secondary">Search, filter and inspect individual production assets.</Typography>
            </Box>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1}>
              <TextField size="small" label="Search equipment" value={query} onChange={(event) => setQuery(event.target.value)} />
              <FormControl size="small" sx={{ minWidth: 160 }}>
                <InputLabel id="status-filter-label">Status</InputLabel>
                <Select labelId="status-filter-label" label="Status" value={status} onChange={handleStatusChange}>
                  {['All', 'Free', 'Operational', 'Error', 'Critical', 'Maintenance'].map((value) => <MenuItem key={value} value={value}>{value}</MenuItem>)}
                </Select>
              </FormControl>
            </Stack>
          </Stack>
          <TableContainer>
            <Table aria-label="Equipment status table" size="medium">
              <TableHead><TableRow>
                <TableCell>Equipment</TableCell><TableCell>Production line</TableCell><TableCell>Status</TableCell>
                <TableCell align="right">Utilization</TableCell><TableCell align="right">Temperature</TableCell><TableCell>Last maintenance</TableCell><TableCell>Actions</TableCell>
              </TableRow></TableHead>
              <TableBody>
                {isLoading && Array.from({ length: 4 }).map((_, index) => <TableRow key={`loading-${index}`}>
                  {Array.from({ length: 7 }).map((__, cellIndex) => <TableCell key={cellIndex}><Skeleton /></TableCell>)}
                </TableRow>)}
                {!isLoading && filteredRows.map((item) => <TableRow hover key={item.id}>
                  <TableCell><Typography fontWeight={600}>{item.name}</Typography><Typography variant="caption" color="text.secondary">{item.id}</Typography></TableCell>
                  <TableCell>{item.line}</TableCell>
                  <TableCell><Chip size="small" label={item.status} color={statusColor[item.status]} /></TableCell>
                  <TableCell align="right">{item.utilization}%</TableCell>
                  <TableCell align="right">{item.temperatureC}°C</TableCell>
                  <TableCell>{item.lastMaintenance}</TableCell>
                  <TableCell>
                    <Stack direction="row" spacing={1}>
                      <AppButton size="small" startIcon={<VisibilityOutlinedIcon />} onClick={() => setSelectedEquipment(item)} aria-label={`View details for ${item.name}`}>Details</AppButton>
                      {/* {item.status !== 'Operational' && <AppButton size="small" variant="outlined" disabled={isUpdating} onClick={() => void handleMarkOperational(item.id)}>Set operational</AppButton>} */}
                    </Stack>
                  </TableCell>
                </TableRow>)}
                {!isLoading && filteredRows.length === 0 && <TableRow><TableCell colSpan={7} align="center" sx={{ py: 5 }}>
                  <Typography fontWeight={600}>No equipment found</Typography>
                  <Typography variant="body2" color="text.secondary">Try changing your search or status filter.</Typography>
                </TableCell></TableRow>}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>


      <ProductionAnalytics />


      <EquipmentDetailDialog
        equipment={selectedEquipment}
        saving={isUpdating}
        onStatusChange={handleEquipmentStatusChange}
        onClose={() => setSelectedEquipment(null)}
      />
    </Stack>
  );
}

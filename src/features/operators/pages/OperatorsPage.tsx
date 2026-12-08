import { useMemo, useState } from 'react';
import { Alert, Box, Card, CardContent, Grid, Skeleton, Stack, TextField, Typography } from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';
import SwapHorizOutlinedIcon from '@mui/icons-material/SwapHorizOutlined';
import { AppButton } from '../../../components/common/AppButton';
import { useOperators } from '../hooks/useOperators';
import type { Operator } from '../types/operator';
import { AssignOperatorDialog } from '../components/AssignOperatorDialog';

export function OperatorsPage() {
  const { items, isLoading, isSaving, error, reload, assign } = useOperators();
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<Operator | null>(null);

  const filtered = useMemo(() => {
    const search = query.trim().toLowerCase();
    return items.filter((operator) =>
      !search || `${operator.name} ${operator.equipmentName} ${operator.line} ${operator.equipmentId}`.toLowerCase().includes(search),
    );
  }, [items, query]);

  const counts = useMemo(() => ({
    total: items.length,
    machines: new Set(items.map((item) => item.equipmentId)).size,
    lines: new Set(items.map((item) => item.line)).size,
  }), [items]);

  const handleAssign = async (operatorId: string, equipmentId: string) => {
    const updated = await assign(operatorId, equipmentId);
    if (updated) setSelected(updated);
    return updated;
  };

  return (
    <Stack spacing={3}>
      <Box>
        <Typography variant="h4" sx={{ mt: 0.5 }}>Machine operators</Typography>
        <Typography color="text.secondary" sx={{ mt: 0.75 }}>Operator roster showing which machine each operator is assigned to.</Typography>
      </Box>

      {error && <Alert severity="error" action={<AppButton color="inherit" size="small" startIcon={<RefreshIcon />} onClick={() => void reload()}>Retry</AppButton>}>{error}</Alert>}

      <Grid container spacing={2}>
        {[
          { label: 'Total operators', value: counts.total, helper: 'Active roster' },
          { label: 'Machines covered', value: counts.machines, helper: 'Assets with an operator' },
          { label: 'Production lines', value: counts.lines, helper: 'Lines staffed' },
        ].map((metric) => <Grid key={metric.label} size={{ xs: 12, sm: 4 }}><Card sx={{ height: '100%' }}><CardContent>
          <Typography variant="body2" color="text.secondary">{metric.label}</Typography>
          {isLoading ? <Skeleton width={56} height={44} /> : <Typography variant="h4" sx={{ my: 0.75 }}>{metric.value}</Typography>}
          <Typography variant="caption" color="text.secondary">{metric.helper}</Typography>
        </CardContent></Card></Grid>)}
      </Grid>

      <Card><CardContent>
        <Stack spacing={2}>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} alignItems={{ sm: 'center' }}>
            <TextField size="small" label="Search operators" value={query} onChange={(event) => setQuery(event.target.value)} sx={{ flex: 1 }} inputProps={{ 'aria-label': 'Search operators' }} />
          </Stack>
          <Grid container spacing={1.5}>
            {isLoading && Array.from({ length: 4 }).map((_, index) => <Grid key={index} size={{ xs: 12, md: 6, lg: 4 }}><Skeleton variant="rounded" height={120} /></Grid>)}
            {!isLoading && filtered.map((operator) => <Grid key={operator.id} size={{ xs: 12, md: 6, lg: 4 }}>
              <Card variant="outlined" sx={{ height: '100%' }}>
                <CardContent>
                  <Stack spacing={1.5}>
                    <Stack direction="row" justifyContent="space-between" alignItems="flex-start" spacing={1}>
                      <Box sx={{ minWidth: 0 }}>
                        <Typography variant="caption" color="text.secondary">{operator.id}</Typography>
                        <Typography variant="subtitle1" fontWeight={700}>{operator.name}</Typography>
                      </Box>
                    </Stack>
                    <Typography variant="body2" color="text.secondary">{operator.equipmentName} · {operator.line}</Typography>
                    <Typography variant="caption" color="text.secondary">Machine {operator.equipmentId}</Typography>
                    <Stack direction="row" justifyContent="flex-end">
                      <AppButton size="small" startIcon={<SwapHorizOutlinedIcon />} onClick={() => setSelected(operator)} aria-label={`Reassign ${operator.name}`}>Reassign</AppButton>
                    </Stack>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>)}
            {!isLoading && filtered.length === 0 && <Grid size={12}><Box sx={{ py: 6, textAlign: 'center' }}><Typography fontWeight={700}>No operators found</Typography><Typography variant="body2" color="text.secondary">Adjust the search to find an operator.</Typography></Box></Grid>}
          </Grid>
        </Stack>
      </CardContent></Card>

      <AssignOperatorDialog
        operator={selected}
        saving={isSaving}
        error={error}
        onClose={() => setSelected(null)}
        onAssign={handleAssign}
      />
    </Stack>
  );
}

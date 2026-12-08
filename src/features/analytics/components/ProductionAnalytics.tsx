import { useMemo, useState } from 'react';
import {
  Box, Card, CardContent, FormControl, Grid, InputLabel, MenuItem, Select,
  Stack, Typography,
} from '@mui/material';
import type { SelectChangeEvent } from '@mui/material';
import {
  Bar, BarChart, CartesianGrid, Legend, Line, LineChart, ResponsiveContainer,
  Tooltip, XAxis, YAxis,
} from 'recharts';
import { getProductionHistory, getProductionLineSummaries, summarizeProduction } from '../services/analyticsService';
import type { AnalyticsRange } from '../types/analytics';

const numberFormatter = new Intl.NumberFormat('en-IN');

function MetricCard({ label, value, helper }: { label: string; value: string; helper: string }) {
  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Typography variant="body2" color="text.secondary">{label}</Typography>
        <Typography variant="h4" sx={{ my: 1, fontSize: { xs: '1.65rem', sm: '2rem' } }}>{value}</Typography>
        <Typography variant="caption" color="text.secondary">{helper}</Typography>
      </CardContent>
    </Card>
  );
}

export function ProductionAnalytics() {
  const [range, setRange] = useState<AnalyticsRange>(14);
  const history = useMemo(() => getProductionHistory(range), [range]);
  const summary = useMemo(() => summarizeProduction(history), [history]);
  const lineSummaries = useMemo(() => getProductionLineSummaries(), []);

  const handleRangeChange = (event: SelectChangeEvent<number>) => {
    setRange(Number(event.target.value) as AnalyticsRange);
  };

  const chartData = history.map((day) => ({
    ...day,
    label: new Date(`${day.date}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }),
  }));

  return (
    <Stack spacing={2.5}>
      <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ xs: 'stretch', sm: 'center' }} spacing={1.5}>
        <Box>
          <Typography variant="h5">Production analytics</Typography>
          <Typography variant="body2" color="text.secondary">Output, equipment effectiveness and downtime trends.</Typography>
        </Box>
        <FormControl size="small" sx={{ minWidth: 150 }}>
          <InputLabel id="analytics-range-label">Time range</InputLabel>
          <Select labelId="analytics-range-label" label="Time range" value={range} onChange={handleRangeChange}>
            <MenuItem value={7}>Last 7 days</MenuItem>
            <MenuItem value={14}>Last 14 days</MenuItem>
            <MenuItem value={30}>Last 30 days</MenuItem>
          </Select>
        </FormControl>
      </Stack>
      
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <MetricCard label="Units produced" value={numberFormatter.format(summary.actualUnits)} helper={`${range}-day actual production`} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <MetricCard label="Target attainment" value={`${summary.targetAttainment}%`} helper={`${numberFormatter.format(summary.targetUnits)} units planned`} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <MetricCard label="Average OEE" value={`${summary.averageOee}%`} helper="Average daily effectiveness" />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <MetricCard label="Downtime" value={`${summary.downtimeHours} hrs`} helper="Accumulated unplanned / planned stops" />
        </Grid>
      </Grid>

      <Grid container spacing={2}>
        <Grid size={{ xs: 12, lg: 8 }}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6">Production output vs target</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>Daily units across the selected period.</Typography>
              <Box role="img" aria-label="Line chart comparing actual production with daily target" sx={{ width: '100%', height: 300 }}>
                <ResponsiveContainer>
                  <LineChart data={chartData} margin={{ top: 8, right: 12, left: 0, bottom: 4 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E7ECF3" />
                    <XAxis dataKey="label" tick={{ fontSize: 11 }} minTickGap={20} />
                    <YAxis tick={{ fontSize: 11 }} width={52} />
                    <Tooltip formatter={(value) => numberFormatter.format(Number(value))} />
                    <Legend />
                    <Line type="monotone" dataKey="actualUnits" name="Actual output" stroke="#2457C5" strokeWidth={2.5} dot={false} activeDot={{ r: 5 }} />
                    <Line type="monotone" dataKey="targetUnits" name="Target" stroke="#94A3B8" strokeWidth={2} strokeDasharray="5 5" dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, lg: 4 }}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6">Daily downtime</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>Minutes lost per production day.</Typography>
              <Box role="img" aria-label="Bar chart showing daily downtime in minutes" sx={{ width: '100%', height: 300 }}>
                <ResponsiveContainer>
                  <BarChart data={chartData} margin={{ top: 8, right: 4, left: -18, bottom: 4 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E7ECF3" />
                    <XAxis dataKey="label" tick={{ fontSize: 10 }} minTickGap={18} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip formatter={(value) => `${Number(value)} min`} />
                    <Bar dataKey="downtimeMinutes" name="Downtime" fill="#D58A35" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Card>
        <CardContent>
          <Typography variant="h6">Production line comparison</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>Actual output against planned output for each line.</Typography>
          <Box role="img" aria-label="Bar chart comparing actual and target units by production line" sx={{ width: '100%', height: 280 }}>
            <ResponsiveContainer>
              <BarChart data={lineSummaries} margin={{ top: 8, right: 12, left: 0, bottom: 4 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E7ECF3" />
                <XAxis dataKey="line" />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip formatter={(value) => numberFormatter.format(Number(value))} />
                <Legend />
                <Bar dataKey="actualUnits" name="Actual output" fill="#2457C5" radius={[4, 4, 0, 0]} />
                <Bar dataKey="targetUnits" name="Target output" fill="#A8B6CC" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Box>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mt: 1 }}>
            {lineSummaries.map((line) => (
              <Box key={line.line} sx={{ flex: 1, p: 1.5, bgcolor: 'background.default', borderRadius: 2 }}>
                <Typography variant="subtitle2">{line.line}</Typography>
                <Typography variant="body2" color="text.secondary">{line.downtimeMinutes} min downtime</Typography>
              </Box>
            ))}
          </Stack>
        </CardContent>
      </Card>
    </Stack>
  );
}

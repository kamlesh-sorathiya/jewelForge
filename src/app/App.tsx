import { useState } from 'react';
import { Box, Tab, Tabs } from '@mui/material';
import { AppLayout } from '../components/layout/AppLayout';
import { DashboardPage } from '../features/dashboard/pages/DashboardPage';
import { OperatorsPage } from '../features/operators/pages/OperatorsPage';

export default function App() {
  const [activeTab, setActiveTab] = useState(0);
  return (
    <AppLayout>
      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs value={activeTab} onChange={(_, value: number) => setActiveTab(value)} aria-label="ForgeOps workspace navigation" variant="scrollable" allowScrollButtonsMobile>
          <Tab label="Machines overview" id="workspace-tab-0" aria-controls="workspace-panel-0" />
          <Tab label="Workers" id="workspace-tab-1" aria-controls="workspace-panel-1" />
        </Tabs>
      </Box>
      <Box role="tabpanel" id={`workspace-panel-${activeTab}`} aria-labelledby={`workspace-tab-${activeTab}`}>
        {activeTab === 0 ? <DashboardPage /> : <OperatorsPage />}
      </Box>
    </AppLayout>
  );
}

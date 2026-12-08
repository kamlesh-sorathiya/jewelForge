import { AppBar, Box, Chip, Toolbar, Typography } from '@mui/material';
import PrecisionManufacturingOutlinedIcon from '@mui/icons-material/PrecisionManufacturingOutlined';
import type { PropsWithChildren } from 'react';

export function AppLayout({ children }: PropsWithChildren) {
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <AppBar position="sticky" color="inherit" elevation={0} sx={{ borderBottom: '1px solid', borderColor: 'divider' }}>
        <Toolbar sx={{ gap: 1.5, maxWidth: 1440, width: '100%', mx: 'auto', minHeight: { xs: 56, sm: 64 } }}>
          <PrecisionManufacturingOutlinedIcon color="primary" />
          <Typography variant="h6" color="text.primary" sx={{ flexGrow: 1 }}>JewelForge</Typography>
          <Chip size="small" label="Plant 01 · Demo data" color="success" variant="outlined" />
        </Toolbar>
      </AppBar>
      <Box component="main" sx={{ maxWidth: 1440, mx: 'auto', p: { xs: 1.5, sm: 3, lg: 4 }, width: '100%' }}>
        {children}
      </Box>
    </Box>
  );
}

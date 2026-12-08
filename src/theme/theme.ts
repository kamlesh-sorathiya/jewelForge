import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#2457C5' },
    secondary: { main: '#64748B' },
    background: { default: '#F5F7FB', paper: '#FFFFFF' },
    success: { main: '#16845B' },
    warning: { main: '#C27A16' },
    error: { main: '#C43D4B' },
  },
  shape: { borderRadius: 10 },
  typography: {
    fontFamily: 'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    h4: { fontWeight: 700, letterSpacing: '-0.03em' },
    h6: { fontWeight: 650 },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  components: {
    MuiCard: { styleOverrides: { root: { border: '1px solid #E7ECF3', boxShadow: '0 2px 8px rgba(16, 24, 40, 0.035)' } } },
    MuiButton: { defaultProps: { disableElevation: true } },
  },
});

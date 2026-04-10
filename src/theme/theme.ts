import { createTheme } from '@mui/material';
import palette from './palette';
import typography from './typography';
import customShadows from './shadows';
import CssBaseline from './components/utils/CssBaseline';

export const theme = createTheme({
  palette,
  typography,
  customShadows,
  mixins: {
    toolbar: {
      minHeight: 130,
    },
  },
  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 900,
      lg: 1420,
      xl: 1780,
    },
  },
  components: {
    MuiCssBaseline: CssBaseline,
  },
});

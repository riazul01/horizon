import { createTheme } from '@mui/material';
import palette from './palette';
import typography from './typography';
import customShadows from './shadows';

import Button from './components/button/Button';
import ButtonBase from './components/button/ButtonBase';
import IconButton from './components/button/IconButton';
import Toolbar from './components/button/Toolbar';

import Stack from './components/layout/Stack';
import Paper from './components/surface/Paper';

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
    MuiButton: Button,
    MuiButtonBase: ButtonBase,
    MuiIconButton: IconButton,
    MuiToolbar: Toolbar,

    MuiStack: Stack,
    MuiPaper: Paper,
    
    MuiCssBaseline: CssBaseline,
  },
});

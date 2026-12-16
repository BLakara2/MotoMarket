import { createTheme, type ThemeOptions } from '@mui/material/styles';

// Font: Syne for headings (distinctive, modern) + DM Sans for body (clean, readable)
const headingFont = '"Syne", "Space Grotesk", "Inter", sans-serif';
const bodyFont = '"DM Sans", "Inter", "Roboto", "Helvetica", "Arial", sans-serif';

const commonTypography: ThemeOptions['typography'] = {
  fontFamily: bodyFont,
  h1: { fontFamily: headingFont, fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1.02 },
  h2: { fontFamily: headingFont, fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.05 },
  h3: { fontFamily: headingFont, fontWeight: 700, letterSpacing: '-0.025em', lineHeight: 1.1 },
  h4: { fontFamily: headingFont, fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1.15 },
  h5: { fontFamily: headingFont, fontWeight: 700, letterSpacing: '-0.015em', lineHeight: 1.2 },
  h6: { fontFamily: headingFont, fontWeight: 700, letterSpacing: '-0.01em', lineHeight: 1.25 },
  subtitle1: { fontWeight: 600, letterSpacing: '-0.005em' },
  subtitle2: { fontWeight: 600 },
  body1: { lineHeight: 1.7, letterSpacing: '0.005em' },
  body2: { lineHeight: 1.6, letterSpacing: '0.01em' },
  button: { fontFamily: headingFont, fontWeight: 700, textTransform: 'none' as const, letterSpacing: '0.01em' },
  caption: { fontWeight: 500, letterSpacing: '0.03em' },
  overline: { fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase' as const },
};

const componentOverrides: ThemeOptions['components'] = {
  MuiCssBaseline: {
    styleOverrides: {
      '@import': 'url("https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Syne:wght@400;500;600;700;800&display=swap")',
      body: {
        WebkitFontSmoothing: 'antialiased',
        MozOsxFontSmoothing: 'grayscale',
        textRendering: 'optimizeLegibility',
      },
      '::selection': {
        backgroundColor: '#1D4ED8',
        color: '#fff',
      },
      ':focus:not(:focus-visible)': { outline: 'none' },
      ':focus-visible': {
        outline: '2px solid #1D4ED8',
        outlineOffset: '2px',
      },
    },
  },
  MuiButton: {
    defaultProps: { disableElevation: true },
    variants: [
      {
        props: { variant: 'contained', color: 'primary' },
        style: {
          background: '#0F172A',
          color: '#fff',
          '&:hover': { background: '#1E293B' },
          transition: 'background-color 150ms ease',
        },
      },
      {
        props: { variant: 'contained', color: 'secondary' },
        style: {
          background: '#1D4ED8',
          color: '#fff',
          '&:hover': { background: '#1E3A8A' },
          transition: 'background-color 150ms ease',
        },
      },
      {
        props: { variant: 'outlined', color: 'secondary' },
        style: {
          borderWidth: 1.5,
          color: '#1D4ED8',
          '&:hover': {
            borderWidth: 1.5,
            background: 'rgba(29,78,216,0.08)',
          },
        },
      },
    ],
    styleOverrides: {
      root: {
        textTransform: 'none',
        fontWeight: 700,
        borderRadius: 4,
        paddingLeft: 20,
        paddingRight: 20,
        minHeight: 44,
        gap: 8,
      },
      outlined: {
        borderWidth: 1.5,
        '&:hover': { borderWidth: 1.5 },
      },
      sizeLarge: { minHeight: 52, borderRadius: 4, fontSize: '1rem', paddingLeft: 28, paddingRight: 28 },
      sizeSmall: { minHeight: 36, borderRadius: 4, fontSize: '0.875rem', paddingLeft: 14, paddingRight: 14 },
      startIcon: { marginRight: 6 },
      endIcon: { marginLeft: 6 },
    },
  },
  MuiCard: {
    styleOverrides: {
      root: {
        borderRadius: 4,
        border: '1px solid rgba(23,24,43,0.08)',
        boxShadow: '0 1px 2px rgba(23,24,43,0.04), 0 2px 8px -2px rgba(23,24,43,0.06)',
        transition: 'box-shadow 180ms ease, border-color 180ms ease',
        '&:hover': {
          borderColor: 'rgba(23,24,43,0.18)',
          boxShadow: '0 2px 4px rgba(23,24,43,0.05), 0 8px 20px -6px rgba(23,24,43,0.12)',
        },
      },
    },
  },
  MuiPaper: {
    styleOverrides: {
      root: { borderRadius: 4 },
      rounded: { borderRadius: 4 },
      elevation1: {
        border: '1px solid rgba(23,24,43,0.1)',
        boxShadow: '0 1px 2px rgba(23,24,43,0.05), 0 4px 12px -4px rgba(23,24,43,0.08)',
      },
      elevation2: {
        boxShadow: '0 2px 4px rgba(23,24,43,0.06), 0 8px 24px -6px rgba(23,24,43,0.12)',
      },
      elevation3: {
        boxShadow: '0 4px 8px rgba(23,24,43,0.07), 0 16px 32px -8px rgba(23,24,43,0.16)',
      },
    },
  },
  MuiChip: {
    styleOverrides: {
      root: { fontWeight: 700, borderRadius: 4, height: 28 },
      sizeSmall: { height: 22, borderRadius: 4, fontSize: '0.75rem' },
      sizeMedium: { height: 32, borderRadius: 4, fontSize: '0.8125rem' },
      outlined: { borderWidth: 1.5 },
      filled: { borderRadius: 4 },
      clickable: { '&:hover': { backgroundColor: 'rgba(29,78,216,0.12)' } },
      label: { letterSpacing: '0.01em' },
    },
  },
  MuiTextField: {
    defaultProps: { size: 'medium', variant: 'outlined' },
    styleOverrides: {
      root: {
        '& .MuiOutlinedInput-root': {
          borderRadius: 4,
          backgroundColor: '#fff',
          transition: 'all 150ms ease',
          '&:hover': { backgroundColor: '#F8FAFC' },
          '&.Mui-focused': { backgroundColor: '#fff', boxShadow: '0 0 0 3px rgba(29,78,216,0.15)' },
          '& fieldset': { borderWidth: 1.5 },
        },
      },
    },
  },
  MuiInputBase: {
    styleOverrides: {
      root: { borderRadius: 4 },
      input: { padding: '10.5px 14px' },
    },
  },
  MuiAppBar: {
    styleOverrides: {
      root: { boxShadow: '0 1px 2px rgba(23,24,43,0.04)' },
    },
  },
  MuiAvatar: {
    styleOverrides: {
      root: { fontWeight: 700, fontFamily: headingFont },
    },
  },
  MuiTab: {
    styleOverrides: { root: { textTransform: 'none', fontWeight: 700, fontSize: '0.875rem', minHeight: 44 } },
  },
  MuiDrawer: {
    styleOverrides: {
      paper: { borderRadius: 0, border: 'none' },
    },
  },
  MuiDialog: {
    styleOverrides: {
      paper: { borderRadius: 4, boxShadow: '0 12px 40px -8px rgba(23,24,43,0.25)' },
    },
  },
  MuiPagination: {
    styleOverrides: {
      root: { '& .MuiPaginationItem-root': { borderRadius: 4, fontWeight: 700, minWidth: 40, height: 40 } },
    },
  },
  MuiToggleButton: {
    styleOverrides: {
      root: {
        borderRadius: 4,
        fontWeight: 700,
        textTransform: 'none',
        borderWidth: 1.5,
        '&.Mui-selected': { boxShadow: '0 2px 8px rgba(29,78,216,0.25)' },
      },
    },
  },
  MuiToggleButtonGroup: {
    styleOverrides: {
      root: { borderRadius: 4 },
    },
  },
  MuiMenu: {
    styleOverrides: {
      paper: { borderRadius: 4, border: '1px solid rgba(23,24,43,0.08)', boxShadow: '0 8px 24px rgba(23,24,43,0.14)' },
    },
  },
  MuiPopover: {
    styleOverrides: {
      paper: { borderRadius: 4, border: '1px solid rgba(23,24,43,0.08)', boxShadow: '0 8px 24px rgba(23,24,43,0.14)' },
    },
  },
  MuiTooltip: {
    styleOverrides: {
      tooltip: { borderRadius: 4, fontSize: '0.8125rem', padding: '8px 12px', fontWeight: 600 },
    },
  },
  MuiTableContainer: {
    styleOverrides: {
      root: { borderRadius: 4 },
    },
  },
  MuiTableCell: {
    styleOverrides: {
      head: { fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em' },
    },
  },
  MuiAlert: {
    styleOverrides: {
      root: { borderRadius: 4, fontWeight: 500 },
    },
  },
  MuiBreadcrumbs: {
    styleOverrides: {
      root: { fontSize: '0.875rem' },
      li: { fontWeight: 500 },
      separator: { color: '#94A3B8' },
    },
  },
  MuiDivider: {
    styleOverrides: {
      root: { borderColor: 'rgba(23,24,43,0.06)' },
    },
  },
};

export const lightTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#0F172A',
      light: '#334155',
      dark: '#020617',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#1D4ED8',
      light: '#3B82F6',
      dark: '#1E3A8A',
      contrastText: '#ffffff',
    },
    success: { main: '#047857', light: '#10B981', dark: '#065F46' },
    warning: { main: '#B45309', light: '#F59E0B', dark: '#92400E' },
    error: { main: '#DC2626', light: '#EF4444', dark: '#B91C1C' },
    info: { main: '#1E40AF', light: '#3B82F6', dark: '#1E3A8A' },
    background: {
      default: '#EDEFF4',
      paper: '#FFFFFF',
    },
    text: {
      primary: '#17182B',
      secondary: '#5E6478',
      disabled: '#94A3B8',
    },
    divider: 'rgba(23,24,43,0.1)',
    action: {
      hover: 'rgba(29,78,216,0.06)',
      selected: 'rgba(29,78,216,0.12)',
      disabled: '#E2E8F0',
      disabledBackground: '#F1F5F9',
    },
  },
  typography: commonTypography,
  shape: { borderRadius: 4 },
  shadows: [
    'none',
    '0 1px 2px rgba(23,24,43,0.04), 0 8px 24px -8px rgba(23,24,43,0.12)',
    '0 2px 6px rgba(23,24,43,0.05), 0 12px 32px -8px rgba(23,24,43,0.15)',
    '0 4px 12px rgba(23,24,43,0.06), 0 20px 40px -12px rgba(23,24,43,0.18)',
    '0 4px 12px rgba(23,24,43,0.06), 0 20px 40px -12px rgba(23,24,43,0.18)',
    '0 4px 12px rgba(23,24,43,0.06), 0 20px 40px -12px rgba(23,24,43,0.18)',
    '0 8px 24px rgba(23,24,43,0.08), 0 28px 64px -16px rgba(23,24,43,0.25)',
    '0 8px 24px rgba(23,24,43,0.08), 0 28px 64px -16px rgba(23,24,43,0.25)',
    '0 8px 24px rgba(23,24,43,0.08), 0 28px 64px -16px rgba(23,24,43,0.25)',
    '0 8px 24px rgba(23,24,43,0.08), 0 28px 64px -16px rgba(23,24,43,0.25)',
    '0 8px 24px rgba(23,24,43,0.08), 0 28px 64px -16px rgba(23,24,43,0.25)',
    '0 8px 24px rgba(23,24,43,0.08), 0 28px 64px -16px rgba(23,24,43,0.25)',
    '0 8px 24px rgba(23,24,43,0.08), 0 28px 64px -16px rgba(23,24,43,0.25)',
    '0 8px 24px rgba(23,24,43,0.08), 0 28px 64px -16px rgba(23,24,43,0.25)',
    '0 8px 24px rgba(23,24,43,0.08), 0 28px 64px -16px rgba(23,24,43,0.25)',
    '0 8px 24px rgba(23,24,43,0.08), 0 28px 64px -16px rgba(23,24,43,0.25)',
    '0 8px 24px rgba(23,24,43,0.08), 0 28px 64px -16px rgba(23,24,43,0.25)',
    '0 12px 32px rgba(23,24,43,0.10), 0 36px 80px -16px rgba(23,24,43,0.30)',
    '0 12px 32px rgba(23,24,43,0.10), 0 36px 80px -16px rgba(23,24,43,0.30)',
    '0 12px 32px rgba(23,24,43,0.10), 0 36px 80px -16px rgba(23,24,43,0.30)',
    '0 12px 32px rgba(23,24,43,0.10), 0 36px 80px -16px rgba(23,24,43,0.30)',
    '0 12px 32px rgba(23,24,43,0.10), 0 36px 80px -16px rgba(23,24,43,0.30)',
    '0 12px 32px rgba(23,24,43,0.12), 0 48px 96px -16px rgba(23,24,43,0.35)',
    '0 12px 32px rgba(23,24,43,0.12), 0 48px 96px -16px rgba(23,24,43,0.35)',
    '0 12px 32px rgba(23,24,43,0.12), 0 48px 96px -16px rgba(23,24,43,0.35)',
  ],
  components: componentOverrides,
});

export const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#F1F5F9',
      light: '#FFFFFF',
      dark: '#94A3B8',
      contrastText: '#0F172A',
    },
    secondary: {
      main: '#3B82F6',
      light: '#60A5FA',
      dark: '#2563EB',
      contrastText: '#0F172A',
    },
    success: { main: '#10B981', light: '#34D399', dark: '#059669' },
    warning: { main: '#F59E0B', light: '#FBBF24', dark: '#D97706' },
    error: { main: '#F87171', light: '#FCA5A5', dark: '#DC2626' },
    info: { main: '#60A5FA', light: '#93C5FD', dark: '#3B82F6' },
    background: {
      default: '#080F1C',
      paper: '#152238',
    },
    text: {
      primary: '#F1F5F9',
      secondary: '#94A3B8',
      disabled: '#64748B',
    },
    divider: 'rgba(255,255,255,0.12)',
    action: {
      hover: 'rgba(96,165,250,0.1)',
      selected: 'rgba(96,165,250,0.18)',
      disabled: '#334155',
      disabledBackground: '#1E2D4A',
    },
  },
  typography: commonTypography,
  shape: { borderRadius: 4 },
  components: {
    ...componentOverrides,
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 4,
          border: '1px solid rgba(255,255,255,0.08)',
          boxShadow: '0 1px 2px rgba(0,0,0,0.4)',
          transition: 'box-shadow 180ms ease, border-color 180ms ease',
          '&:hover': {
            borderColor: 'rgba(255,255,255,0.18)',
            boxShadow: '0 4px 16px rgba(0,0,0,0.45)',
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        ...(componentOverrides.MuiPaper?.styleOverrides || {}),
        elevation1: { border: '1px solid rgba(255,255,255,0.12)', boxShadow: '0 1px 2px rgba(0,0,0,0.35), 0 4px 12px -4px rgba(0,0,0,0.4)' },
        elevation2: { boxShadow: '0 2px 4px rgba(0,0,0,0.4), 0 8px 24px -6px rgba(0,0,0,0.45)' },
        elevation3: { boxShadow: '0 4px 8px rgba(0,0,0,0.45), 0 16px 32px -8px rgba(0,0,0,0.5)' },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 4,
            backgroundColor: 'rgba(255,255,255,0.04)',
            transition: 'all 150ms ease',
            '&:hover': { backgroundColor: 'rgba(255,255,255,0.07)' },
            '&.Mui-focused': { backgroundColor: 'rgba(255,255,255,0.08)', boxShadow: '0 0 0 3px rgba(59,130,246,0.2)' },
            '& fieldset': { borderWidth: 1.5 },
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { backgroundColor: 'rgba(255,255,255,0.1)' },
        clickable: { '&:hover': { backgroundColor: 'rgba(59,130,246,0.2)' } },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          ...(componentOverrides.MuiButton?.styleOverrides?.root as object || {}),
        },
        outlined: {
          ...(componentOverrides.MuiButton?.styleOverrides?.outlined as object || {}),
          '&:hover': { backgroundColor: 'rgba(59,130,246,0.15)' },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: { boxShadow: '0 1px 2px rgba(0,0,0,0.4)' },
      },
    },
    MuiMenu: {
      styleOverrides: {
        paper: {
          borderRadius: 4,
          border: '1px solid rgba(255,255,255,0.08)',
          boxShadow: '0 8px 24px rgba(0,0,0,0.55)',
        },
      },
    },
    MuiPopover: {
      styleOverrides: {
        paper: {
          borderRadius: 4,
          border: '1px solid rgba(255,255,255,0.08)',
          boxShadow: '0 8px 24px rgba(0,0,0,0.55)',
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: { borderRadius: 4, boxShadow: '0 16px 48px -8px rgba(0,0,0,0.6)' },
      },
    },
  },
});
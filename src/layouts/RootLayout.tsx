import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Toolbar from '@mui/material/Toolbar';

import { NavLink, Outlet } from 'react-router';

import { ColorModeToggle } from '@/components/ColorModeToggle';
import { NavBanner } from '@/components/NavBanner';
import { ProfileLinks } from '@/components/ProfileLinks';
import { SiteFooter } from '@/components/SiteFooter';
import { navItems } from '@/routes';
import { CHARCOAL } from '@/theme';

export function RootLayout() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100dvh' }}>
      <AppBar
        position="sticky"
        color="transparent"
        sx={{ bgcolor: CHARCOAL, color: 'common.white' }}
      >
        {/*
          Equal side columns keep the profile links in the middle of the window; a
          side that needs more room than that nudges them over instead of overlapping.
          No left gutter: the banner sits flush with the window edge.
        */}
        <Toolbar disableGutters sx={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr' }}>
          <NavBanner />
          <ProfileLinks />
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'flex-end',
              alignItems: 'center',
              alignSelf: 'stretch',
              pr: { xs: 1, sm: 3 },
            }}
          >
            <Stack
              component="nav"
              direction="row"
              sx={{ alignSelf: 'stretch', mr: { xs: 0, sm: 1 } }}
            >
              {navItems.map(({ to, label }) => (
                <Button
                  key={to}
                  component={NavLink}
                  to={to}
                  end
                  color="inherit"
                  // Full-height text tab. The current page gets the wordmark's yellow and its
                  // hard black shadow, without which the same yellow looks paler.
                  sx={{
                    borderRadius: 0,
                    borderBlock: '3px solid transparent',
                    px: { xs: 1, sm: 2 },
                    fontSize: '1rem',
                    textTransform: 'none',
                    '&.active': {
                      color: '#ff0',
                      fontWeight: 700,
                      textShadow: '2px 2px 0 #000',
                      borderBottomColor: 'currentColor',
                    },
                  }}
                >
                  {label}
                </Button>
              ))}
            </Stack>
            <ColorModeToggle />
          </Box>
        </Toolbar>
      </AppBar>
      {/* Grows to push the footer to the bottom of the window on short pages. */}
      <Container component="main" maxWidth="md" sx={{ py: 4, flexGrow: 1 }}>
        <Outlet />
      </Container>
      <SiteFooter />
    </Box>
  );
}

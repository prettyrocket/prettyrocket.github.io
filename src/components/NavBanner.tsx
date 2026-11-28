import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';

import { Link } from 'react-router';

import avatar from '@/assets/avatar.png';
import wordmark from '@/assets/wordmark.svg';

/** The profile banner at app bar size. It's also the link home. */
export function NavBanner() {
  return (
    <ButtonBase
      component={Link}
      to="/"
      aria-label="prettyrocket home"
      focusRipple
      sx={{
        alignSelf: 'stretch',
        justifySelf: 'start',
        flexShrink: 0,
        // Inset, because the banner touches the edges of the window.
        '&.Mui-focusVisible': { outline: '2px solid #ff0', outlineOffset: -2 },
      }}
    >
      <Box
        component="img"
        src={avatar}
        alt=""
        width={184}
        height={160}
        // The app bar's own height, so the picture meets its top and bottom.
        sx={{ height: { xs: 56, sm: 64 }, width: 'auto' }}
      />
      {/* Phones only have room for the avatar. */}
      <Box
        component="img"
        src={wordmark}
        alt=""
        width={187}
        height={40}
        sx={{ display: { xs: 'none', sm: 'block' }, ml: 1, mr: 2 }}
      />
    </ButtonBase>
  );
}

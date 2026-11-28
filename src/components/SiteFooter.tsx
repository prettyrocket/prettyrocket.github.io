import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';

import { CHARCOAL } from '@/theme';

/** Full-width bar matching the header, in both color modes. */
export function SiteFooter() {
  return (
    <Box
      component="footer"
      sx={{ bgcolor: CHARCOAL, color: 'rgb(255 255 255 / 70%)', py: 1.5, textAlign: 'center' }}
    >
      {/* Wider than the page content, so the required notice fits on one line. */}
      <Container maxWidth="lg">
        {/* This wording is required, verbatim, by section 8.1 of the policy it links. */}
        <Typography
          variant="caption"
          component="p"
          // Shrinks a little in narrower windows to stay on one line.
          sx={{ fontSize: 'clamp(0.625rem, 1.15vw, 0.75rem)' }}
        >
          Created using intellectual property belonging to Jagex Limited under the terms of{' '}
          <Link href="https://legal.jagex.com/docs/policies/fan-content-policy" color="inherit">
            Jagex&apos;s Fan Content Policy
          </Link>
          . This content is not endorsed by or affiliated with Jagex.
        </Typography>
        <Typography variant="caption" component="p">
          Monster and item images © Jagex Ltd, via the{' '}
          <Link href="https://oldschool.runescape.wiki/" color="inherit">
            Old School RuneScape Wiki
          </Link>
          .
        </Typography>
      </Container>
    </Box>
  );
}

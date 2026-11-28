import GitHubIcon from '@mui/icons-material/GitHub';
import RedditIcon from '@mui/icons-material/Reddit';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';

import runeProfileLogo from '@/assets/runeprofile.png';
import wiseOldManLogo from '@/assets/wise-old-man.svg';

// Empty alt: the surrounding link already carries the site's name.
function Logo({ src }: { src: string }) {
  return <Box component="img" src={src} alt="" sx={{ width: 24, height: 24 }} />;
}

const profiles = [
  { label: 'GitHub', href: 'https://github.com/prettyrocket', icon: <GitHubIcon /> },
  { label: 'Reddit', href: 'https://www.reddit.com/user/prettyrocket/', icon: <RedditIcon /> },
  {
    label: 'RuneProfile',
    href: 'https://www.runeprofile.com/prettyrocket',
    icon: <Logo src={runeProfileLogo} />,
  },
  {
    label: 'Wise Old Man',
    href: 'https://wiseoldman.net/players/prettyrocket',
    icon: <Logo src={wiseOldManLogo} />,
  },
];

export function ProfileLinks() {
  return (
    <Stack direction="row">
      {profiles.map(({ label, href, icon }) => (
        <Tooltip key={label} title={label}>
          <IconButton
            color="inherit"
            href={href}
            aria-label={label}
            // Tighter on phones, so all the links fit even on narrow ones.
            sx={{ p: { xs: 0.5, sm: 1 } }}
          >
            {icon}
          </IconButton>
        </Tooltip>
      ))}
    </Stack>
  );
}

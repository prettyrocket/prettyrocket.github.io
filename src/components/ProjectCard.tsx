import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import type { Project } from '@/data/projects';

export function ProjectCard({ project }: { project: Project }) {
  const { name, description, tech, repo, demo, pluginHub, style = {} } = project;
  const buttonSx = { color: style.accent };

  return (
    <Card
      variant="outlined"
      sx={{
        position: 'relative',
        // Keeps the art's stacking order inside the card.
        isolation: 'isolate',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: style.background,
        borderColor: style.border,
        color: style.text,
      }}
    >
      {style.art && (
        <Box
          component="img"
          src={style.art}
          alt=""
          sx={{
            position: 'absolute',
            zIndex: -1,
            right: '-10%',
            bottom: '-22%',
            height: '120%',
            maxWidth: 'none',
            opacity: 0.5,
            pointerEvents: 'none',
            ...style.artPlacement,
          }}
        />
      )}
      <CardContent sx={{ flexGrow: 1 }}>
        <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', mb: 1 }}>
          {style.icon && (
            <Box
              component="img"
              src={style.icon}
              alt=""
              // Capped, not stretched, so small pixel icons stay sharp.
              sx={{ maxHeight: 48, width: 'auto' }}
            />
          )}
          <Typography variant="h6" component="h3">
            {name}
          </Typography>
        </Stack>
        <Typography sx={{ mb: 2, color: style.mutedText ?? 'text.secondary' }}>
          {description}
        </Typography>
        <Stack direction="row" useFlexGap spacing={1} sx={{ flexWrap: 'wrap' }}>
          {tech.map((item) => (
            <Chip
              key={item}
              label={item}
              size="small"
              // A colored tag is dark, so its text is white unless the card says otherwise.
              sx={{ bgcolor: style.chip, color: style.text ?? (style.chip && '#fff') }}
            />
          ))}
        </Stack>
      </CardContent>
      <CardActions>
        {demo && (
          <Button href={demo} aria-label={`${name} live site`} sx={buttonSx}>
            Live site
          </Button>
        )}
        {pluginHub && (
          <Button href={pluginHub} aria-label={`${name} on the RuneLite Plugin Hub`} sx={buttonSx}>
            RuneLite
          </Button>
        )}
        <Button href={repo} aria-label={`${name} source code`} sx={buttonSx}>
          Source
        </Button>
      </CardActions>
    </Card>
  );
}

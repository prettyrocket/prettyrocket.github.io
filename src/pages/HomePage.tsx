import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

import { ProjectCard } from '@/components/ProjectCard';
import { sections } from '@/data/projects';

const visuallyHidden = {
  position: 'absolute',
  width: '1px',
  height: '1px',
  overflow: 'hidden',
  clipPath: 'inset(50%)',
  whiteSpace: 'nowrap',
} as const;

export function HomePage() {
  return (
    <>
      {/* The app bar banner shows the name; this heading is for screen readers. */}
      <Box component="h1" sx={visuallyHidden}>
        prettyrocket
      </Box>

      {sections.map((section) => (
        <Box component="section" key={section.title} sx={{ '& + &': { mt: 4 } }}>
          <Typography variant="h5" component="h2" sx={{ mb: 2 }}>
            {section.title}
          </Typography>
          <Box
            sx={{
              display: 'grid',
              gap: 2,
              gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' },
            }}
          >
            {section.projects.map((project) => (
              <ProjectCard key={project.name} project={project} />
            ))}
          </Box>
        </Box>
      ))}
    </>
  );
}

import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { sections } from '@/data/projects';
import { HomePage } from '@/pages/HomePage';
import { renderWithProviders } from '@/test/render';

describe('HomePage', () => {
  it('shows each project under its section with its links', () => {
    renderWithProviders(<HomePage />);

    for (const section of sections) {
      expect(screen.getByRole('heading', { level: 2, name: section.title })).toBeInTheDocument();
      for (const project of section.projects) {
        expect(screen.getByRole('link', { name: `${project.name} source code` })).toHaveAttribute(
          'href',
          project.repo,
        );
        if (project.pluginHub) {
          expect(
            screen.getByRole('link', { name: `${project.name} on the RuneLite Plugin Hub` }),
          ).toHaveAttribute('href', project.pluginHub);
        }
      }
    }
  });
});

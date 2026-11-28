import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { renderRoute } from '@/test/render';

describe('routes', () => {
  it('links home from the app bar banner', async () => {
    const { user, router } = renderRoute('/about');
    await user.click(screen.getByRole('link', { name: 'prettyrocket home' }));
    expect(router.state.location.pathname).toBe('/');
  });

  it('renders the home page at /', () => {
    renderRoute('/');
    expect(screen.getByRole('heading', { level: 1, name: /prettyrocket/ })).toBeInTheDocument();
  });

  it('navigates via the app bar links', async () => {
    const { user, router } = renderRoute('/');
    await user.click(screen.getByRole('link', { name: 'About' }));
    expect(router.state.location.pathname).toBe('/about');
    expect(screen.getByRole('heading', { level: 1, name: 'About' })).toBeInTheDocument();
  });

  it('credits Jagex on every page', () => {
    renderRoute('/about');
    expect(screen.getByRole('contentinfo')).toHaveTextContent(
      "Created using intellectual property belonging to Jagex Limited under the terms of Jagex's Fan Content Policy. This content is not endorsed by or affiliated with Jagex.",
    );
  });

  it('shows the not-found page for unknown paths', () => {
    renderRoute('/does-not-exist');
    expect(screen.getByRole('heading', { level: 1, name: 'Page not found' })).toBeInTheDocument();
  });
});

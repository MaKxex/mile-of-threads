import { render, fireEvent } from '@solidjs/testing-library';
import { flush } from 'solid-js';
import { describe, expect, test } from 'vitest';

import Home from './index';

const rootVar = (name: string) =>
  document.documentElement.style.getPropertyValue(name);

describe('<Home />', () => {
  test('palette presets drive the page theme and the swatches', () => {
    const { getByRole, getAllByRole } = render(() => <Home />);
    flush();
    expect(rootVar('--bloom-1')).toBe('#ff4d2e');

    fireEvent.click(getByRole('button', { name: 'Electric' }));
    flush();

    expect(getByRole('button', { name: 'Electric' })).toHaveAttribute('aria-pressed', 'true');
    expect(getByRole('button', { name: 'Tangerine' })).toHaveAttribute('aria-pressed', 'false');
    expect(rootVar('--bloom-1')).toBe('#9ef01a');
    // Preset resets blur to its default (18 -> 30 + 18 * 1.9).
    expect(rootVar('--hero-blur')).toBe('64.2px');
    expect(getAllByRole('button', { name: /^Copy color/ }).map((b) => b.getAttribute('aria-label'))).toContain(
      'Copy color #8338ec',
    );
  });

  test('noise cycles 14 -> 26 -> 0 and the pause toggle flips its label', () => {
    const { getByRole } = render(() => <Home />);
    const noise = getByRole('button', { name: 'Cycle noise grain intensity' });
    expect(noise).toHaveTextContent('14');
    fireEvent.click(noise);
    flush();
    expect(noise).toHaveTextContent('26');
    expect(rootVar('--noise-opacity')).toBe('0.26');
    fireEvent.click(noise);
    flush();
    expect(noise).toHaveTextContent('0');

    fireEvent.click(getByRole('button', { name: 'Pause blob movement' }));
    flush();
    expect(getByRole('button', { name: 'Play blob movement' })).toBeInTheDocument();
  });

  test('feature tabs swap the copy', () => {
    const { getByRole, getByText } = render(() => <Home />);
    fireEvent.click(getByRole('tab', { name: /In-house digitizing/ }));
    flush();
    expect(getByRole('tab', { name: /In-house digitizing/ })).toHaveAttribute('aria-selected', 'true');
    expect(getByText(/We convert your vector art/)).toBeInTheDocument();
  });

  test('quote form validates the email', () => {
    const { container, getByText } = render(() => <Home />);
    const form = container.querySelector('form')!;
    fireEvent.submit(form);
    flush();
    expect(getByText('Please enter a valid email address.')).toBeInTheDocument();

    const email = container.querySelector<HTMLInputElement>('#subEmail')!;
    email.value = 'a@b.co';
    fireEvent.submit(form);
    flush();
    expect(getByText(/Thanks! We will send/)).toBeInTheDocument();
  });
});

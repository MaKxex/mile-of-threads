import { flush } from 'solid-js';
import { fireEvent, render, screen } from '@solidjs/testing-library';
import { expect, it, vi } from 'vitest';
import RequestForm from './RequestForm';

vi.mock('./Turnstile', () => ({
  Turnstile: (props: { onVerify: (token: string) => void }) => (
    <button type="button" onClick={() => props.onVerify('test-token')}>
      Verify captcha
    </button>
  ),
}));

const click = (name: string | RegExp) => {
  const el = screen.queryByRole('button', { name }) ?? screen.getByRole('radio', { name });
  fireEvent.click(el);
  flush();
};

it('walks through all five steps, validating each, then shows the thank-you', () => {
  render(() => <RequestForm />);
  expect(screen.getByText('Step 1 of 5')).toBeInTheDocument();

  // Step 1: blocked until an option is picked.
  click('Next');
  expect(screen.getByRole('alert')).toHaveTextContent('Please choose an option');
  click('We supply them');
  click('Next');

  // Step 2: product cards with per-item quantity steppers.
  expect(screen.getByText('Step 2 of 5')).toBeInTheDocument();
  click('Next');
  expect(screen.getByRole('alert')).toHaveTextContent('Please choose an option');
  click('Increase: Hoodie');
  click('Increase: Hoodie');
  expect(screen.getByRole('button', { name: 'Decrease: Hoodie' })).toBeEnabled();
  expect(screen.getByRole('button', { name: 'Decrease: T-shirt' })).toBeDisabled();
  click('Next');

  // Step 3: SVG placement picker.
  expect(screen.getByText('Step 3 of 5')).toBeInTheDocument();
  click('Front 5–10 cm');
  expect(screen.getByRole('button', { name: 'Front 5–10 cm' })).toHaveAttribute('aria-pressed', 'true');
  click('Next');

  // Step 4: describing requires some text.
  expect(screen.getByText('Step 4 of 5')).toBeInTheDocument();
  click('No file, I will describe it');
  click('Next');
  expect(screen.getByRole('alert')).toHaveTextContent('few words');
  fireEvent.input(screen.getByLabelText('Describe your idea'), { target: { value: 'A small fox logo' } });
  flush();
  click('Next');

  // Step 5: the contact field adapts to the channel and is validated.
  expect(screen.getByText('Step 5 of 5')).toBeInTheDocument();
  click('Send request');
  expect(screen.getByRole('alert')).toHaveTextContent('Telegram username');

  fireEvent.click(screen.getByRole('radio', { name: 'Email' }));
  flush();
  const contact = screen.getByLabelText('Email', { selector: 'input' }) as HTMLInputElement;
  expect(contact.type).toBe('email');
  fireEvent.input(contact, { target: { value: 'nope' } });
  flush();
  click('Send request');
  expect(screen.getByRole('alert')).toHaveTextContent('valid email');

  fireEvent.input(contact, { target: { value: 'me@example.com' } });
  flush();
  click('Send request');
  expect(screen.getByRole('alert')).toHaveTextContent('complete the captcha');
  click('Verify captcha');
  expect(screen.getByRole('alert')).toHaveTextContent('');
  click('Send request');
  expect(screen.getByRole('status')).toHaveTextContent('Thanks!');
});

it('goes back without losing answers', () => {
  render(() => <RequestForm />);
  click('I will bring my own');
  click('Next');
  click('Back');
  expect(screen.getByRole('radio', { name: 'I will bring my own' })).toHaveAttribute('aria-checked', 'true');
});

import { fireEvent, render, screen, within } from '@testing-library/react';
import { useDeferredValue, useTransition } from 'react';
import { expect, test, vi } from 'vitest';
import Exercise from './Exercise';

const { startTransitionSpy } = vi.hoisted(() => ({
  startTransitionSpy: vi.fn()
}));

vi.mock('react', async (importOriginal) => {
  const actual = await importOriginal<typeof import('react')>();
  return {
    ...actual,
    useDeferredValue: vi.fn(actual.useDeferredValue),
    useTransition: vi.fn(() => {
      const [pending, startTransition] = actual.useTransition();
      return [
        pending,
        (action: Parameters<typeof startTransition>[0]) => {
          startTransitionSpy();
          startTransition(action);
        }
      ];
    })
  };
});

test('uses deferred search and transition hooks and preserves the final results', () => {
  render(<Exercise />);
  const input = screen.getByRole('searchbox');
  fireEvent.change(input, { target: { value: 'Item 42' } });
  expect(input).toHaveValue('Item 42');
  expect(useDeferredValue).toHaveBeenCalledWith('Item 42');
  expect(useTransition).toHaveBeenCalled();
  fireEvent.click(screen.getByRole('button', { name: 'Design' }));
  expect(startTransitionSpy).toHaveBeenCalled();
  const results = within(screen.getByRole('list', { name: 'Results' }));
  expect(results.getByText('Design Item 42')).toBeInTheDocument();
  expect(results.queryByText('Engineering Item 42')).not.toBeInTheDocument();
  expect(screen.getByLabelText('Render status')).toHaveTextContent('Ready');
});

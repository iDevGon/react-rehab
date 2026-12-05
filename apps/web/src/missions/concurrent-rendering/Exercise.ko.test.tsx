import { fireEvent, screen, within } from '@testing-library/react';
import { useDeferredValue, useTransition } from 'react';
import { expect, test, vi } from 'vitest';
import { renderKorean as render } from '../../test/renderKorean';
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

test('지연 검색과 전환 훅을 사용하고 최종 결과를 정확히 표시한다', () => {
  render(<Exercise />);
  const input = screen.getByRole('searchbox');
  fireEvent.change(input, { target: { value: 'Item 42' } });
  expect(input).toHaveValue('Item 42');
  expect(useDeferredValue).toHaveBeenCalledWith('Item 42');
  expect(useTransition).toHaveBeenCalled();
  fireEvent.click(screen.getByRole('button', { name: /^(?:Design|디자인)$/i }));
  expect(startTransitionSpy).toHaveBeenCalled();
  const results = within(
    screen.getByRole('list', { name: /^(?:Results|검색 결과)$/i })
  );
  expect(results.getByText('Design Item 42')).toBeInTheDocument();
  expect(results.queryByText('Engineering Item 42')).not.toBeInTheDocument();
  expect(
    screen.getByLabelText(/^(?:Render status|렌더링 상태)$/i)
  ).toHaveTextContent(/^(?:Ready|준비 완료)$/i);
});

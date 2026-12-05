import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, test } from 'vitest';
import { renderKorean as render } from '../../test/renderKorean';
import Exercise from './Exercise';

describe('filterable-list 미션', () => {
  test('상품 이름으로 검색한다', async () => {
    const user = userEvent.setup();

    render(<Exercise />);

    await user.type(
      screen.getByRole('searchbox', { name: /^(?:search items|상품 검색)$/i }),
      'mug'
    );

    expect(screen.getByText('Trail Mug')).toBeInTheDocument();
    expect(screen.queryByText('Atlas Jacket')).not.toBeInTheDocument();
    expect(screen.queryByText('Field Notebook')).not.toBeInTheDocument();
  });

  test('카테고리별로 필터링한다', async () => {
    const user = userEvent.setup();

    render(<Exercise />);

    await user.selectOptions(
      screen.getByLabelText(/(?:category|카테고리)/i),
      'clothing'
    );

    expect(screen.getByText('Atlas Jacket')).toBeInTheDocument();
    expect(screen.queryByText('Trail Mug')).not.toBeInTheDocument();
    expect(screen.queryByText('Field Notebook')).not.toBeInTheDocument();
  });

  test('결과가 없으면 빈 상태를 표시한다', async () => {
    const user = userEvent.setup();

    render(<Exercise />);

    await user.type(
      screen.getByRole('searchbox', { name: /^(?:search items|상품 검색)$/i }),
      'zzzz'
    );

    expect(
      screen.getByText(/(?:no items match|일치하는 상품이 없습니다)/i)
    ).toBeInTheDocument();
  });
});

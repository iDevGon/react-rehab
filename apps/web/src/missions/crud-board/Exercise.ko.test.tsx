import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, test } from 'vitest';
import { renderKorean as render } from '../../test/renderKorean';
import Exercise from './Exercise';

describe('crud-board 미션', () => {
  test('새 카드를 추가한다', async () => {
    const user = userEvent.setup();

    render(<Exercise />);

    await user.type(
      screen.getByLabelText(/(?:^card title$|^카드 제목$)/i),
      'Ship starter'
    );
    await user.click(
      screen.getByRole('button', { name: /(?:add card|카드 추가)/i })
    );

    expect(
      screen.getByRole('button', { name: 'Ship starter' })
    ).toBeInTheDocument();
  });

  test('카드를 선택하고 수정한다', async () => {
    const user = userEvent.setup();

    render(<Exercise />);

    await user.click(
      screen.getByRole('button', { name: 'Write mission tests' })
    );

    expect(
      screen.getByLabelText(/(?:selected card title|선택한 카드 제목)/i)
    ).toHaveValue('Write mission tests');

    await user.clear(
      screen.getByLabelText(/(?:selected card title|선택한 카드 제목)/i)
    );
    await user.type(
      screen.getByLabelText(/(?:selected card title|선택한 카드 제목)/i),
      'Write meaningful tests'
    );
    await user.click(
      screen.getByRole('button', { name: /(?:save changes|변경사항 저장)/i })
    );

    expect(
      screen.getByRole('button', { name: 'Write meaningful tests' })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: 'Write mission tests' })
    ).not.toBeInTheDocument();
  });

  test('선택한 카드를 삭제한다', async () => {
    const user = userEvent.setup();

    render(<Exercise />);

    await user.click(
      screen.getByRole('button', { name: 'Write mission tests' })
    );
    await user.click(
      screen.getByRole('button', {
        name: /(?:delete selected|선택한 카드 삭제)/i
      })
    );

    expect(
      screen.queryByRole('button', { name: 'Write mission tests' })
    ).not.toBeInTheDocument();
    expect(
      screen.getByText(/(?:no card selected|선택한 카드 없음)/i)
    ).toBeInTheDocument();
  });

  test('카드를 삭제하지 않고 선택을 해제한다', async () => {
    const user = userEvent.setup();

    render(<Exercise />);

    await user.click(screen.getByRole('button', { name: 'Review behavior' }));
    expect(
      screen.getByLabelText(/(?:selected card title|선택한 카드 제목)/i)
    ).toHaveValue('Review behavior');

    await user.click(
      screen.getByRole('button', { name: /(?:clear selection|선택 해제)/i })
    );

    expect(
      screen.getByLabelText(/(?:selected card title|선택한 카드 제목)/i)
    ).toHaveValue('');
    expect(
      screen.getByRole('button', { name: 'Review behavior' })
    ).toBeInTheDocument();
  });
});

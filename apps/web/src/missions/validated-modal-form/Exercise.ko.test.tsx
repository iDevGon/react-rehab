import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, test } from 'vitest';
import { renderKorean as render } from '../../test/renderKorean';
import Exercise from './Exercise';

function dateOffset(days: number) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

describe('validated-modal-form 미션', () => {
  test('연락처 추가 모달을 연다', async () => {
    const user = userEvent.setup();

    render(<Exercise />);

    await user.click(
      screen.getByRole('button', { name: /(?:add contact|연락처 추가)/i })
    );

    expect(
      screen.getByRole('dialog', { name: /(?:new contact|새 연락처)/i })
    ).toBeInTheDocument();
  });

  test('Escape로 모달을 닫는다', async () => {
    const user = userEvent.setup();

    render(<Exercise />);

    await user.click(
      screen.getByRole('button', { name: /(?:add contact|연락처 추가)/i })
    );
    expect(
      screen.getByRole('dialog', { name: /(?:new contact|새 연락처)/i })
    ).toBeInTheDocument();

    await user.keyboard('{Escape}');

    expect(
      screen.queryByRole('dialog', { name: /(?:new contact|새 연락처)/i })
    ).not.toBeInTheDocument();
  });

  test('모든 필수 항목의 오류를 표시한다', async () => {
    const user = userEvent.setup();

    render(<Exercise />);

    await user.click(
      screen.getByRole('button', { name: /(?:add contact|연락처 추가)/i })
    );
    await user.click(
      screen.getByRole('button', { name: /(?:save contact|연락처 저장)/i })
    );

    expect(
      screen.getByText(/(?:name is required|이름을 입력하세요)/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/(?:email is required|이메일을 입력하세요)/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/(?:role is required|직무를 선택하세요)/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/(?:start date is required|시작일을 입력하세요)/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        /(?:invitation consent is required|초대 메일 발송에 동의하세요)/i
      )
    ).toBeInTheDocument();
  });

  test('이름 길이, 이메일 형식, 과거 날짜를 검증한다', async () => {
    const user = userEvent.setup();

    render(<Exercise />);

    await user.click(
      screen.getByRole('button', { name: /(?:add contact|연락처 추가)/i })
    );
    await user.type(screen.getByLabelText(/(?:^name$|^이름$)/i), ' M ');
    await user.type(
      screen.getByLabelText(/(?:^email$|^이메일$)/i),
      'not-an-email'
    );
    await user.type(
      screen.getByLabelText(/(?:start date|시작일)/i),
      dateOffset(-1)
    );
    await user.click(
      screen.getByRole('button', { name: /(?:save contact|연락처 저장)/i })
    );

    expect(
      screen.getByText(
        /(?:name must be at least 2 characters|이름은 2자 이상이어야 합니다)/i
      )
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        /(?:enter a valid email address|올바른 이메일 주소를 입력하세요)/i
      )
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        /(?:start date cannot be in the past|시작일은 과거일 수 없습니다)/i
      )
    ).toBeInTheDocument();
  });

  test('유효해진 필드의 오류만 지운다', async () => {
    const user = userEvent.setup();

    render(<Exercise />);

    await user.click(
      screen.getByRole('button', { name: /(?:add contact|연락처 추가)/i })
    );
    await user.click(
      screen.getByRole('button', { name: /(?:save contact|연락처 저장)/i })
    );
    await user.type(screen.getByLabelText(/(?:^name$|^이름$)/i), 'Mina Park');

    expect(
      screen.queryByText(/(?:name is required|이름을 입력하세요)/i)
    ).not.toBeInTheDocument();
    expect(
      screen.getByText(/(?:email is required|이메일을 입력하세요)/i)
    ).toBeInTheDocument();
  });

  test('저장한 연락처의 직무와 시작일을 표시한다', async () => {
    const user = userEvent.setup();
    const startDate = dateOffset(1);

    render(<Exercise />);

    await user.click(
      screen.getByRole('button', { name: /(?:add contact|연락처 추가)/i })
    );
    await user.type(screen.getByLabelText(/(?:^name$|^이름$)/i), 'Mina Park');
    await user.type(
      screen.getByLabelText(/(?:^email$|^이메일$)/i),
      'mina@example.com'
    );
    await user.selectOptions(
      screen.getByLabelText(/(?:role|직무)/i),
      'Engineer'
    );
    await user.type(screen.getByLabelText(/(?:start date|시작일)/i), startDate);
    await user.click(
      screen.getByRole('checkbox', {
        name: /(?:send invitation email|초대 메일 발송)/i
      })
    );
    await user.click(
      screen.getByRole('button', { name: /(?:save contact|연락처 저장)/i })
    );

    expect(screen.getByText('Mina Park')).toBeInTheDocument();
    expect(screen.getByText('mina@example.com')).toBeInTheDocument();
    expect(screen.getByText('Engineer')).toBeInTheDocument();
    expect(screen.getByText(startDate)).toBeInTheDocument();
    expect(
      screen.queryByRole('dialog', { name: /(?:new contact|새 연락처)/i })
    ).not.toBeInTheDocument();
  });

  test('이미 저장한 이메일의 중복 제출을 거부한다', async () => {
    const user = userEvent.setup();
    const startDate = dateOffset(1);

    render(<Exercise />);

    await user.click(
      screen.getByRole('button', { name: /(?:add contact|연락처 추가)/i })
    );
    await user.type(screen.getByLabelText(/(?:^name$|^이름$)/i), 'Mina Park');
    await user.type(
      screen.getByLabelText(/(?:^email$|^이메일$)/i),
      'mina@example.com'
    );
    await user.selectOptions(
      screen.getByLabelText(/(?:role|직무)/i),
      'Engineer'
    );
    await user.type(screen.getByLabelText(/(?:start date|시작일)/i), startDate);
    await user.click(
      screen.getByRole('checkbox', {
        name: /(?:send invitation email|초대 메일 발송)/i
      })
    );
    await user.click(
      screen.getByRole('button', { name: /(?:save contact|연락처 저장)/i })
    );

    await user.click(
      screen.getByRole('button', { name: /(?:add contact|연락처 추가)/i })
    );
    await user.type(screen.getByLabelText(/(?:^name$|^이름$)/i), 'Mina Again');
    await user.type(
      screen.getByLabelText(/(?:^email$|^이메일$)/i),
      'mina@example.com'
    );
    await user.selectOptions(screen.getByLabelText(/(?:role|직무)/i), 'PM');
    await user.type(
      screen.getByLabelText(/(?:start date|시작일)/i),
      dateOffset(2)
    );
    await user.click(
      screen.getByRole('checkbox', {
        name: /(?:send invitation email|초대 메일 발송)/i
      })
    );
    await user.click(
      screen.getByRole('button', { name: /(?:save contact|연락처 저장)/i })
    );

    expect(
      screen.getByText(/(?:email already exists|이미 등록된 이메일입니다)/i)
    ).toBeInTheDocument();
    expect(
      screen.getByRole('dialog', { name: /(?:new contact|새 연락처)/i })
    ).toBeInTheDocument();
  });
});

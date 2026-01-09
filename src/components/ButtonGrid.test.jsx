import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import ButtonGrid from './ButtonGrid';

describe('ButtonGrid', () => {
  it('renders all digit buttons 0-9', () => {
    render(<ButtonGrid onButtonClick={() => {}} />);

    for (let i = 0; i <= 9; i++) {
      expect(screen.getByRole('button', { name: String(i) })).toBeInTheDocument();
    }
  });

  it('renders decimal point button', () => {
    render(<ButtonGrid onButtonClick={() => {}} />);

    expect(screen.getByRole('button', { name: '.' })).toBeInTheDocument();
  });

  it('renders exactly 11 buttons (0-9 and decimal)', () => {
    render(<ButtonGrid onButtonClick={() => {}} />);

    const buttons = screen.getAllByRole('button');
    expect(buttons).toHaveLength(11);
  });

  it('calls onButtonClick with correct digit when clicked', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(<ButtonGrid onButtonClick={handleClick} />);

    await user.click(screen.getByRole('button', { name: '5' }));
    expect(handleClick).toHaveBeenCalledWith('5');

    await user.click(screen.getByRole('button', { name: '.' }));
    expect(handleClick).toHaveBeenCalledWith('.');
  });
});

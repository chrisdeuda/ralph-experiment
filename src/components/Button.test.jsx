import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import Button from './Button';

describe('Button', () => {
  it('renders the label', () => {
    render(<Button label="5" onClick={() => {}} />);
    expect(screen.getByRole('button', { name: '5' })).toBeInTheDocument();
  });

  it('fires onClick when clicked', async () => {
    const handleClick = vi.fn();
    const user = userEvent.setup();

    render(<Button label="7" onClick={handleClick} />);

    await user.click(screen.getByRole('button', { name: '7' }));

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('renders different labels correctly', () => {
    const { rerender } = render(<Button label="+" onClick={() => {}} />);
    expect(screen.getByRole('button', { name: '+' })).toBeInTheDocument();

    rerender(<Button label="=" onClick={() => {}} />);
    expect(screen.getByRole('button', { name: '=' })).toBeInTheDocument();
  });
});

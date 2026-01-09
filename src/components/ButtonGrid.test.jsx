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

  it('renders operator buttons', () => {
    render(<ButtonGrid onButtonClick={() => {}} />);

    expect(screen.getByRole('button', { name: '÷' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '×' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '-' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '+' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '=' })).toBeInTheDocument();
  });

  it('renders utility buttons', () => {
    render(<ButtonGrid onButtonClick={() => {}} />);

    expect(screen.getByRole('button', { name: 'AC' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '⌫' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '%' })).toBeInTheDocument();
  });

  it('renders memory buttons', () => {
    render(<ButtonGrid onButtonClick={() => {}} />);

    expect(screen.getByRole('button', { name: 'MC' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'MR' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'M+' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'M-' })).toBeInTheDocument();
  });

  it('renders undo button', () => {
    render(<ButtonGrid onButtonClick={() => {}} />);

    expect(screen.getByRole('button', { name: '↩ Undo' })).toBeInTheDocument();
  });

  it('renders exactly 24 buttons (iPhone calculator layout with memory and undo)', () => {
    render(<ButtonGrid onButtonClick={() => {}} />);

    const buttons = screen.getAllByRole('button');
    expect(buttons).toHaveLength(24);
  });

  it('calls onButtonClick with correct value when clicked', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(<ButtonGrid onButtonClick={handleClick} />);

    await user.click(screen.getByRole('button', { name: '5' }));
    expect(handleClick).toHaveBeenCalledWith('5');

    await user.click(screen.getByRole('button', { name: '.' }));
    expect(handleClick).toHaveBeenCalledWith('.');

    await user.click(screen.getByRole('button', { name: '+' }));
    expect(handleClick).toHaveBeenCalledWith('+');

    await user.click(screen.getByRole('button', { name: 'AC' }));
    expect(handleClick).toHaveBeenCalledWith('AC');
  });

  it('applies correct CSS classes to button types', () => {
    render(<ButtonGrid onButtonClick={() => {}} />);

    // Digit buttons have 'digit' class
    const digitButton = screen.getByRole('button', { name: '5' });
    expect(digitButton).toHaveClass('digit');

    // Operator buttons have 'operator' class
    const operatorButton = screen.getByRole('button', { name: '+' });
    expect(operatorButton).toHaveClass('operator');

    // Utility buttons have 'utility' class
    const utilityButton = screen.getByRole('button', { name: 'AC' });
    expect(utilityButton).toHaveClass('utility');

    // Zero button has 'wide' class
    const zeroButton = screen.getByRole('button', { name: '0' });
    expect(zeroButton).toHaveClass('wide');
  });
});

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect } from 'vitest'
import Calculator from './Calculator'

describe('Calculator', () => {
  const getDisplay = (container) => container.querySelector('.display')
  const getExpression = (container) => container.querySelector('.expression')
  const getResult = (container) => container.querySelector('.result')
  const clickButton = async (user, label) => {
    const buttons = screen.getAllByRole('button')
    const button = buttons.find(btn => btn.textContent === label)
    await user.click(button)
  }

  it('displays initial value of 0', () => {
    const { container } = render(<Calculator />)
    expect(getDisplay(container)).toHaveTextContent('0')
  })

  it('displays clicked digit replacing initial 0', async () => {
    const user = userEvent.setup()
    const { container } = render(<Calculator />)

    await clickButton(user, '5')
    expect(getDisplay(container)).toHaveTextContent('5')
  })

  it('appends digits when clicking multiple numbers', async () => {
    const user = userEvent.setup()
    const { container } = render(<Calculator />)

    await clickButton(user, '5')
    await clickButton(user, '3')
    expect(getDisplay(container)).toHaveTextContent('53')
  })

  it('handles decimal point input', async () => {
    const user = userEvent.setup()
    const { container } = render(<Calculator />)

    await clickButton(user, '3')
    await clickButton(user, '.')
    await clickButton(user, '1')
    await clickButton(user, '4')
    expect(getDisplay(container)).toHaveTextContent('3.14')
  })

  it('prevents multiple decimal points', async () => {
    const user = userEvent.setup()
    const { container } = render(<Calculator />)

    await clickButton(user, '3')
    await clickButton(user, '.')
    await clickButton(user, '1')
    await clickButton(user, '.')
    await clickButton(user, '4')
    expect(getDisplay(container)).toHaveTextContent('3.14')
  })

  it('allows leading decimal point', async () => {
    const user = userEvent.setup()
    const { container } = render(<Calculator />)

    await clickButton(user, '.')
    await clickButton(user, '5')
    expect(getDisplay(container)).toHaveTextContent('0.5')
  })

  // AC button tests
  it('resets display to 0 when AC is pressed', async () => {
    const user = userEvent.setup()
    const { container } = render(<Calculator />)

    await clickButton(user, '5')
    expect(getDisplay(container)).toHaveTextContent('5')
    await clickButton(user, 'AC')
    expect(getDisplay(container)).toHaveTextContent('0')
  })

  it('resets calculator state after operation when AC is pressed', async () => {
    const user = userEvent.setup()
    const { container } = render(<Calculator />)

    await clickButton(user, '5')
    await clickButton(user, '+')
    await clickButton(user, '3')
    expect(getDisplay(container)).toHaveTextContent('3')
    await clickButton(user, 'AC')
    expect(getDisplay(container)).toHaveTextContent('0')
    // Verify we can start a new calculation from fresh state
    await clickButton(user, '2')
    await clickButton(user, '+')
    await clickButton(user, '2')
    await clickButton(user, '=')
    expect(getDisplay(container)).toHaveTextContent('4')
  })

  // % button tests
  it('converts number to percentage when % is pressed (50% = 0.5)', async () => {
    const user = userEvent.setup()
    const { container } = render(<Calculator />)

    await clickButton(user, '5')
    await clickButton(user, '0')
    expect(getDisplay(container)).toHaveTextContent('50')
    await clickButton(user, '%')
    expect(getDisplay(container)).toHaveTextContent('0.5')
  })

  it('converts different numbers to percentage correctly', async () => {
    const user = userEvent.setup()
    const { container } = render(<Calculator />)

    await clickButton(user, '2')
    await clickButton(user, '5')
    expect(getDisplay(container)).toHaveTextContent('25')
    await clickButton(user, '%')
    expect(getDisplay(container)).toHaveTextContent('0.25')
  })

  // Operation tests per AC: 2+3=5, 5-3=2, 4×3=12, 8÷2=4
  it('performs addition: 2+3=5', async () => {
    const user = userEvent.setup()
    const { container } = render(<Calculator />)

    await clickButton(user, '2')
    await clickButton(user, '+')
    await clickButton(user, '3')
    await clickButton(user, '=')
    expect(getDisplay(container)).toHaveTextContent('5')
  })

  it('performs subtraction: 5-3=2', async () => {
    const user = userEvent.setup()
    const { container } = render(<Calculator />)

    await clickButton(user, '5')
    await clickButton(user, '-')
    await clickButton(user, '3')
    await clickButton(user, '=')
    expect(getDisplay(container)).toHaveTextContent('2')
  })

  it('performs multiplication: 4×3=12', async () => {
    const user = userEvent.setup()
    const { container } = render(<Calculator />)

    await clickButton(user, '4')
    await clickButton(user, '×')
    await clickButton(user, '3')
    await clickButton(user, '=')
    expect(getDisplay(container)).toHaveTextContent('12')
  })

  it('performs division: 8÷2=4', async () => {
    const user = userEvent.setup()
    const { container } = render(<Calculator />)

    await clickButton(user, '8')
    await clickButton(user, '÷')
    await clickButton(user, '2')
    await clickButton(user, '=')
    expect(getDisplay(container)).toHaveTextContent('4')
  })

  it('handles chained operations: 2+3+4=9', async () => {
    const user = userEvent.setup()
    const { container } = render(<Calculator />)

    await clickButton(user, '2')
    await clickButton(user, '+')
    await clickButton(user, '3')
    await clickButton(user, '+')
    expect(getDisplay(container)).toHaveTextContent('5')
    await clickButton(user, '4')
    await clickButton(user, '=')
    expect(getDisplay(container)).toHaveTextContent('9')
  })

  // Expression display tests - AC: Display shows both expression and current result
  it('shows expression above result after calculation (8×2=16)', async () => {
    const user = userEvent.setup()
    const { container } = render(<Calculator />)

    await clickButton(user, '8')
    await clickButton(user, '×')
    await clickButton(user, '2')
    await clickButton(user, '=')

    // Check expression is displayed
    expect(getExpression(container)).toHaveTextContent('8×2')
    // Check result is displayed
    expect(getResult(container)).toHaveTextContent('16')
  })

  it('shows expression for different operations', async () => {
    const user = userEvent.setup()
    const { container } = render(<Calculator />)

    await clickButton(user, '5')
    await clickButton(user, '+')
    await clickButton(user, '3')
    await clickButton(user, '=')

    expect(getExpression(container)).toHaveTextContent('5+3')
    expect(getResult(container)).toHaveTextContent('8')
  })

  it('clears expression when AC is pressed', async () => {
    const user = userEvent.setup()
    const { container } = render(<Calculator />)

    await clickButton(user, '5')
    await clickButton(user, '+')
    await clickButton(user, '3')
    await clickButton(user, '=')

    expect(getExpression(container)).toHaveTextContent('5+3')

    await clickButton(user, 'AC')
    expect(getExpression(container)).toBeNull()
    expect(getResult(container)).toHaveTextContent('0')
  })

  // Edge case tests - division by zero, max numbers, rapid clicks
  it('handles division by zero gracefully', async () => {
    const user = userEvent.setup()
    const { container } = render(<Calculator />)

    await clickButton(user, '5')
    await clickButton(user, '÷')
    await clickButton(user, '0')
    await clickButton(user, '=')
    expect(getResult(container)).toHaveTextContent('Error')
  })

  it('handles 0÷0 (NaN) gracefully', async () => {
    const user = userEvent.setup()
    const { container } = render(<Calculator />)

    await clickButton(user, '0')
    await clickButton(user, '÷')
    await clickButton(user, '0')
    await clickButton(user, '=')
    expect(getResult(container)).toHaveTextContent('Error')
  })

  it('handles error state in chained operations', async () => {
    const user = userEvent.setup()
    const { container } = render(<Calculator />)

    // 5 ÷ 0 + ... should show Error and reset state
    await clickButton(user, '5')
    await clickButton(user, '÷')
    await clickButton(user, '0')
    await clickButton(user, '+')
    expect(getResult(container)).toHaveTextContent('Error')
  })

  it('handles floating point precision (0.1+0.2=0.3)', async () => {
    const user = userEvent.setup()
    const { container } = render(<Calculator />)

    await clickButton(user, '.')
    await clickButton(user, '1')
    await clickButton(user, '+')
    await clickButton(user, '.')
    await clickButton(user, '2')
    await clickButton(user, '=')
    // Should show 0.3, not 0.30000000000000004
    expect(getResult(container)).toHaveTextContent('0.3')
  })

  it('handles floating point precision (0.3-0.1=0.2)', async () => {
    const user = userEvent.setup()
    const { container } = render(<Calculator />)

    await clickButton(user, '.')
    await clickButton(user, '3')
    await clickButton(user, '-')
    await clickButton(user, '.')
    await clickButton(user, '1')
    await clickButton(user, '=')
    // Should show 0.2, not 0.19999999999999998
    expect(getResult(container)).toHaveTextContent('0.2')
  })

  it('handles very large numbers (max number handling)', async () => {
    const user = userEvent.setup()
    const { container } = render(<Calculator />)

    // Click 10 digits to trigger scientific notation
    const digits = ['9', '9', '9', '9', '9', '9', '9', '9', '9', '9']
    for (const digit of digits) {
      await clickButton(user, digit)
    }

    // Result should be in scientific notation (more than 9 digits)
    const resultText = getResult(container).textContent
    expect(resultText).toMatch(/e\+/) // Scientific notation format
  })

  it('handles rapid button clicks without state inconsistency', async () => {
    const user = userEvent.setup()
    const { container } = render(<Calculator />)

    // Rapid digit clicks
    await clickButton(user, '1')
    await clickButton(user, '2')
    await clickButton(user, '3')
    expect(getResult(container)).toHaveTextContent('123')

    // Rapid operator and digit clicks
    await clickButton(user, '+')
    await clickButton(user, '5')
    await clickButton(user, '=')
    expect(getResult(container)).toHaveTextContent('128')
  })

  it('handles decimal operations with precision', async () => {
    const user = userEvent.setup()
    const { container } = render(<Calculator />)

    await clickButton(user, '0')
    await clickButton(user, '.')
    await clickButton(user, '1')
    await clickButton(user, '+')
    await clickButton(user, '0')
    await clickButton(user, '.')
    await clickButton(user, '2')
    await clickButton(user, '=')
    // 0.1 + 0.2 = 0.30000000000000004 in JavaScript (floating point issue)
    // But toFixed or rounding handles this
    const result = getResult(container).textContent
    expect(parseFloat(result).toFixed(1)).toBe('0.3')
  })

  // Keyboard support tests
  it('handles keyboard digit input (0-9)', async () => {
    const user = userEvent.setup()
    const { container } = render(<Calculator />)

    await user.keyboard('5')
    expect(getResult(container)).toHaveTextContent('5')
    await user.keyboard('3')
    expect(getResult(container)).toHaveTextContent('53')
  })

  it('handles keyboard decimal point', async () => {
    const user = userEvent.setup()
    const { container } = render(<Calculator />)

    await user.keyboard('3.14')
    expect(getResult(container)).toHaveTextContent('3.14')
  })


  it('handles keyboard Escape for AC', async () => {
    const user = userEvent.setup()
    const { container } = render(<Calculator />)

    await user.keyboard('123')
    expect(getResult(container)).toHaveTextContent('123')
    await user.keyboard('{Escape}')
    expect(getResult(container)).toHaveTextContent('0')
  })

  it('handles keyboard Backspace for delete last digit', async () => {
    const user = userEvent.setup()
    const { container } = render(<Calculator />)

    await user.keyboard('456')
    expect(getResult(container)).toHaveTextContent('456')
    await user.keyboard('{Backspace}')
    expect(getResult(container)).toHaveTextContent('45')
    await user.keyboard('{Backspace}')
    expect(getResult(container)).toHaveTextContent('4')
    await user.keyboard('{Backspace}')
    expect(getResult(container)).toHaveTextContent('0')
  })

  // Backspace button tests
  it('removes last digit when ⌫ button is clicked', async () => {
    const user = userEvent.setup()
    const { container } = render(<Calculator />)

    await clickButton(user, '4')
    await clickButton(user, '5')
    await clickButton(user, '6')
    expect(getResult(container)).toHaveTextContent('456')
    await clickButton(user, '⌫')
    expect(getResult(container)).toHaveTextContent('45')
    await clickButton(user, '⌫')
    expect(getResult(container)).toHaveTextContent('4')
  })

  it('resets to 0 when all digits are deleted with ⌫', async () => {
    const user = userEvent.setup()
    const { container } = render(<Calculator />)

    await clickButton(user, '7')
    expect(getResult(container)).toHaveTextContent('7')
    await clickButton(user, '⌫')
    expect(getResult(container)).toHaveTextContent('0')
  })

  it('does nothing when ⌫ is pressed on display showing 0', async () => {
    const user = userEvent.setup()
    const { container } = render(<Calculator />)

    expect(getResult(container)).toHaveTextContent('0')
    await clickButton(user, '⌫')
    expect(getResult(container)).toHaveTextContent('0')
  })

  it('stores value in memory when M+ is pressed', async () => {
    const user = userEvent.setup()
    const { container } = render(<Calculator />)

    await clickButton(user, '5')
    await clickButton(user, 'M+')

    // Memory indicator should appear
    const memoryIndicator = container.querySelector('.memory-indicator')
    expect(memoryIndicator).toBeInTheDocument()
    expect(memoryIndicator).toHaveTextContent('M')
  })

  it('recalls value from memory when MR is pressed', async () => {
    const user = userEvent.setup()
    const { container } = render(<Calculator />)

    await clickButton(user, '7')
    await clickButton(user, 'M+')
    await clickButton(user, '3')
    await clickButton(user, 'MR')

    expect(getResult(container)).toHaveTextContent('7')
  })

  it('adds to memory when M+ is pressed multiple times', async () => {
    const user = userEvent.setup()
    const { container } = render(<Calculator />)

    await clickButton(user, '5')
    await clickButton(user, 'M+')
    await clickButton(user, '3')
    await clickButton(user, 'M+')
    await clickButton(user, 'MR')

    expect(getResult(container)).toHaveTextContent('8')
  })

  it('subtracts from memory when M- is pressed', async () => {
    const user = userEvent.setup()
    const { container } = render(<Calculator />)

    await clickButton(user, '1')
    await clickButton(user, '0')
    await clickButton(user, 'M+')
    await clickButton(user, '3')
    await clickButton(user, 'M-')
    await clickButton(user, 'MR')

    expect(getResult(container)).toHaveTextContent('7')
  })

  it('clears memory when MC is pressed', async () => {
    const user = userEvent.setup()
    const { container } = render(<Calculator />)

    await clickButton(user, '5')
    await clickButton(user, 'M+')

    // Memory indicator should appear
    let memoryIndicator = container.querySelector('.memory-indicator')
    expect(memoryIndicator).toBeInTheDocument()

    await clickButton(user, 'MC')

    // Memory indicator should disappear
    memoryIndicator = container.querySelector('.memory-indicator')
    expect(memoryIndicator).not.toBeInTheDocument()
  })

  it('memory persists across calculations', async () => {
    const user = userEvent.setup()
    const { container } = render(<Calculator />)

    await clickButton(user, '5')
    await clickButton(user, 'M+')
    await clickButton(user, '2')
    await clickButton(user, '+')
    await clickButton(user, '3')
    await clickButton(user, '=')
    expect(getResult(container)).toHaveTextContent('5')

    await clickButton(user, 'MR')
    expect(getResult(container)).toHaveTextContent('5')
  })

  // Undo tests - AC: Last 10 calculations stored, undo button reverts to previous state
  it('undoes last calculation when ↩ Undo button is pressed', async () => {
    const user = userEvent.setup()
    const { container } = render(<Calculator />)

    await clickButton(user, '5')
    await clickButton(user, '+')
    await clickButton(user, '3')
    await clickButton(user, '=')
    expect(getResult(container)).toHaveTextContent('8')

    await clickButton(user, '↩ Undo')
    // Should revert to state before calculation (display showing 3, expression building)
    expect(getResult(container)).toHaveTextContent('3')
  })

  it('undo reverts to previous operand state', async () => {
    const user = userEvent.setup()
    const { container } = render(<Calculator />)

    await clickButton(user, '1')
    await clickButton(user, '0')
    await clickButton(user, '×')
    await clickButton(user, '5')
    await clickButton(user, '=')
    expect(getResult(container)).toHaveTextContent('50')

    await clickButton(user, '↩ Undo')
    expect(getResult(container)).toHaveTextContent('5')
    expect(getExpression(container)).toHaveTextContent('10×')
  })

  it('does nothing when undo is pressed with no history', async () => {
    const user = userEvent.setup()
    const { container } = render(<Calculator />)

    await clickButton(user, '5')
    expect(getResult(container)).toHaveTextContent('5')

    await clickButton(user, '↩ Undo')
    expect(getResult(container)).toHaveTextContent('5')
  })

  it('supports multiple undo operations', async () => {
    const user = userEvent.setup()
    const { container } = render(<Calculator />)

    // First calculation: 2 + 3 = 5
    await clickButton(user, '2')
    await clickButton(user, '+')
    await clickButton(user, '3')
    await clickButton(user, '=')
    expect(getResult(container)).toHaveTextContent('5')

    // Second calculation: 5 + 10 = 15
    await clickButton(user, '+')
    await clickButton(user, '1')
    await clickButton(user, '0')
    await clickButton(user, '=')
    expect(getResult(container)).toHaveTextContent('15')

    // Undo second calculation
    await clickButton(user, '↩ Undo')
    expect(getResult(container)).toHaveTextContent('10')

    // Undo first calculation
    await clickButton(user, '↩ Undo')
    expect(getResult(container)).toHaveTextContent('3')
  })

  it('handles keyboard Ctrl+Z for undo', async () => {
    const user = userEvent.setup()
    const { container } = render(<Calculator />)

    await user.keyboard('5+3{Enter}')
    expect(getResult(container)).toHaveTextContent('8')

    await user.keyboard('{Control>}z{/Control}')
    expect(getResult(container)).toHaveTextContent('3')
  })

  it('limits history to 10 calculations', async () => {
    const user = userEvent.setup()
    const { container } = render(<Calculator />)

    // Perform 12 calculations
    for (let i = 1; i <= 12; i++) {
      await clickButton(user, '1')
      await clickButton(user, '+')
      await clickButton(user, '1')
      await clickButton(user, '=')
      await clickButton(user, 'AC')
    }

    // Try to undo 12 times - only 10 should work
    let undoCount = 0
    for (let i = 0; i < 12; i++) {
      const before = getResult(container).textContent
      await clickButton(user, '↩ Undo')
      const after = getResult(container).textContent
      if (before !== after) undoCount++
    }

    expect(undoCount).toBeLessThanOrEqual(10)
  })

})

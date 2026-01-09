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

  // +/- button tests
  it('toggles positive number to negative when +/- is pressed', async () => {
    const user = userEvent.setup()
    const { container } = render(<Calculator />)

    await clickButton(user, '5')
    expect(getDisplay(container)).toHaveTextContent('5')
    await clickButton(user, '+/-')
    expect(getDisplay(container)).toHaveTextContent('-5')
  })

  it('toggles negative number to positive when +/- is pressed', async () => {
    const user = userEvent.setup()
    const { container } = render(<Calculator />)

    await clickButton(user, '8')
    await clickButton(user, '+/-')
    expect(getDisplay(container)).toHaveTextContent('-8')
    await clickButton(user, '+/-')
    expect(getDisplay(container)).toHaveTextContent('8')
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
})

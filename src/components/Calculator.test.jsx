import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect } from 'vitest'
import Calculator from './Calculator'

describe('Calculator', () => {
  const getDisplay = (container) => container.querySelector('.display')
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
})

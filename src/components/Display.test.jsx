import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Display from './Display'

describe('Display', () => {
  it('renders the passed value', () => {
    render(<Display value="123" />)
    expect(screen.getByText('123')).toBeInTheDocument()
  })

  it('renders initial value of 0', () => {
    render(<Display value="0" />)
    expect(screen.getByText('0')).toBeInTheDocument()
  })

  it('formats numbers with more than 9 digits to scientific notation', () => {
    render(<Display value="1000000000" />)
    const result = screen.getByText(/e\+/)
    expect(result).toBeInTheDocument()
    expect(result.textContent).toMatch(/1\.00e\+9/)
  })

  it('handles long decimal numbers with scientific notation', () => {
    render(<Display value="999999999.99" />)
    const result = screen.getByText(/e\+/)
    expect(result).toBeInTheDocument()
  })

  it('keeps numbers with 9 or fewer digits as normal', () => {
    render(<Display value="123456789" />)
    expect(screen.getByText('123456789')).toBeInTheDocument()
  })

  it('renders expression above result', () => {
    const { container } = render(<Display value="5" expression="2+3" />)
    const expression = container.querySelector('.expression')
    const result = container.querySelector('.result')
    expect(expression.textContent).toBe('2+3')
    expect(result.textContent).toBe('5')
  })

  it('shows memory indicator when hasMemory is true', () => {
    const { container } = render(<Display value="5" hasMemory={true} />)
    const memoryIndicator = container.querySelector('.memory-indicator')
    expect(memoryIndicator).toBeInTheDocument()
    expect(memoryIndicator.textContent).toBe('M')
  })

  it('does not show memory indicator when hasMemory is false', () => {
    const { container } = render(<Display value="5" hasMemory={false} />)
    const memoryIndicator = container.querySelector('.memory-indicator')
    expect(memoryIndicator).not.toBeInTheDocument()
  })
})

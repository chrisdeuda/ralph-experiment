import { useState, useEffect } from 'react'
import Display from './Display'
import ButtonGrid from './ButtonGrid'

function Calculator() {
  const [displayValue, setDisplayValue] = useState('0')
  const [firstOperand, setFirstOperand] = useState(null)
  const [operator, setOperator] = useState(null)
  const [waitingForSecondOperand, setWaitingForSecondOperand] = useState(false)
  const [expression, setExpression] = useState('')
  const [memoryValue, setMemoryValue] = useState(0)

  const calculate = (first, second, op) => {
    switch (op) {
      case '+': return first + second
      case '-': return first - second
      case '×': return first * second
      case '÷': return second !== 0 ? first / second : 'Error'
      default: return second
    }
  }

  const handleBackspace = () => {
    setDisplayValue((prev) => {
      if (prev === '0') return '0'
      const updated = prev.slice(0, -1)
      return updated === '' ? '0' : updated
    })
  }

  const handleMemoryClear = () => {
    setMemoryValue(0)
  }

  const handleMemoryRecall = () => {
    setDisplayValue(String(memoryValue))
    setWaitingForSecondOperand(true)
  }

  const handleMemoryAdd = () => {
    const currentValue = parseFloat(displayValue)
    setMemoryValue((prev) => prev + currentValue)
    setWaitingForSecondOperand(true)
  }

  const handleMemorySubtract = () => {
    const currentValue = parseFloat(displayValue)
    setMemoryValue((prev) => prev - currentValue)
    setWaitingForSecondOperand(true)
  }

  const handleButtonClick = (value) => {
    // Handle memory functions
    if (value === 'MC') {
      handleMemoryClear()
      return
    }

    if (value === 'MR') {
      handleMemoryRecall()
      return
    }

    if (value === 'M+') {
      handleMemoryAdd()
      return
    }

    if (value === 'M-') {
      handleMemorySubtract()
      return
    }

    // Handle backspace/delete
    if (value === '⌫') {
      handleBackspace()
      return
    }

    // Handle AC (All Clear)
    if (value === 'AC') {
      setDisplayValue('0')
      setFirstOperand(null)
      setOperator(null)
      setWaitingForSecondOperand(false)
      setExpression('')
      return
    }

    // Handle +/- (toggle sign)
    if (value === '+/-') {
      setDisplayValue((prev) => {
        const num = parseFloat(prev)
        return String(num * -1)
      })
      return
    }

    // Handle % (percentage)
    if (value === '%') {
      setDisplayValue((prev) => {
        const num = parseFloat(prev)
        return String(num / 100)
      })
      return
    }

    // Handle operators
    if (['+', '-', '×', '÷'].includes(value)) {
      const currentValue = parseFloat(displayValue)

      if (firstOperand === null) {
        setFirstOperand(currentValue)
        setExpression(`${displayValue}${value}`)
      } else if (operator) {
        const result = calculate(firstOperand, currentValue, operator)
        setDisplayValue(String(result))
        setFirstOperand(result)
        setExpression(`${result}${value}`)
      }

      setOperator(value)
      setWaitingForSecondOperand(true)
      return
    }

    // Handle equals
    if (value === '=') {
      if (operator && firstOperand !== null) {
        const currentValue = parseFloat(displayValue)
        const result = calculate(firstOperand, currentValue, operator)
        setExpression(`${firstOperand}${operator}${displayValue}`)
        setDisplayValue(String(result))
        setFirstOperand(null)
        setOperator(null)
        setWaitingForSecondOperand(false)
      }
      return
    }

    // Handle digit/decimal input
    setDisplayValue((prev) => {
      if (waitingForSecondOperand) {
        setWaitingForSecondOperand(false)
        if (value === '.') return '0.'
        return value
      }

      if (value === '.') {
        if (prev.includes('.')) return prev
        return prev + '.'
      }
      if (prev === '0') return value
      return prev + value
    })
  }

  const handleKeyDown = (event) => {
    const key = event.key

    // Digits 0-9
    if (key >= '0' && key <= '9') {
      event.preventDefault()
      handleButtonClick(key)
      return
    }

    // Decimal point
    if (key === '.') {
      event.preventDefault()
      handleButtonClick('.')
      return
    }

    // Operators: + - * /
    if (key === '+') {
      event.preventDefault()
      handleButtonClick('+')
      return
    }

    if (key === '-') {
      event.preventDefault()
      handleButtonClick('-')
      return
    }

    if (key === '*') {
      event.preventDefault()
      handleButtonClick('×')
      return
    }

    if (key === '/') {
      event.preventDefault()
      handleButtonClick('÷')
      return
    }

    // Enter or = for equals
    if (key === 'Enter' || key === '=') {
      event.preventDefault()
      handleButtonClick('=')
      return
    }

    // Escape for AC
    if (key === 'Escape') {
      event.preventDefault()
      handleButtonClick('AC')
      return
    }

    // Backspace for delete last digit
    if (key === 'Backspace') {
      event.preventDefault()
      handleBackspace()
      return
    }
  }

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  return (
    <div className="calculator">
      <Display value={displayValue} expression={expression} hasMemory={memoryValue !== 0} />
      <ButtonGrid onButtonClick={handleButtonClick} />
    </div>
  )
}

export default Calculator

import { useState } from 'react'
import Display from './Display'
import ButtonGrid from './ButtonGrid'

function Calculator() {
  const [displayValue, setDisplayValue] = useState('0')
  const [firstOperand, setFirstOperand] = useState(null)
  const [operator, setOperator] = useState(null)
  const [waitingForSecondOperand, setWaitingForSecondOperand] = useState(false)
  const [expression, setExpression] = useState('')

  const calculate = (first, second, op) => {
    switch (op) {
      case '+': return first + second
      case '-': return first - second
      case '×': return first * second
      case '÷': return second !== 0 ? first / second : 'Error'
      default: return second
    }
  }

  const handleButtonClick = (value) => {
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

  return (
    <div className="calculator">
      <Display value={displayValue} expression={expression} />
      <ButtonGrid onButtonClick={handleButtonClick} />
    </div>
  )
}

export default Calculator

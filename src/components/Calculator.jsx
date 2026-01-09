import { useState } from 'react'
import Display from './Display'
import ButtonGrid from './ButtonGrid'

function Calculator() {
  const [displayValue, setDisplayValue] = useState('0')

  const handleButtonClick = (value) => {
    setDisplayValue((prev) => {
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
      <Display value={displayValue} />
      <ButtonGrid onButtonClick={handleButtonClick} />
    </div>
  )
}

export default Calculator

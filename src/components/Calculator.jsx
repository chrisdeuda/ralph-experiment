import { useState } from 'react'

function Calculator() {
  const [displayValue, setDisplayValue] = useState('0')

  return (
    <div className="calculator">
      <div className="display">{displayValue}</div>
    </div>
  )
}

export default Calculator

import { useState } from 'react'
import Display from './Display'

function Calculator() {
  const [displayValue, _setDisplayValue] = useState('0')

  return (
    <div className="calculator">
      <Display value={displayValue} />
    </div>
  )
}

export default Calculator

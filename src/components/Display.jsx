function Display({ value, expression, hasMemory }) {
  const formatDisplayValue = (val) => {
    // Check if it's a number string and has more than 9 digits (excluding decimal point and minus sign)
    const numStr = val.replace('-', '').replace('.', '')
    if (numStr.length > 9) {
      // Use scientific notation for very long numbers
      const num = parseFloat(val)
      return num.toExponential(2)
    }
    return val
  }

  return (
    <div className="display">
      {hasMemory && <div className="memory-indicator">M</div>}
      {expression && <div className="expression">{expression}</div>}
      <div className="result">{formatDisplayValue(value)}</div>
    </div>
  )
}

export default Display

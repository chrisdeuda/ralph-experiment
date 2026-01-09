function Display({ value, expression }) {
  return (
    <div className="display">
      {expression && <div className="expression">{expression}</div>}
      <div className="result">{value}</div>
    </div>
  )
}

export default Display

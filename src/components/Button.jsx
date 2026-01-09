function Button({ label, onClick, className = '' }) {
  return (
    <button
      className={`calculator-button ${className}`.trim()}
      onClick={onClick}
      type="button"
    >
      {label}
    </button>
  );
}

export default Button;

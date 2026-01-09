function Button({ label, onClick }) {
  return (
    <button
      className="calculator-button"
      onClick={onClick}
      type="button"
    >
      {label}
    </button>
  );
}

export default Button;

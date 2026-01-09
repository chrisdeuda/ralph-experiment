import Button from './Button';

function ButtonGrid({ onButtonClick }) {
  const digits = ['7', '8', '9', '4', '5', '6', '1', '2', '3', '0', '.'];

  return (
    <div className="button-grid">
      {digits.map((digit) => (
        <Button
          key={digit}
          label={digit}
          onClick={() => onButtonClick(digit)}
        />
      ))}
    </div>
  );
}

export default ButtonGrid;

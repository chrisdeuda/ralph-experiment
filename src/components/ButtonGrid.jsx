import Button from './Button';

function ButtonGrid({ onButtonClick }) {
  // iPhone calculator layout: 5 rows × 4 columns
  const buttons = [
    // Row 1: Utility + divide
    { label: 'AC', type: 'utility' },
    { label: '+/-', type: 'utility' },
    { label: '%', type: 'utility' },
    { label: '÷', type: 'operator' },
    // Row 2: 7, 8, 9, multiply
    { label: '7', type: 'digit' },
    { label: '8', type: 'digit' },
    { label: '9', type: 'digit' },
    { label: '×', type: 'operator' },
    // Row 3: 4, 5, 6, subtract
    { label: '4', type: 'digit' },
    { label: '5', type: 'digit' },
    { label: '6', type: 'digit' },
    { label: '-', type: 'operator' },
    // Row 4: 1, 2, 3, add
    { label: '1', type: 'digit' },
    { label: '2', type: 'digit' },
    { label: '3', type: 'digit' },
    { label: '+', type: 'operator' },
    // Row 5: 0 (wide), decimal, equals
    { label: '0', type: 'digit', wide: true },
    { label: '.', type: 'digit' },
    { label: '=', type: 'operator' },
  ];

  return (
    <div className="button-grid">
      {buttons.map((btn) => (
        <Button
          key={btn.label}
          label={btn.label}
          onClick={() => onButtonClick(btn.label)}
          className={`${btn.type} ${btn.wide ? 'wide' : ''}`}
        />
      ))}
    </div>
  );
}

export default ButtonGrid;

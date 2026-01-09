import { useReducer, useEffect } from 'react'
import Display from './Display'
import ButtonGrid from './ButtonGrid'

// Action types
const ACTIONS = {
  DIGIT_INPUT: 'digit_input',
  OPERATOR_PRESS: 'operator_press',
  EQUALS: 'equals',
  CLEAR: 'clear',
  BACKSPACE: 'backspace',
  TOGGLE_SIGN: 'toggle_sign',
  PERCENTAGE: 'percentage',
  MEMORY_CLEAR: 'memory_clear',
  MEMORY_RECALL: 'memory_recall',
  MEMORY_ADD: 'memory_add',
  MEMORY_SUBTRACT: 'memory_subtract',
  UNDO: 'undo'
}

// Maximum history entries
const MAX_HISTORY = 10

// Initial state
const initialState = {
  displayValue: '0',
  firstOperand: null,
  operator: null,
  waitingForSecondOperand: false,
  expression: '',
  memoryValue: 0,
  history: []
}

// Helper function for calculations
const calculate = (first, second, op) => {
  switch (op) {
    case '+': return first + second
    case '-': return first - second
    case '×': return first * second
    case '÷': return first / second // Handle division edge cases in formatResult
    default: return second
  }
}

// Helper function to format results and handle edge cases
const formatResult = (value) => {
  // Handle string values (like 'Error')
  if (typeof value === 'string') return value

  // Handle NaN
  if (Number.isNaN(value)) return 'Error'

  // Handle Infinity
  if (!Number.isFinite(value)) return 'Error'

  // Handle -0 (convert to 0)
  if (Object.is(value, -0)) return '0'

  // Handle floating point precision errors
  // Round to 12 significant digits to avoid floating point artifacts
  const rounded = parseFloat(value.toPrecision(12))

  // Convert back to string, removing trailing zeros after decimal
  return String(rounded)
}

// Reducer function
function calculatorReducer(state, action) {
  switch (action.type) {
    case ACTIONS.DIGIT_INPUT: {
      const { value } = action.payload

      if (state.waitingForSecondOperand) {
        if (value === '.') {
          return { ...state, displayValue: '0.', waitingForSecondOperand: false }
        }
        return { ...state, displayValue: value, waitingForSecondOperand: false }
      }

      if (value === '.') {
        if (state.displayValue.includes('.')) return state
        return { ...state, displayValue: state.displayValue + '.' }
      }

      if (state.displayValue === '0') {
        return { ...state, displayValue: value }
      }

      return { ...state, displayValue: state.displayValue + value }
    }

    case ACTIONS.OPERATOR_PRESS: {
      const { operator } = action.payload
      const currentValue = parseFloat(state.displayValue)

      if (state.firstOperand === null) {
        return {
          ...state,
          firstOperand: currentValue,
          operator,
          expression: `${state.displayValue}${operator}`,
          waitingForSecondOperand: true
        }
      } else if (state.operator) {
        const result = calculate(state.firstOperand, currentValue, state.operator)
        const formattedResult = formatResult(result)
        return {
          ...state,
          displayValue: formattedResult,
          firstOperand: formattedResult === 'Error' ? null : result,
          operator: formattedResult === 'Error' ? null : operator,
          expression: formattedResult === 'Error' ? '' : `${result}${operator}`,
          waitingForSecondOperand: true
        }
      }

      return {
        ...state,
        operator,
        waitingForSecondOperand: true
      }
    }

    case ACTIONS.EQUALS: {
      if (state.operator && state.firstOperand !== null) {
        const currentValue = parseFloat(state.displayValue)
        const result = calculate(state.firstOperand, currentValue, state.operator)
        const formattedResult = formatResult(result)

        // Save current state to history before computing result (exclude history from snapshot)
        const { history, ...stateSnapshot } = state
        const newHistory = [stateSnapshot, ...history].slice(0, MAX_HISTORY)

        return {
          ...state,
          displayValue: formattedResult,
          firstOperand: null,
          operator: null,
          expression: `${state.firstOperand}${state.operator}${state.displayValue}`,
          waitingForSecondOperand: false,
          history: newHistory
        }
      }
      return state
    }

    case ACTIONS.CLEAR: {
      return {
        ...state,
        displayValue: '0',
        firstOperand: null,
        operator: null,
        waitingForSecondOperand: false,
        expression: ''
      }
    }

    case ACTIONS.BACKSPACE: {
      if (state.displayValue === '0') return state
      const updated = state.displayValue.slice(0, -1)
      return {
        ...state,
        displayValue: updated === '' ? '0' : updated
      }
    }

    case ACTIONS.TOGGLE_SIGN: {
      const num = parseFloat(state.displayValue)
      return {
        ...state,
        displayValue: String(num * -1)
      }
    }

    case ACTIONS.PERCENTAGE: {
      const num = parseFloat(state.displayValue)
      return {
        ...state,
        displayValue: String(num / 100)
      }
    }

    case ACTIONS.MEMORY_CLEAR: {
      return {
        ...state,
        memoryValue: 0
      }
    }

    case ACTIONS.MEMORY_RECALL: {
      return {
        ...state,
        displayValue: String(state.memoryValue),
        waitingForSecondOperand: true
      }
    }

    case ACTIONS.MEMORY_ADD: {
      const currentValue = parseFloat(state.displayValue)
      return {
        ...state,
        memoryValue: state.memoryValue + currentValue,
        waitingForSecondOperand: true
      }
    }

    case ACTIONS.MEMORY_SUBTRACT: {
      const currentValue = parseFloat(state.displayValue)
      return {
        ...state,
        memoryValue: state.memoryValue - currentValue,
        waitingForSecondOperand: true
      }
    }

    case ACTIONS.UNDO: {
      if (state.history.length === 0) return state
      const [previousState, ...remainingHistory] = state.history
      return {
        ...previousState,
        history: remainingHistory
      }
    }

    default:
      return state
  }
}

function Calculator() {
  const [state, dispatch] = useReducer(calculatorReducer, initialState)

  const handleButtonClick = (value) => {
    // Handle memory functions
    if (value === 'MC') {
      dispatch({ type: ACTIONS.MEMORY_CLEAR })
      return
    }

    if (value === 'MR') {
      dispatch({ type: ACTIONS.MEMORY_RECALL })
      return
    }

    if (value === 'M+') {
      dispatch({ type: ACTIONS.MEMORY_ADD })
      return
    }

    if (value === 'M-') {
      dispatch({ type: ACTIONS.MEMORY_SUBTRACT })
      return
    }

    // Handle undo
    if (value === '↩ Undo') {
      dispatch({ type: ACTIONS.UNDO })
      return
    }

    // Handle backspace/delete
    if (value === '⌫') {
      dispatch({ type: ACTIONS.BACKSPACE })
      return
    }

    // Handle AC (All Clear)
    if (value === 'AC') {
      dispatch({ type: ACTIONS.CLEAR })
      return
    }

    // Handle +/- (toggle sign)
    if (value === '+/-') {
      dispatch({ type: ACTIONS.TOGGLE_SIGN })
      return
    }

    // Handle % (percentage)
    if (value === '%') {
      dispatch({ type: ACTIONS.PERCENTAGE })
      return
    }

    // Handle operators
    if (['+', '-', '×', '÷'].includes(value)) {
      dispatch({ type: ACTIONS.OPERATOR_PRESS, payload: { operator: value } })
      return
    }

    // Handle equals
    if (value === '=') {
      dispatch({ type: ACTIONS.EQUALS })
      return
    }

    // Handle digit/decimal input
    dispatch({ type: ACTIONS.DIGIT_INPUT, payload: { value } })
  }

  const handleKeyDown = (event) => {
    const key = event.key

    // Digits 0-9
    if (key >= '0' && key <= '9') {
      event.preventDefault()
      handleButtonClick(key)
      return
    }

    // Decimal point
    if (key === '.') {
      event.preventDefault()
      handleButtonClick('.')
      return
    }

    // Operators: + - * /
    if (key === '+') {
      event.preventDefault()
      handleButtonClick('+')
      return
    }

    if (key === '-') {
      event.preventDefault()
      handleButtonClick('-')
      return
    }

    if (key === '*') {
      event.preventDefault()
      handleButtonClick('×')
      return
    }

    if (key === '/') {
      event.preventDefault()
      handleButtonClick('÷')
      return
    }

    // Enter or = for equals
    if (key === 'Enter' || key === '=') {
      event.preventDefault()
      handleButtonClick('=')
      return
    }

    // Escape for AC
    if (key === 'Escape') {
      event.preventDefault()
      handleButtonClick('AC')
      return
    }

    // Backspace for delete last digit
    if (key === 'Backspace') {
      event.preventDefault()
      dispatch({ type: ACTIONS.BACKSPACE })
      return
    }

    // Ctrl+Z for undo
    if (key === 'z' && (event.ctrlKey || event.metaKey)) {
      event.preventDefault()
      dispatch({ type: ACTIONS.UNDO })
      return
    }
  }

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  return (
    <div className="calculator">
      <Display value={state.displayValue} expression={state.expression} hasMemory={state.memoryValue !== 0} />
      <ButtonGrid onButtonClick={handleButtonClick} />
    </div>
  )
}

export default Calculator

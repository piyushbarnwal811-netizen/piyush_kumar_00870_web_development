const num1Input = document.getElementById('num1');
const num2Input = document.getElementById('num2');
const resultOutput = document.getElementById('result-output');
const clearBtn = document.getElementById('clear-btn');
const operationButtons = document.querySelectorAll('.op-btn');

const OPERATIONS = {
  add: { symbol: '+', fn: (a, b) => a + b },
  subtract: { symbol: '−', fn: (a, b) => a - b },
  multiply: { symbol: '×', fn: (a, b) => a * b },
  divide: { symbol: '÷', fn: (a, b) => a / b },
};

function setResultMessage(text, isError = false) {
  resultOutput.textContent = text;
  resultOutput.classList.toggle('is-error', isError);
}

function formatNumber(value) {
  if (Number.isInteger(value)) {
    return String(value);
  }
  return Number(value.toFixed(6)).toString();
}

function calculate(operationKey) {
  const rawA = num1Input.value.trim();
  const rawB = num2Input.value.trim();

  if (rawA === '' || rawB === '') {
    setResultMessage('Please enter both numbers first.', true);
    if (rawA === '') {
      num1Input.focus();
    } else {
      num2Input.focus();
    }
    return;
  }

  const a = Number(rawA);
  const b = Number(rawB);

  if (Number.isNaN(a) || Number.isNaN(b)) {
    setResultMessage('Please enter valid numeric values.', true);
    return;
  }

  if (operationKey === 'divide' && b === 0) {
    setResultMessage('Cannot divide by zero.', true);
    num2Input.focus();
    return;
  }

  const operation = OPERATIONS[operationKey];
  if (!operation) {
    setResultMessage('Unknown operation selected.', true);
    return;
  }

  const answer = operation.fn(a, b);
  setResultMessage(`${formatNumber(a)} ${operation.symbol} ${formatNumber(b)} = ${formatNumber(answer)}`);
}

operationButtons.forEach((button) => {
  button.addEventListener('click', () => {
    calculate(button.dataset.op);
  });
});

clearBtn.addEventListener('click', () => {
  num1Input.value = '';
  num2Input.value = '';
  setResultMessage('Enter two numbers and select an operation.');
  num1Input.focus();
});

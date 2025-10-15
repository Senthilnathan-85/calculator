const display = document.querySelector('.display');
const buttons = document.querySelectorAll('button');
let firstOperand = '';
let secondOperand = '';
let currentOperation = null;
let shouldResetDisplay = false;

buttons.forEach(button => {
    button.addEventListener('click', () => {
        if (button.classList.contains('clear')) {
            clear();
        } else if (button.classList.contains('operator')) {
            handleOperator(button.textContent);
        } else if (button.classList.contains('equals')) {
            calculate();
        } else {
            appendNumber(button.textContent);
        }
    });
});

function clear() {
    display.textContent = '0';
    firstOperand = '';
    secondOperand = '';
    currentOperation = null;
}

function appendNumber(number) {
    if (display.textContent === '0' || shouldResetDisplay) {
        display.textContent = '';
        shouldResetDisplay = false;
    }
    display.textContent += number;
}

function handleOperator(operator) {
    if (currentOperation !== null) calculate();
    firstOperand = display.textContent;
    currentOperation = operator;
    shouldResetDisplay = true;
}

function calculate() {
    if (currentOperation === null || shouldResetDisplay) return;
    secondOperand = display.textContent;
    let result;

    switch (currentOperation) {
        case '+':
            result = parseFloat(firstOperand) + parseFloat(secondOperand);
            break;
        case '-':
            result = parseFloat(firstOperand) - parseFloat(secondOperand);
            break;
        case '×':
            result = parseFloat(firstOperand) * parseFloat(secondOperand);
            break;
        case '÷':
            result = parseFloat(firstOperand) / parseFloat(secondOperand);
            break;
        case '%':
            result = parseFloat(firstOperand) % parseFloat(secondOperand);
            break;
        case '±':
            result = -parseFloat(secondOperand);
            break;
        default:
            return;
    }

    display.textContent = Math.round(result * 1000000) / 1000000;
    currentOperation = null;
}
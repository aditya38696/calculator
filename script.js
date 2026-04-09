let display = document.getElementById('display');
let currentInput = '0';

function appendNumber(num) {
    if (currentInput === '0' && num !== '.') {
        currentInput = num;
    } else if (num === '.' && currentInput.includes('.')) {
        return; // Prevent multiple decimals
    } else {
        currentInput += num;
    }
    updateDisplay();
}

function appendOperator(op) {
    // Prevent multiple operators in a row
    if (currentInput && !currentInput.match(/[+\-*/]$/)) {
        currentInput += op;
    }
    updateDisplay();
}

function calculate() {
    try {
        currentInput = eval(currentInput).toString();
    } catch(e) {
        currentInput = 'Error';
    }
    updateDisplay();
}

function clearDisplay() {
    currentInput = '0';
    updateDisplay();
}

function deleteLast() {
    if (currentInput.length > 1) {
        currentInput = currentInput.slice(0, -1);
    } else {
        currentInput = '0';
    }
    updateDisplay();
}

function updateDisplay() {
    display.textContent = currentInput;
}
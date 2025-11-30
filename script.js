function appendValue(val) {
  document.getElementById('display').value += val;
}
function appendOperator(op) {
  const display = document.getElementById('display');
  if (display.value !== '' && !isNaN(display.value.slice(-1))) {
    display.value += op;
  }
}
function clearDisplay() {
  document.getElementById('display').value = '';
}
function deleteLast() {
  const display = document.getElementById('display');
  display.value = display.value.slice(0, -1);
}
function calculate() {
  const display = document.getElementById('display');
  try {
    const result = eval(display.value);
    addToHistory(display.value + ' = ' + result);
    display.value = result;
  } catch (e) {
    display.value = 'Error';
  }
}
function ln() {
  const display = document.getElementById('display');
  const value = parseFloat(display.value);
  if (!isNaN(value)) {
    const result = Math.log(value);
    addToHistory(`ln(${value}) = ${result}`);
    display.value = result;
  }
}
function log10() {
  const display = document.getElementById('display');
  const value = parseFloat(display.value);
  if (!isNaN(value)) {
    const result = Math.log10(value);
    addToHistory(`lg(${value}) = ${result}`);
    display.value = result;
  }
}
function square() {
  const display = document.getElementById('display');
  const value = parseFloat(display.value);
  if (!isNaN(value)) {
    const result = value * value;
    addToHistory(`${value}² = ${result}`);
    display.value = result;
  }
}
function cube() {
  const display = document.getElementById('display');
  const value = parseFloat(display.value);
  if (!isNaN(value)) {
    const result = value * value * value;
    addToHistory(`${value}³ = ${result}`);
    display.value = result;
  }
}
function addToHistory(entry) {
  const list = document.getElementById('historyList');
  const item = document.createElement('li');
  item.textContent = entry;
  list.prepend(item);
}
function clearHistory() {
  document.getElementById('historyList').innerHTML = '';
}

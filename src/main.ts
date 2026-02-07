const formatNumber = (numStr: string): string => {
  if (!numStr) return "";
  const [integer, decimal] = numStr.split(".");
  const formattedInt = parseFloat(integer).toLocaleString("en-US");
  if (decimal !== undefined) return `${formattedInt}.${decimal}`;
  return formattedInt;
};

const updateDisplay = () => {
  mainDisplay.textContent = isResultDisplayed ? `=${formatNumber(currentOperand)}` : formatNumber(currentOperand);
  const formattedHistory = previousExpression.replace(/([+\-*/])/g, '<span class="text-blue-500">$1</span>');
  historyDisplay.innerHTML = formattedHistory;
};

const handleDelete = () => {
  if (isResultDisplayed) {
    handleClear();
    return;
  }

  currentOperand = currentOperand.slice(0, -1);
  if (currentOperand === "") currentOperand = "0";
};

const handleClear = () => {
  currentOperand = "0";
  previousExpression = "";
  isResultDisplayed = false;
};

// DOM Variables
const historyDisplay = document.getElementById("historyDisplay") as HTMLSpanElement;
const mainDisplay = document.getElementById("mainDisplay") as HTMLHeadingElement;
const calculatorElem = document.getElementById("calculator") as HTMLDivElement;

// Script variables
let currentOperand = "0";
let previousExpression = "";
let isResultDisplayed = false;
let lastInputWasOperator = false;

const opMap: Record<string, string> = {
  divide: "/",
  multiply: "*",
  subtract: "-",
  add: "+",
};

calculatorElem.addEventListener("click", (e: PointerEvent) => {
  if (!(e.target instanceof HTMLButtonElement)) return;
  const target = e.target;
  const {action, type, value} = target.dataset;

  if (type === "number" && value) handleNumber(value);
  else if (action === "decimal") handleDecimal();
  else if (type === "operator" && action) {
    if (opMap[action]) handleOperator(opMap[action]);
  } else if (action === "equals") handleCalculate();
  else if (action === "delete") handleDelete();
  else if (action === "clear") handleClear();

  updateDisplay();
});

updateDisplay();

function handleCalculate() {
  lastInputWasOperator = false;
  if (isResultDisplayed) return;
  let finalExpression = previousExpression + currentOperand;
  const safeExpression = finalExpression.replace(/[^0-9.\+\-\*\/]/g, "");

  try {
    const result = new Function("return " + safeExpression)();

    if (!isFinite(result) || isNaN(result)) currentOperand = "Error";
    else currentOperand = result.toString();
    previousExpression = finalExpression;

    isResultDisplayed = true;
  } catch (error) {
    currentOperand = "Error";
  }
}

function handleOperator(operator: string) {
  if (isResultDisplayed) {
    isResultDisplayed = false;
    previousExpression = `${currentOperand}${operator}`;
    currentOperand = "0";
    lastInputWasOperator = true;
    return;
  }

  if (lastInputWasOperator) {
    previousExpression = previousExpression.slice(0, -1) + operator;
    return;
  }

  if (currentOperand.endsWith(".")) currentOperand = currentOperand.slice(0, -1);
  previousExpression += `${currentOperand}${operator}`;

  currentOperand = "0";
  lastInputWasOperator = true;
}

function handleNumber(num: string) {
  lastInputWasOperator = false;

  if (isResultDisplayed) {
    currentOperand = num;
    previousExpression = "";
    isResultDisplayed = false;
    return;
  }

  if (currentOperand === "0" && num !== "0") currentOperand = num;
  else if (currentOperand === "0" && num === "0") return;
  else currentOperand += num;
}

function handleDecimal() {
  lastInputWasOperator = false;

  if (isResultDisplayed) {
    currentOperand = "0.";
    previousExpression = "";
    isResultDisplayed = false;
    return;
  }

  if (currentOperand.includes(".")) return;

  if (currentOperand === "" || currentOperand === "0") currentOperand = "0.";
  else currentOperand += ".";
}

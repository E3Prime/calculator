const calculatorElem = document.getElementById("calculator") as HTMLElement;
const calculatedResultsElem = calculatorElem.previousElementSibling as HTMLElement;

console.log(calculatedResultsElem);

calculatorElem.addEventListener("click", performAction);

function performAction(e: PointerEvent) {
  if (!(e.target instanceof HTMLButtonElement)) return;
  const target = e.target;
}

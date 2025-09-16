const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let currentInput = "0";
let resetNext = false;

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.textContent;

    if (button.classList.contains("number")) {
      if (currentInput === "0" || resetNext) {
        currentInput = value;
        resetNext = false;
      } else {
        currentInput += value;
      }
    } 
    else if (button.classList.contains("operator")) {
      currentInput += " " + value + " ";
    } 
    else if (value === "=") {
      try {
        currentInput = eval(currentInput).toString();
      } catch {
        currentInput = "Error";
      }
      resetNext = true;
    } 
    else if (value === "C") {
      currentInput = "0";
    }

    display.textContent = currentInput;
  });
});

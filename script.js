// Get display input
const display = document.querySelector(".display");

// Get all buttons
const buttons = document.querySelectorAll("button");

// Loop through all buttons
buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        let value = btn.getAttribute("data-value");

        // CLEAR ALL
        if (value === "AC") {
            display.value = "";
        }
        // DELETE LAST CHARACTER
        else if (value === "DEL") {
            display.value = display.value.slice(0, -1);
        }
        // EVALUATE EXPRESSION
        else if (value === "=") {
            try {
                // Replace × and ÷ symbols to actual JS operators
                let expression = display.value
                    .replace(/×/g, "*")
                    .replace(/÷/g, "/");

                display.value = eval(expression);
            } catch (error) {
                display.value = "Error";
            }
        }
        // ADD VALUE TO DISPLAY
        else {
            display.value += value;
        }
    });
});
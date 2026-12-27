const button = document.getElementById("demoButton");
const resetButton = document.getElementById("resetButton");
const message = document.getElementById("message");
const clickCount = document.getElementById("clickCount");

let count = 0;

// Handle button click
button.addEventListener("click", () => {

    count++;

    clickCount.textContent = count;

    message.textContent =
        "Your Pull Request fix works! Great job!";

});

// Reset counter
resetButton.addEventListener("click", () => {

    count = 0;

    clickCount.textContent = count;

    message.textContent =
        "Counter reset successfully!";

});
const num1Input = document.getElementById("num1");
const num2Input = document.getElementById("num2");
const resultBox = document.getElementById("resultBox");
const resultValue = document.getElementById("resultValue");
const resultDetail = document.getElementById("resultDetail");
const clearBtn = document.getElementById("clearBtn");
const swapBtn = document.getElementById("swapBtn");
const historyList = document.getElementById("historyList");
const clearHistoryBtn = document.getElementById("clearHistoryBtn");
const operationButtons = document.querySelectorAll(".op-btn");

const historyItems = [];
let lastOperation = "add";

function showResult(value, detail, isError = false) {
    resultValue.textContent = value;
    resultDetail.textContent = detail;
    resultBox.classList.toggle("error", isError);
}

function formatNumber(num) {
    if (Number.isInteger(num)) {
        return num.toString();
    }
    return Number(num.toFixed(6)).toString();
}

function renderHistory() {
    historyList.innerHTML = "";
    if (historyItems.length === 0) {
        const empty = document.createElement("li");
        empty.className = "history-empty";
        empty.textContent = "Your calculations will appear here.";
        historyList.appendChild(empty);
        return;
    }

    historyItems.forEach((entry) => {
        const li = document.createElement("li");
        li.className = "history-item";
        li.title = "Click to load these numbers back";

        const exprSpan = document.createElement("span");
        exprSpan.className = "expr";
        exprSpan.textContent = `${entry.num1} ${entry.symbol} ${entry.num2}`;

        const ansSpan = document.createElement("span");
        ansSpan.className = "ans";
        ansSpan.textContent = `= ${entry.result}`;

        li.append(exprSpan, ansSpan);
        li.addEventListener("click", () => {
            num1Input.value = entry.num1;
            num2Input.value = entry.num2;
            showResult(entry.result, `${entry.num1} ${entry.symbol} ${entry.num2} =`, false);
        });
        historyList.appendChild(li);
    });
}

function calculate(operation) {
    lastOperation = operation;
    const raw1 = num1Input.value.trim();
    const raw2 = num2Input.value.trim();

    if (raw1 === "" || raw2 === "") {
        showResult("Enter both numbers", "Missing input value", true);
        return;
    }

    const num1 = parseFloat(raw1);
    const num2 = parseFloat(raw2);

    if (Number.isNaN(num1) || Number.isNaN(num2)) {
        showResult("Invalid input", "Numbers only please", true);
        return;
    }

    let answer;
    let symbol;

    switch (operation) {
        case "add":
            answer = num1 + num2;
            symbol = "+";
            break;
        case "subtract":
            answer = num1 - num2;
            symbol = "−";
            break;
        case "multiply":
            answer = num1 * num2;
            symbol = "×";
            break;
        case "divide":
            if (num2 === 0) {
                showResult("Cannot divide by 0", `${num1} ÷ 0 is undefined`, true);
                return;
            }
            answer = num1 / num2;
            symbol = "÷";
            break;
        default:
            return;
    }

    const formatted = formatNumber(answer);
    showResult(formatted, `${num1} ${symbol} ${num2} =`, false);

    historyItems.unshift({ num1, num2, symbol, result: formatted });
    if (historyItems.length > 6) {
        historyItems.pop();
    }
    renderHistory();
}

operationButtons.forEach((button) => {
    button.addEventListener("click", () => calculate(button.dataset.op));
});

swapBtn.addEventListener("click", () => {
    const temp = num1Input.value;
    num1Input.value = num2Input.value;
    num2Input.value = temp;
});

clearBtn.addEventListener("click", () => {
    num1Input.value = "";
    num2Input.value = "";
    showResult("0", "Ready to calculate", false);
    num1Input.focus();
});

clearHistoryBtn.addEventListener("click", () => {
    historyItems.length = 0;
    renderHistory();
});

// Keyboard shortcuts: Enter calculates last op, Escape clears
document.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && (document.activeElement === num1Input || document.activeElement === num2Input)) {
        calculate(lastOperation);
    } else if (event.key === "Escape") {
        clearBtn.click();
    }
});


let budget = 0;

// Store multiple expenses in an array
let expenses = [];

// Select HTML elements
const budgetInput = document.getElementById("budget");
const setBudgetButton = document.getElementById("setBudget");
const expenseForm = document.getElementById("expenseForm");
const expenseName = document.getElementById("expenseName");
const expenseAmount = document.getElementById("expenseAmount");
const expenseList = document.getElementById("expenseList");

// Set monthly budget
setBudgetButton.addEventListener("click", function () {
    const enteredBudget = Number(budgetInput.value);

    if (enteredBudget > 0) {
        budget = enteredBudget;
        updateDashboard();
    } else {
        alert("Please enter a valid budget greater than zero.");
    }
});

// Add a new expense
expenseForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = expenseName.value.trim();
    const amount = Number(expenseAmount.value);

    if (name === "" || amount <= 0 || !Number.isFinite(amount)) {
        alert("Please enter a valid expense name and amount.");
        return;
    }

    // Add expense record to the array
    expenses.push({
        name: name,
        amount: amount
    });

    expenseForm.reset();

    updateDashboard();
});

// Calculate total expenses using a loop
function calculateTotal() {
    let total = 0;

    for (let i = 0; i < expenses.length; i++) {
        total += expenses[i].amount;
    }

    return total;
}

// Update dashboard and expense records
function updateDashboard() {
    const total = calculateTotal();
    const remaining = budget - total;

    document.getElementById("totalBudget").textContent =
        "KSh " + budget.toLocaleString();

    document.getElementById("totalExpenses").textContent =
        "KSh " + total.toLocaleString();

    document.getElementById("remainingBalance").textContent =
        "KSh " + remaining.toLocaleString();

    // Conditional budget feedback
    const message = document.getElementById("budgetMessage");

    if (budget === 0) {
        message.textContent = "Please set your budget.";
    } else if (remaining < 0) {
        message.textContent = "Warning! You have exceeded your budget.";
    } else if (remaining === 0) {
        message.textContent = "You have used your entire budget.";
    } else {
        message.textContent = "Good job! You are within your budget.";
    }

    // Update expense list using DOM manipulation
    expenseList.innerHTML = "";

    if (expenses.length === 0) {
        expenseList.innerHTML = "<li>No expenses added yet.</li>";
    }

    for (let i = 0; i < expenses.length; i++) {
        const item = document.createElement("li");

        const details = document.createElement("span");
        details.textContent =
            expenses[i].name + " - KSh " +
            expenses[i].amount.toLocaleString();

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        // Handle deleting an expense
        deleteButton.addEventListener("click", function () {
            expenses.splice(i, 1);
            updateDashboard();
        });

        item.appendChild(details);
        item.appendChild(deleteButton);

        expenseList.appendChild(item);
    }
}

// Display initial dashboard
updateDashboard();

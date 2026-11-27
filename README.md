
# SpendWise - Interactive Budgeting Application

## Project Description

SpendWise is an interactive budgeting application developed using HTML, CSS and JavaScript. It helps users manage their monthly budgets, record expenses and monitor their remaining balance.

## Improvements Made This Week

- Added a monthly budget input.
- Added an expense recording form.
- Added automatic expense calculations.
- Added budget status messages.
- Added the ability to delete expense records.
- Created a dynamic dashboard.

## JavaScript Concepts Used

### 1. Conditional Statements

Conditional statements are used to check whether the user is within the budget, has used the full budget or has exceeded the budget.

### 2. Arrays

An array called `expenses` stores multiple expense records. Each record contains an expense name and amount.

### 3. Loops

A `for` loop processes expense records and calculates the total expenses. Another loop displays the records on the dashboard.

### 4. DOM Manipulation

JavaScript updates the webpage using `document.getElementById()`, `textContent`, `innerHTML` and `createElement()`.

### 5. Events

Event listeners respond to user actions, including setting a budget, submitting an expense form and deleting an expense.

## Challenges and Solutions

One challenge was calculating the total expenses from multiple records. This was solved by storing expenses in an array and using a loop to calculate the total.

Another challenge was updating the dashboard whenever information changed. This was solved by creating an `updateDashboard()` function.

## Technologies Used

- HTML5
- CSS3
- JavaScript

## How to Use

1. Enter your monthly budget.
2. Click Set Budget.
3. Enter an expense name and amount.
4. Click Add Expense.
5. View your total expenses and remaining balance.
6. Delete any expense when necessary.

## Author

Fowsia Ibrahim

//You are working as a junior developer at a company that builds tools for managing personal budgets. Your task is to create a set of basic functions to perform common calculations related to budgeting
function calculateTotalIncome(incomes) {
    return incomes.reduce((total, income) => total + income.amount, 0);
}


function calculateTotalExpenses(expenses) {
    return expenses.reduce((total, expense) => total + expense.amount, 0);
}


function calculateNetSavings(incomes, expenses) {
    const totalIncome = calculateTotalIncome(incomes);
    const totalExpenses = calculateTotalExpenses(expenses);
    return totalIncome - totalExpenses;
}


const incomes = [
    { source: 'Salary', amount: 5000 },
    { source: 'Freelance', amount: 1500 }
];

const expenses = [
    { category: 'Rent', amount: 1200 },
    { category: 'Groceries', amount: 300 },
    { category: 'Utilities', amount: 200 }
];

console.log('Total Income:', calculateTotalIncome(incomes)); // Total Income: 6500
console.log('Total Expenses:', calculateTotalExpenses(expenses)); // Total Expenses: 1700
console.log('Net Savings:', calculateNetSavings(incomes, expenses)); // Net Savings: 4800
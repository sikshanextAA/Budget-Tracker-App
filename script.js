// --- Get DOM Elements ---
const balanceEl = document.getElementById('balance');
const incomeEl = document.getElementById('income');
const expenseEl = document.getElementById('expense');
const transactionListEl = document.getElementById('transaction-list');
const form = document.getElementById('transaction-form');
const descriptionInput = document.getElementById('description');
const amountInput = document.getElementById('amount');

// --- Load transactions from LocalStorage ---
const localStorageTransactions = JSON.parse(localStorage.getItem('transactions'));
let transactions = localStorage.getItem('transactions') !== null ? localStorageTransactions : [];

// --- Functions ---

/**
 * Saves the current state of transactions to LocalStorage.
 */
function saveTransactions() {
    localStorage.setItem('transactions', JSON.stringify(transactions));
}

/**
 * Adds a new transaction to the state and DOM.
 * @param {Event} e - The form submission event.
 */
function addTransaction(e) {
    e.preventDefault();

    const description = descriptionInput.value.trim();
    const amount = +amountInput.value.trim();
    const type = document.querySelector('input[name="type"]:checked').value;

    if (description === '' || amount === 0) {
        alert('Please add a description and amount.');
        return;
    }

    const transaction = {
        id: generateID(),
        description,
        amount: type === 'expense' ? -amount : amount,
    };

    transactions.push(transaction);
    addTransactionToDOM(transaction);
    updateValues();
    saveTransactions();

    descriptionInput.value = '';
    amountInput.value = '';
}

/**
 * Deletes a transaction by its ID.
 * @param {number} id - The ID of the transaction to delete.
 */
function deleteTransaction(id) {
    transactions = transactions.filter(transaction => transaction.id !== id);
    saveTransactions();
    init();
}

/**
 * Adds a transaction to the list in the DOM.
 * @param {object} transaction - The transaction object to display.
 */
function addTransactionToDOM(transaction) {
    const sign = transaction.amount < 0 ? '-' : '+';
    const item = document.createElement('li');

    item.classList.add(transaction.amount < 0 ? 'minus' : 'plus');
    
    // CHANGE: Added Rupee symbol to the list item
    item.innerHTML = `
        ${transaction.description} <span>${sign}₹${Math.abs(transaction.amount).toFixed(2)}</span>
        <button class="delete-btn" onclick="deleteTransaction(${transaction.id})">×</button>
    `;
    transactionListEl.appendChild(item);
}

/**
 * Updates the balance, income, and expense displays.
 */
function updateValues() {
    const amounts = transactions.map(transaction => transaction.amount);
    
    const total = amounts.reduce((acc, item) => (acc += item), 0).toFixed(2);
    
    const income = amounts
        .filter(item => item > 0)
        .reduce((acc, item) => (acc += item), 0)
        .toFixed(2);
        
    const expense = (amounts
        .filter(item => item < 0)
        .reduce((acc, item) => (acc += item), 0) * -1)
        .toFixed(2);

    // CHANGE: Using Rupee symbol in the summary
    balanceEl.innerText = `₹${total}`;
    incomeEl.innerText = `+₹${income}`;
    expenseEl.innerText = `-₹${expense}`;
}

/**
 * Generates a random ID for a transaction.
 * @returns {number} - A random integer.
 */
function generateID() {
    return Math.floor(Math.random() * 100000000);
}

/**
 * Initializes the app.
 */
function init() {
    transactionListEl.innerHTML = '';
    transactions.forEach(addTransactionToDOM);
    updateValues();
}

// --- Event Listeners ---
form.addEventListener('submit', addTransaction);

// --- Initial Load ---
init();
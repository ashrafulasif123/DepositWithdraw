const PIN_DEPOSIT = '123';
const PIN_WITHDRAW = '321';
function handleTransaction(amountInputId, pinInputId, transactionType) {
    // Get values
    const transactionAmountInput = document.getElementById(amountInputId).value;
    const enteredPin = document.getElementById(pinInputId).value;

    // Validation: empty
    if (!transactionAmountInput || !enteredPin) {
        alert('Amount or Pin cannot be empty');
        return;
    }

    // Convert to number & validate
    const transactionAmount = Number(transactionAmountInput);
    if (isNaN(transactionAmount) || transactionAmount <= 0) {
        alert('Please enter a valid positive amount');
        return;
    }

    // Current balance
    const balanceText = document.getElementById('balance').innerText;
    const currentBalance = Number(balanceText);

    // Transaction logic
    let updatedBalance;

    if (transactionType === 'deposit') {
        if (transactionAmount < 100) {
            alert('Deposit amount must be at least 100');
            return;
        }
        if (enteredPin !== PIN_DEPOSIT) {
            alert('Deposit pin is incorrect');
            return;
        }
        updatedBalance = currentBalance + transactionAmount;
    }

    if (transactionType === 'withdraw') {
        if (enteredPin !== PIN_WITHDRAW) {
            alert('Withdraw pin is incorrect');
            return;
        }
        if (transactionAmount > currentBalance) {
            alert('Insufficient balance');
            return;
        }
        updatedBalance = currentBalance - transactionAmount;
    }
    // Update balance
    document.getElementById('balance').innerText = updatedBalance;
}

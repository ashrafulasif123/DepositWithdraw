// Add Money
document.getElementById('add-money-button').addEventListener('click', function (event) {
    event.preventDefault()

    const result = toNumber('add-money-input', 'add-money-input-pin')
    if (!result) return   // validation failed

    const { amountNumber: depositAmount, enteredPin } = result

    if (depositAmount < 100) {
        alert('Please deposit at least 100')
        return
    }
    if (enteredPin !== '123') {
        alert('Incorrect pin')
        return
    }

    const currentBalance = toBalanceNumber('balance')
    const updatedBalance = currentBalance + depositAmount
    document.getElementById('balance').innerText = updatedBalance
})


// Withdraw Money
document.getElementById('cash-withdraw-button').addEventListener('click', function (event) {
    event.preventDefault()

    const result = toNumber('cash-withdraw-input', 'cash-withdraw-pin-input')
    if (!result) return   // validation failed

    const { amountNumber: withdrawAmount, enteredPin } = result

    if (enteredPin !== '123') {
        alert('Incorrect pin')
        return
    }

    const currentBalance = toBalanceNumber('balance')
    if (withdrawAmount > currentBalance) {
        alert('Insufficient balance')
        return
    }

    const updatedBalance = currentBalance - withdrawAmount
    document.getElementById('balance').innerText = updatedBalance
})

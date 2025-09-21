function toNumber(amountInputId, pinInputId) {
    const amountInput = document.getElementById(amountInputId).value
    const enteredPin = document.getElementById(pinInputId).value

    if (!amountInput || !enteredPin) {
        alert('Amount or Pin cannot be empty')
        return null
    }

    const amountNumber = Number(amountInput)
    if (isNaN(amountNumber) || amountNumber <= 0) {
        alert('Please enter a valid positive amount')
        return null
    }

    return { amountNumber, enteredPin }
}

function toBalanceNumber(balanceId) {
    const balanceText = document.getElementById(balanceId).innerText
    const currentBalance = Number(balanceText)
    return currentBalance
}

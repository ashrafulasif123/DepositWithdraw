
document.getElementById('add-money-button').addEventListener('click', function (event) {
    event.preventDefault()
    const addpin = toNumber('add-money-input', 'add-money-input-pin')
    if (!addpin) return
    const { amountNumber, pinValue } = addpin

    if (amountNumber < 100) {
        alert('Add More than 100')
        return
    }
    if (pinValue !== '123') {
        alert('Your pin is not match')
        return
    }
    const balance = toBalanceNumber('balance')
    const newBalance = amountNumber + balance
    document.getElementById('balance').innerText = newBalance
})

document.getElementById('cash-withdraw-button').addEventListener('click', function (event) {
    event.preventDefault()
    const withdrawPin = toNumber('cash-withdraw-input', 'cash-withdraw-pin-input')
    if (!withdrawPin) return
    const { amountNumber, pinValue } = withdrawPin
    if (pinValue !== '123') {
        alert('Your pin is not match')
        return
    }
    const balance = toBalanceNumber('balance')
    if (amountNumber > balance) {
        alert('You have not enough balance')
        return
    }
    const newBalance = balance - amountNumber
    document.getElementById('balance').innerText = newBalance
})
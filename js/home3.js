document.getElementById('add-money-button').addEventListener('click', function (event) {
    event.preventDefault()

    const result = toNumber('add-money-input', 'add-money-input-pin')
    if (!result) return   // validation fail

    const { amountNumber, pinValue } = result
    if (amountNumber < 100) {
        alert('Add more than 100')
        return
    }
    if (pinValue !== '123') {
        alert('Your pin does not match')
        return
    }

    const balance = toBalanceNumber('balance')
    const newBalance = balance + amountNumber
    document.getElementById('balance').innerText = newBalance
})

document.getElementById('cash-withdraw-button').addEventListener('click', function (event) {
    event.preventDefault()

    const result = toNumber('cash-withdraw-input', 'cash-withdraw-pin-input')
    if (!result) return   // validation fail

    const { amountNumber, pinValue } = result
    if (pinValue !== '123') {
        alert('Your pin does not match')
        return
    }

    const balance = toBalanceNumber('balance')
    if (amountNumber > balance) {
        alert('You do not have enough balance')
        return
    }

    const newBalance = balance - amountNumber
    document.getElementById('balance').innerText = newBalance
})
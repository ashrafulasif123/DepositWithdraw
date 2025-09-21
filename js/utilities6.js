function depositWithdrawAmount(amountId, pinId, transactionType) {
    const amountInput = document.getElementById(amountId).value
    const pinInput = document.getElementById(pinId).value
    if (!amountInput || !pinInput) {
        alert('Amount of Pin Cannot be Empty')
        return null
    }
    const amountNumber = Number(amountInput)
    if (isNaN(amountNumber) || amountNumber <= 0) {
        alert('Please enter a valid positive amount')
        return null
    }

    let newBalance;
    const balanceInput = document.getElementById('balance').innerText
    const balanceNumber = Number(balanceInput)
    if (transactionType === 'deposit') {
        if (amountNumber < 100) {
            alert('Deposit Amount need more than 99')
            return null
        }
        if (pinInput !== '123') {
            alert('Deposit Password is not match')
            return null
        }
        newBalance = amountNumber + balanceNumber
    }
    if (transactionType === 'withdraw') {
        if (pinInput !== '321') {
            alert('Withdraw Password is not match')
            return null
        }
        if (amountNumber > balanceNumber) {
            alert('You have not enough balance')
            return null
        }
        newBalance = balanceNumber - amountNumber
    }
    document.getElementById('balance').innerText = newBalance
}
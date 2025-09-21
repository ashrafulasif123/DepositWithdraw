document.getElementById('add-money-button').addEventListener('click', function (event) {
    event.preventDefault()
    depositWithdrawAmount('add-money-input', 'add-money-input-pin', 'deposit')
})
document.getElementById('cash-withdraw-button').addEventListener('click', function (event) {
    event.preventDefault()
    depositWithdrawAmount('cash-withdraw-input', 'cash-withdraw-pin-input', 'withdraw')
})
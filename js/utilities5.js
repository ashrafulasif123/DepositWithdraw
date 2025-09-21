/** 
 * 
 * FOR NEW COMMER
 * 
 */
function getAddMoney(addAmountInput, pinInput) {
    const addMoneyValue = document.getElementById(addAmountInput).value
    const pin = document.getElementById(pinInput).value
    if (!addMoneyValue || !pin) {
        alert('Amount or Pin Cannot be empty')
        return
    }
    const addMoney = Number(addMoneyValue)
    if (addMoney === 0) {
        alert('Money Cannot be 0')
        return
    }
    if (isNaN(addMoney)) {
        alert('Please provide valid amount')
        return
    }
    if (addMoney < 100) {
        alert('Please add more than 99')
        return
    }

    if (pin === '123') {
        const balanceValue = document.getElementById('balance').innerText
        console.log(balanceValue)
        const balance = Number(balanceValue)
        const remainingBalance = addMoney + balance
        document.getElementById('balance').innerText = remainingBalance

    }
    else {
        alert('Your Password is wrong')
    }
}

function getWithdrawMoney(withdrawAmountInput, pinInput) {
    const withdrawMoneyValue = document.getElementById(withdrawAmountInput).value
    const pin = document.getElementById(pinInput).value
    if (!withdrawMoneyValue || !pin) {
        alert('Amount or Pin Cannot be empty')
        return
    }
    const withdrawMoney = Number(withdrawMoneyValue)
    if (withdrawMoney === 0) {
        alert('Money Cannot be 0')
        return
    }
    if (isNaN(withdrawMoney)) {
        alert('Please provide valid amount')
        return
    }

    if (pin === '123') {
        const balanceValue = document.getElementById('balance').innerText
        console.log(balanceValue)
        const balance = Number(balanceValue)
        if (withdrawMoney > balance) {
            alert('You have not enough balance')
            return
        }
        const remainingBalance = balance - withdrawMoney
        document.getElementById('balance').innerText = remainingBalance

    }
    else {
        alert('Your Password is wrong')
    }
}
// utilities.js
function toNumber(amountId, pinId) {
    const amountValue = document.getElementById(amountId).value
    const pinValue = document.getElementById(pinId).value

    if (!amountValue || !pinValue) {
        alert('Amount or Pin cannot be empty')
        return
    }

    const amountNumber = Number(amountValue)
    if (isNaN(amountNumber)) {
        alert('Please provide a valid number')
        return
    }
    if (amountNumber <= 0) {
        alert('Amount must be greater than 0')
        return
    }

    return { amountNumber, pinValue }
}

function toBalanceNumber(balanceId) {
    const balanceValue = document.getElementById(balanceId).innerText
    return Number(balanceValue)
}

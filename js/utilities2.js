function toNumber(amount, pin) {
    const amountValue = document.getElementById(amount).value
    const pinValue = document.getElementById(pin).value
    if (!amountValue || !pinValue) {
        alert('Amount or Pin cannot be empty')
        return
    }
    const amountNumber = Number(amountValue)
    if (amountNumber <= 0) {
        alert('Amount Cannot be 0')
        return
    }
    if (isNaN(amountNumber)) {
        alert('Please Provide Valid Number')
        return
    }
    return { amountNumber, pinValue }

}
function toBalanceNumber(balanceAmount) {
    const balanceValue = document.getElementById(balanceAmount).innerText
    const balance = Number(balanceValue)
    return balance
}
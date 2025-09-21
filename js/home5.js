/** 
 * 
 * FOR NEW COMMER
 * 
 */
document.getElementById('add-money-button').addEventListener('click', function (event) {
    event.preventDefault()
    getAddMoney('add-money-input', 'add-money-input-pin')
})

document.getElementById('cash-withdraw-button').addEventListener('click', function (event) {
    event.preventDefault()
    getWithdrawMoney('cash-withdraw-input', 'cash-withdraw-pin-input')
})
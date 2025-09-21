document.getElementById('login-button').addEventListener('click', function(event){
    event.preventDefault()
    const mobileNumberValue = document.getElementById('login-mobile-number').value.trim()
    const pinValue = document.getElementById('login-pin-number').value.trim()
    if(!mobileNumberValue || !pinValue){ // '' পাঠাচ্ছে, ‍যেহেতু "" একটি falsy ! তাই এটাকে truthy করে
        alert('Mobile or Pin Number cannot be empty')  
    }
    else{
        const mobileNumber = Number(mobileNumberValue)
        const pin = Number(pinValue)
        if(mobileNumber === 0 || pin === 0){
            alert('Mobile or Pin Number cannot be 0')
        }
        else if(isNaN(mobileNumber) || isNaN(pin)){
            alert('Please provide Valid Number')
        }
        else{
            if(mobileNumber === 1714268469 && pin === 123){
                alert('You have Successfully entered')
            }
            else{
                alert('Your Mobile Or Pin Wrong')
            }
        }
    }

   
})
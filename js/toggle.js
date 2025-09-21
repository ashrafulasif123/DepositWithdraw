const accordionButtons = document.querySelectorAll('.button-option')
accordionButtons.forEach(accordionButton =>{
    accordionButton.addEventListener('click', function(){
        const targetDiv = document.getElementById(accordionButton.dataset.target)
        accordionButtons.forEach(btn =>{
            const div = document.getElementById(btn.dataset.target)
            if(btn !== accordionButton){
                div.classList.add('hidden')
            }
        })
        targetDiv.classList.remove('hidden')
    })
})

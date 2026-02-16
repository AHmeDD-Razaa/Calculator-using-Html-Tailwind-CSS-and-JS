const btn = document.querySelectorAll('.buttons')
let inputScreen = document.querySelector('input')
btn.forEach(button => {
    button.onclick = function () {
    if(button.innerHTML === "c"){
      inputScreen.value = ""  
    }
    else if(button.innerHTML === "="){
        inputScreen.value = eval(inputScreen.value)
    }
    else{
        inputScreen.value = inputScreen.value + button.innerHTML
    }
    }

})




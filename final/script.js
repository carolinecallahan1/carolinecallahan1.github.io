// variable definitions
let phoneForm = document.querySelector("#phone-form");
let phoneNumber = document.querySelector("#phone-number");
let numberKeys = document.querySelectorAll(".number-key");
let clearButton = document.querySelector("#clear-button");
let backspaceButton = document.querySelector("#backspace-button");
let continueButton = document.querySelector("#continue-button");
let formMessage = document.querySelector("#form-message");

// random number function
function randomNumber(number){
    let random = Math.floor(Math.random() * 10);

    while(random == number){ //to make sure number != number user selected
        random = Math.floor(Math.random() * 10);
    }
    return random;
}

// input randomizer function
function addNumber(number){
    formMessage.textContent = ""; //clears any previous success/error message as user enters next number
    if (phoneNumber.value.length < 10){ //cannot enter more than 10 digits
        phoneNumber.value += randomNumber(number);
    }
}

// digital keypad functionality
for (let i = 0; i < numberKeys.length; i++){
    numberKeys[i].addEventListener("click", function() {
        let number = numberKeys[i].dataset.number;
        addNumber(number);
    });
}

// physical keyboard functionality
phoneNumber.addEventListener("keydown", function(event) {
    if (event.key >= "0" && event.key <= "9"){
        event.preventDefault(); //prevents computer from entering actual number pressed
        addNumber(event.key);
    }
});

// clear button funtionality
clearButton.addEventListener("click", function() {
    phoneNumber.value = "";
});

// backspace functionality - digital
backspaceButton.addEventListener("click", function() {
    phoneNumber.value = phoneNumber.value.slice(0, -1);
});

//backspace functionality - physical keyboard
phoneNumber.addEventListener("keydown", function(event) {
    if(event.key === "Delete"){
        phoneNumber.value = phoneNumber.value.slice(0, -1);
    }
});

// continue button functionality
phoneForm.addEventListener("submit", function(event) {
    event.preventDefault();

    if(phoneNumber.value.length == 10) {
        formMessage.textContent = "Phone number submitted!";
        phoneNumber.value = ""; //resets after successful entry
    } else {
        formMessage.textContent = "Please enter all 10 digits.";
    }
});
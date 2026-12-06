// variable definitions
let phoneForm = document.querySelector("#phone-form");
let phoneNumber = document.querySelector("#phone-number");
let numberKeys = document.querySelectorAll(".number-key");
let clearButton = document.querySelector("#clear-button");
let backspaceButton = document.querySelector("#backspace-button");
let continueButton = document.querySelector("#continue-button");
let formMessage = document.querySelector("#form-message");
let timerDisplay = document.querySelector("#timer");

// timer variables
let digits = "";
let timeLeft = 60;
let timerStarted = false;
let outOfTime = false;
let timer;

// random number function
function randomNumber(number){
    let chance = Math.random();

    //50% chance of entering a correct number
    if (chance < 0.5){
        return number;
    } else{
        //50% chance of entering an incorrect number
        let random = Math.floor(Math.random() * 10);

        while(random == number){ //to make sure number != number user selected
            random = Math.floor(Math.random() * 10);
        }
        return random;
    }
}

// phone number formatting function
function formatNumber() {
    if (digits.length == 0) {
        phoneNumber.value = "";
    } else if (digits.length < 3) {
        phoneNumber.value = "(" + digits;
    } else if (digits.length == 3) {
        phoneNumber.value = "(" + digits + ")";
    } else if (digits.length <= 6) {
        phoneNumber.value = "(" + digits.slice(0, 3) + ") " + digits.slice(3);
    } else {
        phoneNumber.value = "(" + digits.slice(0, 3) + ") " + digits.slice(3, 6) + "-" + digits.slice(6);
    }
}

// countdown timer function
function startTimer() {
    timerStarted = true;

    timer = setInterval(function() {
        timeLeft = timeLeft - 1;
        timerDisplay.textContent = timeLeft + " seconds";

        // change timer color at 10 seconds
        if (timeLeft <= 10) {
            timerDisplay.classList.add("timer-warning");
        }

        // end when time runs out
        if (timeLeft == 0) {
            clearInterval(timer);
            outOfTime = true;
            window.location.href = "#timeout";
        }
    }, 1000);
}

// input randomizer function
function addNumber(number){
    if (outOfTime == false && digits.length < 10){
        formMessage.textContent = ""; //clears any previous success/error message as user enters next number

        //start timer on first number entry
        if (timerStarted == false){
            startTimer();
        }

        digits += randomNumber(number);
        formatNumber();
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
    if(outOfTime == false){
        if (event.key >= "0" && event.key <= "9"){
            event.preventDefault(); 
            addNumber(event.key);
        }
    }
});

// clear button funtionality
clearButton.addEventListener("click", function() {
    if (outOfTime == false){
        digits = "";
        formatNumber();
        formMessage.textContent = "";
    }
});

// backspace functionality - digital
backspaceButton.addEventListener("click", function() {
    if (outOfTime == false){
        digits = digits.slice(0, -1);
        formatNumber();
        formMessage.textContent = "";
    }
});

//backspace functionality - physical keyboard
phoneNumber.addEventListener("keydown", function(event) {
    if(outOfTime == false){
        if(event.key == "Delete" || event.key == "Backspace"){
            event.preventDefault();
            digits = digits.slice(0, -1);
            formatNumber();
            formMessage.textContent = "";
        }
    }
});

// continue button functionality
phoneForm.addEventListener("submit", function(event) {
    event.preventDefault();

    if(outOfTime == false){
        if(digits.length == 10) {
            clearInterval(timer);
            outOfTime = true;
            window.location.href = "#success";
        } else {
            formMessage.textContent = "Please enter all 10 digits.";
        }
    }
});
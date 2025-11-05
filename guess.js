import { generate } from "https://esm.sh/random-words";

let gameName = "Guess The Word";

document.title = gameName;

document.querySelector("h1").innerHTML = gameName;

document.querySelector("footer").innerHTML = `${gameName} &copy; ${new Date().getFullYear()}`;

let noOfTries = 6;
let word = generate({minLength: 4, maxLength: 7}).toLowerCase()
let noOfLetters = word.length;
let noOfHints = 2;
document.querySelector(".hint span").innerHTML = noOfHints
const hint = document.querySelector(".hint");
hint.addEventListener("click", getHint)

let currentTry = 1;

function generateInput(){
    const inputsContainer = document.querySelector(".inputs");
    for (let i = 1; i <= noOfTries; i++) {
        const tryDiv = document.createElement("div");
        tryDiv.classList.add(`try-${i}`)
        tryDiv.innerHTML = `<span>Try ${i}</span>`

        if (i !== 1) tryDiv.classList.add("disabled-inputs");
        for (let j = 1; j <= noOfLetters; j++) {
            const input = document.createElement("input");
            input.type = "text";
            input.id = `guess-${i}-letter-${j}`;
            input.maxLength = '1';
            input.addEventListener('keydown', function (event) {
                if (event.keyCode === 32) {
                    event.preventDefault();
                }
            });
            tryDiv.appendChild(input);
        }

        inputsContainer.appendChild(tryDiv);
    }
    inputsContainer.children[0].children[1].focus()

    let disabledInputs = document.querySelectorAll(".disabled-inputs input");
    disabledInputs.forEach(element => {
        element.disabled = true;
    });

    let inputs = document.querySelectorAll("input")
    inputs.forEach((e,index) => {
        e.addEventListener("input", function () {
            this.value = this.value.toUpperCase()
            if (this.value != ""){
                const nextInput = inputs[index+1];
                if (nextInput){
                    nextInput.focus()
                }
            }
        })
        e.addEventListener("keydown", (event) =>{
            if (event.keyCode === 8){
                const previousInput = inputs[index-1];
                if (previousInput && inputs[index].value === ""){
                    previousInput.focus()
                }
            }
            if (event.keyCode === 13) {
                handleGuess()
            }
            if (event.keyCode === 37){
                const previousInput = inputs[index-1];
                if (previousInput){
                    previousInput.focus()
                }
            }
            if (event.keyCode === 39){
                const nextInput = inputs[index+1];
                if (nextInput){
                    nextInput.focus()
                }
            }
        })
    });
}

const guessButton = document.querySelector(".check");
guessButton.addEventListener("click", handleGuess);
const messge = document.querySelector(".message");

function handleGuess(){
    let right = true;
    for (let i = 1; i <= noOfLetters; i++){
        const inputField = document.querySelector(`#guess-${currentTry}-letter-${i}`);
        const inputValue = inputField.value.toLowerCase();
        if(inputValue == word[i-1]){
            inputField.classList.add("inPlace")
        }
        else if (word.includes(inputValue) && inputValue != ""){
            inputField.classList.add("notInplace")
            right = false
        }
        else{
            right = false
            inputField.classList.add("no")
        }
    }
    if (right) {
        messge.innerHTML = `You Win <br>
        Refresh for new game`
        const allInputs = document.querySelectorAll(".inputs > div");
        allInputs.forEach(inp => {
            inp.classList.add("disabled-inputs")
        });
        guessButton.disabled = true
        hint.disabled = true
        setTimeout(() => {
            window.location.reload()
        }, 10000)
    }
    else{
        if(currentTry < noOfTries){
            currentTry++;
            const allInputs = document.querySelectorAll(".inputs > div");
            allInputs.forEach(inp => {
                if (inp.className.includes(`try-${currentTry}`)) {
                    inp.classList.remove("disabled-inputs");
                }
                else{
                    inp.classList.add("disabled-inputs")
                }
            });
            let disabledInputs = document.querySelectorAll(".disabled-inputs input");
            disabledInputs.forEach(element => {
                element.disabled = true;
            });
            for (let i = 1; i <= noOfLetters; i++){
                const inputField = document.querySelector(`#guess-${currentTry}-letter-${i}`);
                inputField.disabled = false;
            }
            const Inputs = document.querySelector(".inputs");
            Inputs.children[currentTry-1].children[1].focus()
        }
        else{
            messge.innerHTML = `You Lose The Word Was <span>${word}</span>`
            const allInputs = document.querySelectorAll(".inputs > div");
            allInputs.forEach(inp => {
                inp.classList.add("disabled-inputs")
            });
            guessButton.disabled = true
            hint.disabled = true
            setTimeout(() => {
                window.location.reload()
            }, 10000)
        }
    }
}

function getHint(){
    if(noOfHints > 0){
        noOfHints--;
        document.querySelector(".hint span").innerHTML = noOfHints
    }
    if(noOfHints == 0){
        this.disabled = true
    }

    const enabledInputs = document.querySelectorAll("input:not([disabled])")
    const emptyEnabled = Array.from(enabledInputs).filter((input) => input.value === "")
    if(emptyEnabled.length > 0){
        let random = Math.floor(Math.random() * emptyEnabled.length)
        let randomInput = emptyEnabled[random]
        let indexFill = Array.from(enabledInputs).indexOf(randomInput)
        console.log(random,randomInput,indexFill,word)
        if(indexFill !== -1) 
            randomInput.value = word[indexFill].toUpperCase()
    }
}


window.onload = generateInput();

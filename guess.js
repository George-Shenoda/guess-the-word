import { generate } from "https://esm.sh/random-words";

let Translate= {
    en:{
        key: "Key Colors",
        inPlace: "Letter is right and In Place",
        notInPlace: "Letter is Right But Not In Place",
        no: "Letter is Wrong",
        hint: "Hints",
        check: "Check Word"
    },
    ar:{
        key: "مفتاح الالوان",
        inPlace: "الحرف صحيح وفي مكانه",
        notInPlace: "الحرف صحيح لكن مش في مكانه",
        no: "الحرف غلط",
        hint: "مساعدات",
        check: "تحقق من الجمله"
    }
}

let change = document.querySelector(".change")
let key = document.querySelector(".key-colors h2")
let inPlace = document.querySelector(".key-color .inPlace")
let notInPlace = document.querySelector(".key-color .notInplace")
let no = document.querySelector(".key-color .no")
let hintBtn = document.querySelector(".hint")
let check = document.querySelector(".check")

change.addEventListener("click", (e) => { 
    if(document.querySelector('html').lang === 'ar'){
        window.localStorage.lang = 'en'
        window.localStorage.dir = 'ltr'
    }
    else{
        window.localStorage.lang = 'ar'
        window.localStorage.dir = 'rtl'
    }
    window.location.reload()
});

let html = document.querySelector("html")
if(window.localStorage.lang){
    html.lang = window.localStorage.lang
    key.innerHTML = (Translate[window.localStorage.lang]['key']);
    inPlace.nextElementSibling.innerHTML = (Translate[window.localStorage.lang]["inPlace"]);
    notInPlace.nextElementSibling.innerHTML = (Translate[window.localStorage.lang]["notInPlace"]);
    no.nextElementSibling.innerHTML = (Translate[window.localStorage.lang]["no"]);
    hintBtn.innerHTML = (Translate[window.localStorage.lang]["hint"]);
    check.innerHTML = (Translate[window.localStorage.lang]["check"]);
}

if(window.localStorage.dir){
    html.dir = window.localStorage.dir
}

let gameName
if(html.lang === "en"){
    gameName = "Guess The Word";
}
else{
    gameName = "خمن الجملة"
    document.querySelector('body').style.fontSize = "15px"
}

document.title = gameName;

document.querySelector("h1").innerHTML = gameName;

document.querySelector("footer").innerHTML = `${gameName} &copy; ${new Date().getFullYear()}`;

let noOfTries = 6;
let word = generate({minLength: 4, maxLength: 7}).toLowerCase()
let noOfLetters = word.length;
let noOfHints = 2;
document.querySelector(".hints span").innerHTML = noOfHints
const hint = document.querySelector(".hints");
hint.addEventListener("click", getHint)

let currentTry = 1;

function generateInput(){
    const inputsContainer = document.querySelector(".inputs");
    for (let i = 1; i <= noOfTries; i++) {
        const tryDiv = document.createElement("div");
        const text = document.createElement("span")
        tryDiv.classList.add(`try-${i}`)
        if (i !== 1) tryDiv.classList.add("disabled-inputs");
        if(html.lang === "en"){
            text.innerHTML = `Try ${i}`
            tryDiv.appendChild(text)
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
            inputsContainer.children[0].children[1].focus()
        }
        else{
            text.innerHTML = `محاولة ${i}`
            tryDiv.appendChild(text)
            for (let j = noOfLetters; j >= 1; j--) {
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
            inputsContainer.children[0].children[noOfLetters].focus()
        }
    }
    let disabledInputs = document.querySelectorAll(".disabled-inputs input");
    disabledInputs.forEach(element => {
        element.disabled = true;
    });

    let inputs = document.querySelectorAll("input")
    inputs.forEach((e,index) => {
        e.addEventListener("input", function () {
            this.value = this.value.toUpperCase()
            if (this.value != ""){
                let nextInput
                if(html.lang === "en") {
                    nextInput = inputs[index+1];
                }else{
                    nextInput = inputs[index-1];
                }
                if (nextInput){
                    nextInput.focus()
                }
            }
        })
        e.addEventListener("keydown", (event) =>{
            if (event.keyCode === 8){
                let previousInput;
                if(html.lang === "en") {
                    previousInput = inputs[index-1];
                }else{
                    previousInput = inputs[index+1];
                }
                if (previousInput && inputs[index].value === ""){
                    previousInput.focus()
                }
            }
            if (event.keyCode === 13) {
                handleGuess()
            }
            if (event.keyCode === 37){
                let previousInput;
                if(html.lang === "en") {
                    previousInput = inputs[index-1];
                }else{
                    previousInput = inputs[index+1];
                }
                if (previousInput){
                    previousInput.focus()
                }
            }
            if (event.keyCode === 39){
                let nextInput
                if(html.lang === "en") {
                    nextInput = inputs[index+1];
                }else{
                    nextInput = inputs[index-1];
                }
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
        if (html.lang === "en"){
            messge.innerHTML = `You Win <br>
            Refresh for new game`
        }
        else{
            messge.innerHTML = `لقد فزت <br>
            اعد تحميل الموقع للعبة جديدة`
        }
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
            if(html.lang === "en"){
                Inputs.children[currentTry-1].children[1].focus()
            }
            else{
                Inputs.children[currentTry-1].children[noOfLetters].focus()
            }
        }
        else{
            if(html.lang === "en"){
                messge.innerHTML = `You Lose The Word Was <span>${word}</span>`
            }else{
                messge.innerHTML = `لقد خسرت الكلمة كانت <span>${word}</span>`
            }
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
        document.querySelector(".hints span").innerHTML = noOfHints
    }
    if(noOfHints === 0){
        this.disabled = true
    }

    const enabledInputs = document.querySelectorAll("input:not([disabled])")
    const emptyEnabled = Array.from(enabledInputs).filter((input) => input.value === "")
    let emptyEnabledAR = emptyEnabled.reverse()
    if(emptyEnabled.length > 0){
        let random = Math.floor(Math.random() * emptyEnabled.length)
        if(html.dir === 'ltr'){
            let randomInput = emptyEnabled[random]
            let indexFill = Array.from(enabledInputs).indexOf(randomInput)
            if(indexFill !== -1){
                randomInput.value = word[indexFill].toUpperCase()
            }
            console.log(noOfHints)
        }
        else{
            let randomInput = emptyEnabledAR[random]
            console.log(randomInput, random,enabledInputs,word ,random)
            let indexFillAR = Array.from(enabledInputs).reverse().indexOf(randomInput)
            if(indexFillAR !== -1){
                randomInput.value = word[indexFillAR].toUpperCase()
            }
        }
    }
}


window.onload = generateInput();

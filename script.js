const screen = document.getElementById("screen");
const historyScreen = document.getElementById("historyScreen");
const historyList = document.getElementById("historyList");
const toast = document.getElementById("toast");
const themeBtn = document.querySelector(".themeBtn");

let expression = "";
let lastAnswerValue = 0;

loadTheme();
loadHistory();

function updateScreen() {

    if (expression === "") {

        screen.value = "0";

    } else {

        screen.value = expression;

    }

}

function isOperator(char) {

    return ["+", "-", "*", "/", "%"].includes(char);

}

function append(value) {

    if (expression === "0" && !isNaN(value)) {

        expression = "";

    }

    let last = expression.slice(-1);

    if (isOperator(last) && isOperator(value)) {

        expression = expression.slice(0, -1);

    }

    if (value === ".") {

        let parts = expression.split(/[+\-*/()%]/);

        let current = parts[parts.length - 1];

        if (current.includes(".")) return;

    }

    if (value === "(") {

        if (expression !== "" && !isOperator(last) && last !== "(") {

            expression += "*";

        }

    }

    if (value === ")") {

        let open = (expression.match(/\(/g) || []).length;
        let close = (expression.match(/\)/g) || []).length;

        if (open <= close) return;

    }

    expression += value;

    updateScreen();

}

function clearAll() {

    expression = "";

    historyScreen.textContent = "";

    updateScreen();

}

function backspace() {

    expression = expression.slice(0, -1);

    updateScreen();

}

function plusMinus() {

    if (expression === "") return;

    let value = Number(expression);

    if (isNaN(value)) return;

    expression = String(value * -1);

    updateScreen();

}

function square() {

    if (expression === "") return;

    let value = Number(expression);

    if (isNaN(value)) return;

    historyScreen.textContent = value + "²";

    expression = String(value * value);

    animateResult();

    updateScreen();

}

function sqrt() {

    if (expression === "") return;

    let value = Number(expression);

    if (value < 0) {

        screen.value = "Error";

        return;

    }

    historyScreen.textContent = "√" + value;

    expression = String(Math.sqrt(value));

    animateResult();

    updateScreen();

}

function inverse() {

    let value = Number(expression);

    if (value === 0) {

        screen.value = "Error";

        return;

    }

    historyScreen.textContent = "1/" + value;

    expression = String(1 / value);

    animateResult();

    updateScreen();

}

function pi() {

    expression = String(Math.PI);

    historyScreen.textContent = "π";

    animateResult();

    updateScreen();

}

function power() {

    let exponent = prompt("Enter exponent");

    if (exponent === null) return;

    let value = Number(expression);

    expression = String(Math.pow(value, Number(exponent)));

    historyScreen.textContent = value + "^" + exponent;

    animateResult();

    updateScreen();

}
function calculate() {

    if (expression === "") return;

    try {

        let exp = expression.replace(/×/g, "*").replace(/÷/g, "/");

        let result = eval(exp);

        if (!isFinite(result)) {

            screen.value = "Error";
            return;

        }

        historyScreen.textContent = expression + " =";

        addHistory(expression + " = " + result);

        expression = String(result);

        lastAnswerValue = result;

        animateResult();

        updateScreen();

    }

    catch {

        screen.value = "Error";

    }

}

function sinValue() {

    let value = Number(expression);

    expression = String(Math.sin(value * Math.PI / 180));

    historyScreen.textContent = "sin(" + value + ")";

    animateResult();

    updateScreen();

}

function cosValue() {

    let value = Number(expression);

    expression = String(Math.cos(value * Math.PI / 180));

    historyScreen.textContent = "cos(" + value + ")";

    animateResult();

    updateScreen();

}

function tanValue() {

    let value = Number(expression);

    expression = String(Math.tan(value * Math.PI / 180));

    historyScreen.textContent = "tan(" + value + ")";

    animateResult();

    updateScreen();

}

function logValue() {

    let value = Number(expression);

    if (value <= 0) {

        screen.value = "Error";

        return;

    }

    expression = String(Math.log10(value));

    historyScreen.textContent = "log(" + value + ")";

    animateResult();

    updateScreen();

}

function ans() {

    expression = String(lastAnswerValue);

    updateScreen();

}
function addHistory(item) {

    let history = JSON.parse(localStorage.getItem("calculatorHistory")) || [];

    history.unshift(item);

    if (history.length > 30) {

        history.pop();

    }

    localStorage.setItem("calculatorHistory", JSON.stringify(history));

    loadHistory();

}

function loadHistory() {

    historyList.innerHTML = "";

    let history = JSON.parse(localStorage.getItem("calculatorHistory")) || [];

    history.forEach(item => {

        let li = document.createElement("li");

        li.textContent = item;

        li.onclick = () => {

            let result = item.split("=")[1];

            if (result) {

                expression = result.trim();

                updateScreen();

            }

        };

        historyList.appendChild(li);

    });

}

function clearHistory() {

    localStorage.removeItem("calculatorHistory");

    loadHistory();

}
function copyResult() {

    navigator.clipboard.writeText(screen.value);

    showToast("Copied Successfully");

}

function shareResult() {

    if (navigator.share) {

        navigator.share({

            title: "Calculator",

            text: screen.value

        });

    } else {

        copyResult();

    }

}

function showToast(text) {

    toast.textContent = text;

    toast.classList.add("show");

    setTimeout(() => {

        toast.classList.remove("show");

    },2000);

}

function animateResult(){

    screen.classList.add("resultAnimation");

    setTimeout(()=>{

        screen.classList.remove("resultAnimation");

    },250);

}
function toggleTheme(){

    document.body.classList.toggle("light-mode");

    localStorage.setItem(

        "theme",

        document.body.classList.contains("light-mode") ? "light":"dark"

    );

}

function loadTheme(){

    if(localStorage.getItem("theme")==="light"){

        document.body.classList.add("light-mode");

    }

}
document.addEventListener("keydown",(e)=>{

    if(!isNaN(e.key)){

        append(e.key);

    }

    if(["+","-","*","/","%","(",")","."].includes(e.key)){

        append(e.key);

    }

    if(e.key==="Enter"){

        e.preventDefault();

        calculate();

    }

    if(e.key==="Backspace"){

        backspace();

    }

    if(e.key==="Delete"){

        clearAll();

    }

    if(e.key==="Escape"){

        clearAll();

    }

});
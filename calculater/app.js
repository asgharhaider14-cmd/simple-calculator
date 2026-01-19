let calculationInput = document.getElementById("calculation");
let resultInput = document.getElementById("result");

function appendValue(value) {
    calculationInput.value += value;
}

function clearAll() {
    calculationInput.value = "";
    resultInput.value = "";
}

function deleteOne() {
    calculationInput.value = calculationInput.value.slice(0, -1);
}

function calculate() {
    try {
        resultInput.value = eval(calculationInput.value);
    } catch {
        resultInput.value = "Error";
    }
}
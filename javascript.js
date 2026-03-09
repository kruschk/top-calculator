"use strict";

const add = (a, b) => a + b;
const subtract = (a, b) => a - b;
const multiply = (a, b) => a * b;
const divide = (a, b) => {
    if (b === 0) {
        throw new Error("Zero division")
    } else {
        return a / b;
    }
}

const calculator = document.querySelector("#calculator");
const viewport = document.querySelector("#viewport");

let clearViewport = true;
let operand1 = null;
let operator = null;
let operand2 = null;

function clear() {
    operand1 = null;
    operator = null;
    operand2 = null;
    viewport.value = "";
}

function evaluate(nextOperator) {
    if (operand1 !== null && operand2 !== null) {
        try {
            operand1 = operator(operand1, operand2);
        } catch (error) {
            clear();
            clearViewport = true;
            viewport.value = "ERROR";
            return;
        }
        clearViewport = true;
        operator = nextOperator;
        operand2 = null;
        viewport.value = operand1.toString();
    }
}

function handleOperator(nextOperator) {
    if (operand1 !== null && operand2 === null) {
        clearViewport = true;
        operator = nextOperator;
    } else {
        evaluate(nextOperator)
    }
}

calculator.addEventListener("click", (event) => {
    switch (event.target.id) {
        case "clear":
            clear();
            break;
        case "add":
            handleOperator(add);
            break;
        case "subtract":
            handleOperator(subtract);
            break;
        case "multiply":
            handleOperator(multiply);
            break;
        case "divide":
            handleOperator(divide);
            break;
        case "evaluate":
            evaluate(null);
            break;
        case "point":
            if (clearViewport) {
                viewport.value = "";
                clearViewport = false;
            } else if (viewport.value.includes(".")) {
                break;
            }
            viewport.value += ".";
            break;
        case "zero":
        case "one":
        case "two":
        case "three":
        case "four":
        case "five":
        case "six":
        case "seven":
        case "eight":
        case "nine":
            if (clearViewport) {
                viewport.value = "";
                clearViewport = false;
            }
            viewport.value += event.target.textContent;
            if (operator === null) {
                operand1 = Number.parseFloat(viewport.value);
            } else {
                operand2 = Number.parseFloat(viewport.value);
            }
            break;
    }
});

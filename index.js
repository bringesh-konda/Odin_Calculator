function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if(b == 0)  {
        return 'ERROR';
    }
    return a / b;
}

function operate(num1, num2, operator) {
    if(num1 == undefined || num2 == undefined || operator == undefined) {
        return "ERROR";
    }

    if(operator == "+") {
        return add(a, b);
    }
    else if(operator == "-") {
        return subtract(a, b);
    }
    else if(operator == "*") {
        return multiply(a, b);
    }
    else if(operator == "/") {
        if(b != 0) {
            return divide(a, b);
        }

        return "Divison by zero not allowed";
    }
    else {
        return "Wrong Operator";
    }
}

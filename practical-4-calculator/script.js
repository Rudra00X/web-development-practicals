function calculate(operation) {
    let n1 = parseFloat(document.getElementById('num1').value);
    let n2 = parseFloat(document.getElementById('num2').value);
    let resultBox = document.getElementById('result');

    if (isNaN(n1) || isNaN(n2)) {
        resultBox.innerText = "Result: Please enter both numbers!";
        return;
    }

    let res;
    if (operation === 'add') {
        res = n1 + n2;
    } else if (operation === 'sub') {
        res = n1 - n2;
    } else if (operation === 'mul') {
        res = n1 * n2;
    } else if (operation === 'div') {
        if (n2 === 0) {
            resultBox.innerText = "Result: Cannot divide by zero!";
            return;
        }
        res = n1 / n2;
    }

    resultBox.innerText = "Result: " + res;
}
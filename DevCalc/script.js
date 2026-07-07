const display = document.querySelector('.calculator-display')
const btnOperator = document.querySelectorAll('.btn-operator');
const btnNumber = document.querySelectorAll('.btn-number');
const btnClear = document.querySelector('.btn-clear');
const btnEqual = document.querySelector('.btn-equal');

let currentInput = '';
let previous = '';
let operator = '';

btnNumber.forEach(button => {
    button.addEventListener('click',(e) => {
        let valeur = e.target.innerText;
        currentInput += valeur;
        display.value = currentInput;
    });
});

btnClear.addEventListener('click',() => {
    currentInput ='';
    previous= '';
    operator='';

    display.value= '';
});

btnOperator.forEach(bouton => {
    bouton.addEventListener('click',(e) => {

        if(currentInput === '')return;
        operator = e.target.innerText;
        previous = currentInput;

        display.value = `${previous} ${operator} `;
        currentInput ='';
    });

});
btnEqual.addEventListener('click',() => {
    if(currentInput === '' || previous ==='')return;
    let num1 = parseFloat(previous);
    let num2 = parseFloat(currentInput);
    let resultat = 0;
    switch(operator){
        case '+':
            resultat = num1 + num2;
            break
        case '-':
            resultat = num1 -num2;
            break
        case '*':
            case 'x':
            resultat = num1 * num2;
            break
        case '/':
            case '÷':
            resultat = num1 / num2;
            break
        default :
        return
    }
    currentInput = resultat.toString();
    operator='';
    previous = '';
    display.value = currentInput;
});

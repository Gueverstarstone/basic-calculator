let calculator = '';

const body = document.getElementsByTagName('body')[0];
body.style.backgroundColor = 'rosybrown';


const button = document.querySelectorAll('button');
button.forEach(btn => {
  btn.style.backgroundColor = 'brown';
  btn.style.color = 'white';
  btn.style.fontSize = '20px';
});


function addNumbers(num) {
  calculator += num
  console.log(calculator);
}

const numberButtons = document.querySelectorAll('.number');
numberButtons.forEach(btn => {
  btn.addEventListener('click', () => addNumbers(btn.textContent));
});

function addOperator(operator) {
  calculator += `${operator}`;
  console.log(calculator);
}

document.getElementById('plus').addEventListener('click', () => addOperator(' + '));
document.getElementById('minus').addEventListener('click', () => addOperator(' - '));
document.getElementById('multiply').addEventListener('click', () => addOperator(' * '));
document.getElementById('divide').addEventListener('click', () => addOperator(' / '));

function addDot() {
  // Prevent multiple dots in the current number
  const lastNumber = calculator.split(/[\+\-\*\/]/).pop().trim();
  if (!lastNumber.includes('.')) { // ensures you can only have one dot per number
    calculator += '.';
    console.log(calculator);
  }
}

document.getElementById('point').addEventListener('click', () => addDot());



function calculate() {
  try {
    calculator = eval(calculator);  // do the math
    console.log(calculator);
  } catch {
    console.log("Error");
  }
}

document.getElementById('equals').addEventListener('click', calculate);




function clearCalculator() {
  calculator = '';
  console.log('Cleared...');
}

document.getElementById('btn-clear').addEventListener('click', clearCalculator);


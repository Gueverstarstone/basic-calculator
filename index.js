const body = document.getElementsByTagName('body')[0];
body.style.backgroundColor = 'rosybrown';

const button = document.querySelectorAll('button');
button.forEach(btn => {
  btn.style.backgroundColor = 'brown';
  btn.style.color = 'white';
  btn.style.fontSize = '20px';
});

const display = document.getElementById('display');
display.style.fontSize = '20px';
display.style.padding = '10px';



function addNumbers(num) {
  calculator += num
  console.log(calculator);
}

const numberButtons = document.querySelectorAll('.number');
numberButtons.forEach(btn => {
  btn.addEventListener('click', () => addNumbers(btn.textContent));
});



// document.getElementById('one').addEventListener('click', () =>{
//   calculator += '1';
//   console.log(calculator);
// });

// document.getElementById('two').addEventListener('click', () => {
//   calculator += '2';
//   console.log(calculator);
// });

// document.getElementById('three').addEventListener('click', () => {
//   calculator += '3';
//   console.log(calculator);
// });

document.getElementById('plus').addEventListener('click', () => {
  calculator += ' + ';
  console.log(calculator);
});

// document.getElementById('four').addEventListener('click', () => {
//   calculator += '4';
//   console.log(calculator);
// });

// document.getElementById('five').addEventListener('click', () => {
//   calculator += '5';
//   console.log(calculator);
// });

// document.getElementById('six').addEventListener('click', () => {
//   calculator += '6';
//   console.log(calculator);
// });

document.getElementById('minus').addEventListener('click', () => {
  calculator += ' - ';
  console.log(calculator);
});

// document.getElementById('seven').addEventListener('click', () => {
//   calculator += '7';
//   console.log(calculator);
// });

// document.getElementById('eight').addEventListener('click', () => {
//   calculator += '8';
//   console.log(calculator);
// });

// document.getElementById('nine').addEventListener('click', () => {
//   calculator += '9';
//   console.log(calculator);
// });

document.getElementById('multiply').addEventListener('click', () => {
  calculator += ' * ';
  console.log(calculator);
});

// document.getElementById('zero').addEventListener('click', () => {
//   calculator += '0';
//   console.log(calculator);
// });

document.getElementById('point').addEventListener('click', () => {
  calculator += ' . ';
  console.log(calculator);
});

document.getElementById('equals').addEventListener('click', () => {
  calculator = eval(calculator)
  console.log(calculator);
})

document.getElementById('divide').addEventListener('click', () => {
  calculator += ' / ';
  console.log(calculator);
});

document.getElementById('btn-clear').addEventListener('click', () => {
  calculator = '';
  console.log('Cleared.');
});

let calculator = '';
'use strict';

// Ask user for three numbers
const num1 = Number(prompt('Enter the first number:'));
const num2 = Number(prompt('Enter the second number:'));
const num3 = Number(prompt('Enter the third number:'));

// Calculate sum, product, and average
const sum = num1 + num2 + num3;
const product = num1 * num2 * num3;
const average = sum / 3;

// Display results on the page
document.body.innerHTML += `<p>Sum: ${sum}</p>`;
document.body.innerHTML += `<p>Product: ${product}</p>`;
document.body.innerHTML += `<p>Average: ${average.toFixed(2)}</p>`;

